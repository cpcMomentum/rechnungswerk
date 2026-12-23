<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service\EInvoice;

use DOMDocument;
use DOMXPath;
use horstoeko\zugferd\ZugferdDocumentPdfReader;
use horstoeko\zugferd\ZugferdSettings;
use OCA\Rechnungswerk\Exception\EInvoiceInspectionException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCP\IL10N;
use Smalot\PdfParser\Config;

/**
 * Reads an e-invoice (ZUGFeRD/Factur-X PDF, CII or UBL XML) and pre-checks it:
 * Factur-X schema for CII, EN16931 business rules and the core XRechnung rules.
 *
 * Java (KoSIT/Mustang) and ext-xsl (Schematron) are not available on a typical
 * Nextcloud server, so this is a pre-check in PHP; the result says so. The
 * uploaded content is untrusted: size-limited, no DOCTYPE, no network access.
 */
class EInvoiceInspector {
	public const MAX_BYTES = 10 * 1024 * 1024;
	/** Real invoices have far fewer positions; the cap keeps the check and the response bounded. */
	public const MAX_LINES = 1000;
	public const MAX_ALLOWANCES = 1000;
	public const MAX_VAT_ENTRIES = 100;
	public const PDF_DECODE_LIMIT = 32 * 1024 * 1024;
	private const MAX_SCHEMA_FINDINGS = 25;

	/** Profile kind → bundled Factur-X schema (horstoeko/zugferd). */
	private const SCHEMAS = [
		'minimum' => 'FACTUR-X_MINIMUM.xsd',
		'basicwl' => 'FACTUR-X_BASIC-WL.xsd',
		'basic' => 'FACTUR-X_BASIC.xsd',
		'en16931' => 'FACTUR-X_EN16931.xsd',
		'extended' => 'FACTUR-X_EXTENDED.xsd',
		'xrechnung' => 'FACTUR-X_EN16931.xsd',
		'unknown' => 'FACTUR-X_EN16931.xsd',
	];

	public function __construct(
		private readonly IL10N $l10n,
	) {
	}

	/**
	 * @return array{valid: bool, format: string, syntax: string, profile: array{id: ?string, kind: string, label: string}, errors: list<array{rule: ?string, message: string, fields: list<string>}>, warnings: list<array{rule: ?string, message: string, fields: list<string>}>, invoice: array<string, mixed>}
	 * @throws EInvoiceInspectionException
	 */
	public function inspect(string $content): array {
		if (strlen($content) > self::MAX_BYTES) {
			throw $this->reject(ErrorCode::EINVOICE_TOO_LARGE, $this->l10n->t('Die Datei ist größer als %s MB.', [(string)(self::MAX_BYTES / 1024 / 1024)]));
		}
		$format = 'xml';
		if (str_starts_with(ltrim(substr($content, 0, 1024)), '%PDF')) {
			$format = 'pdf';
			$content = $this->xmlFromPdf($content);
			// A small PDF can carry an arbitrarily large embedded XML; the upload limit says nothing about it.
			if (strlen($content) > self::MAX_BYTES) {
				throw $this->reject(ErrorCode::EINVOICE_TOO_LARGE, $this->l10n->t('Die eingebettete E-Rechnung ist größer als %s MB.', [(string)(self::MAX_BYTES / 1024 / 1024)]));
			}
		}

		$dom = $this->parse($content);
		$root = $dom->documentElement;
		$xpath = new DOMXPath($dom);
		CiiExtractor::registerNamespaces($xpath);
		UblExtractor::registerNamespaces($xpath);

		if ($root !== null && $root->namespaceURI === CiiExtractor::NS_RSM && $root->localName === 'CrossIndustryInvoice') {
			$syntax = 'CII';
			$extractor = new CiiExtractor();
		} elseif ($root !== null && in_array($root->namespaceURI, [UblExtractor::NS_INVOICE, UblExtractor::NS_CREDIT_NOTE], true)
			&& in_array($root->localName, ['Invoice', 'CreditNote'], true)) {
			$syntax = 'UBL';
			$extractor = new UblExtractor();
		} else {
			throw $this->reject(ErrorCode::EINVOICE_NOT_FOUND, $this->l10n->t('Die Datei enthält keine E-Rechnung im Format CII oder UBL.'));
		}

		$counts = $extractor->counts($xpath, $root);
		if ($counts['lines'] > self::MAX_LINES) {
			throw $this->reject(ErrorCode::EINVOICE_TOO_LARGE, $this->l10n->t('Die E-Rechnung enthält mehr als %s Positionen und wird nicht geprüft.', [(string)self::MAX_LINES]));
		}
		if ($counts['allowancesCharges'] > self::MAX_ALLOWANCES || $counts['vatBreakdown'] > self::MAX_VAT_ENTRIES) {
			throw $this->reject(ErrorCode::EINVOICE_TOO_LARGE, $this->l10n->t('Die E-Rechnung enthält zu viele Nachlässe, Zuschläge oder Steuereinträge und wird nicht geprüft.'));
		}

		$model = $extractor->extract($xpath, $root);

		$specificationId = $model['document']['specificationId'];
		$profile = $this->profile($specificationId);

		$schemaFindings = $syntax === 'CII' ? $this->schemaFindings($dom, $profile['kind']) : [];
		$result = (new BusinessRules($this->l10n))->check($model, $profile['kind'], $model['_malformed'], $this->needsElectronicAddresses($profile));

		// The Factur-X schema is binding for ZUGFeRD; XRechnung CII is checked by KoSIT against the full CII schema.
		$schemaIsBinding = !in_array($profile['kind'], ['xrechnung', 'unknown'], true);
		$errors = array_merge($schemaIsBinding ? $schemaFindings : [], $result['errors']);
		$warnings = array_merge($schemaIsBinding ? [] : $schemaFindings, $result['warnings']);

		return [
			'valid' => $errors === [],
			'format' => $format,
			'syntax' => $syntax,
			'profile' => $profile,
			'errors' => $errors,
			'warnings' => $warnings,
			'invoice' => array_filter($model, static fn (string $key) => !str_starts_with($key, '_'), ARRAY_FILTER_USE_KEY),
		];
	}

	/** @param array{id: ?string, kind: string, label: string} $profile */
	private function needsElectronicAddresses(array $profile): bool {
		return preg_match('/^XRechnung (\d+)/', $profile['label'], $m) === 1 && (int)$m[1] >= 3;
	}

	/** Seam for tests: the embedded-XML extraction is the only PDF dependency. */
	protected function xmlFromPdf(string $pdf): string {
		$config = ZugferdSettings::getPdfParserConfig() ?? new Config();
		$config->setDecodeMemoryLimit(self::PDF_DECODE_LIMIT);
		$config->setRetainImageContent(false);
		ZugferdSettings::setPdfParserConfig($config);
		try {
			$xml = ZugferdDocumentPdfReader::getXmlFromContent($pdf);
		} catch (\Throwable) {
			throw $this->reject(ErrorCode::EINVOICE_NOT_FOUND, $this->l10n->t('Die PDF-Datei enthält keine eingebettete E-Rechnung (ZUGFeRD/Factur-X).'));
		}
		if (trim($xml) === '') {
			throw $this->reject(ErrorCode::EINVOICE_NOT_FOUND, $this->l10n->t('Die PDF-Datei enthält keine eingebettete E-Rechnung (ZUGFeRD/Factur-X).'));
		}
		return $xml;
	}

	private function parse(string $content): DOMDocument {
		$content = (string)preg_replace('/^\xEF\xBB\xBF/', '', $content);
		if (!str_starts_with(ltrim($content), '<')) {
			throw $this->reject(ErrorCode::EINVOICE_NOT_FOUND, $this->l10n->t('Die Datei ist weder eine PDF- noch eine XML-Datei.'));
		}
		// A DOCTYPE has no place in an e-invoice and is the vehicle for entity attacks (XXE, entity expansion).
		if (stripos($content, '<!DOCTYPE') !== false || stripos($content, '<!ENTITY') !== false) {
			throw $this->reject(ErrorCode::EINVOICE_UNREADABLE, $this->l10n->t('Die XML-Datei enthält eine DOCTYPE-Deklaration und wird aus Sicherheitsgründen nicht verarbeitet.'));
		}
		$previous = libxml_use_internal_errors(true);
		try {
			$dom = new DOMDocument();
			$loaded = $dom->loadXML($content, LIBXML_NONET | LIBXML_COMPACT);
			libxml_clear_errors();
		} finally {
			libxml_use_internal_errors($previous);
		}
		if (!$loaded || $dom->documentElement === null) {
			throw $this->reject(ErrorCode::EINVOICE_UNREADABLE, $this->l10n->t('Die XML-Datei ist nicht wohlgeformt und kann nicht gelesen werden.'));
		}
		if ($dom->doctype !== null) {
			throw $this->reject(ErrorCode::EINVOICE_UNREADABLE, $this->l10n->t('Die XML-Datei enthält eine DOCTYPE-Deklaration und wird aus Sicherheitsgründen nicht verarbeitet.'));
		}
		return $dom;
	}

	/** @return array{id: ?string, kind: string, label: string} */
	private function profile(?string $id): array {
		$value = strtolower((string)$id);
		if (preg_match('/xrechnung_(\d+\.\d+)/', $value, $m) === 1) {
			return ['id' => $id, 'kind' => 'xrechnung', 'label' => 'XRechnung ' . $m[1]];
		}
		$kind = match (true) {
			$value === 'urn:factur-x.eu:1p0:minimum' || $value === 'urn:zugferd.de:2p0:minimum' => 'minimum',
			str_ends_with($value, ':basicwl') => 'basicwl',
			str_ends_with($value, ':basic') => 'basic',
			str_ends_with($value, ':extended') => 'extended',
			$value === 'urn:cen.eu:en16931:2017' => 'en16931',
			str_contains($value, 'peppol') || str_starts_with($value, 'urn:cen.eu:en16931:2017#compliant#') => 'en16931',
			default => 'unknown',
		};
		$label = match ($kind) {
			'minimum' => 'ZUGFeRD/Factur-X MINIMUM',
			'basicwl' => 'ZUGFeRD/Factur-X BASIC WL',
			'basic' => 'ZUGFeRD/Factur-X BASIC',
			'extended' => 'ZUGFeRD/Factur-X EXTENDED',
			'en16931' => str_contains($value, 'peppol') ? 'Peppol BIS Billing 3.0' : 'EN 16931 (ZUGFeRD/Factur-X COMFORT)',
			default => $this->l10n->t('Unbekanntes Profil'),
		};
		return ['id' => $id, 'kind' => $kind, 'label' => $label];
	}

	/** @return list<array{rule: ?string, message: string, fields: list<string>}> */
	private function schemaFindings(DOMDocument $dom, string $kind): array {
		$schemaDir = realpath(ZugferdSettings::getSchemaDirectory());
		$schema = $schemaDir === false ? false : realpath($schemaDir . '/' . self::SCHEMAS[$kind]);
		if ($schemaDir === false || $schema === false) {
			return [];
		}

		$previousLoader = libxml_get_external_entity_loader();
		$previousErrors = libxml_use_internal_errors(true);
		libxml_clear_errors();
		// Nextcloud blocks all external entities; the schema needs its sibling files and nothing else.
		libxml_set_external_entity_loader(static function (?string $public, string $system, array $context) use ($schemaDir) {
			$path = str_starts_with($system, 'file://') ? substr($system, 7) : $system;
			if (!str_starts_with($path, '/')) {
				$base = is_string($context['directory'] ?? null) ? $context['directory'] : $schemaDir;
				$path = $base . '/' . $path;
			}
			$real = realpath($path);
			return ($real !== false && str_starts_with($real, $schemaDir . DIRECTORY_SEPARATOR)) ? $real : null;
		});
		try {
			$dom->schemaValidate($schema);
			$errors = libxml_get_errors();
		} finally {
			libxml_clear_errors();
			libxml_use_internal_errors($previousErrors);
			libxml_set_external_entity_loader($previousLoader);
		}

		$findings = [];
		foreach (array_slice($errors, 0, self::MAX_SCHEMA_FINDINGS) as $error) {
			$findings[] = [
				'rule' => 'XSD',
				'message' => $this->l10n->t('Schema (Zeile %1$s): %2$s', [(string)$error->line, trim($error->message)]),
				'fields' => [],
			];
		}
		if (count($errors) > self::MAX_SCHEMA_FINDINGS) {
			$findings[] = [
				'rule' => 'XSD',
				'message' => $this->l10n->t('Weitere %s Schemafehler ausgelassen.', [(string)(count($errors) - self::MAX_SCHEMA_FINDINGS)]),
				'fields' => [],
			];
		}
		return $findings;
	}

	private function reject(string $code, string $message): EInvoiceInspectionException {
		return (new EInvoiceInspectionException($message))->withErrorCode($code);
	}
}
