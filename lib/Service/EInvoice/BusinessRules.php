<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service\EInvoice;

use OCP\IL10N;

/**
 * Pre-check of the EN16931 business rules on the syntax-neutral model.
 *
 * A subset of the official rules (mandatory terms, calculation rules, VAT
 * breakdown per category) plus the core XRechnung rules. The binding check
 * remains the KoSIT validator; rule IDs follow EN16931 / XRechnung so a
 * finding can be looked up there.
 */
class BusinessRules {
	/** VAT category code → rule-ID infix of EN16931 (BR-S-08, BR-IC-10, …). */
	private const CATEGORY_RULES = [
		'S' => 'S', 'Z' => 'Z', 'E' => 'E', 'AE' => 'AE', 'K' => 'IC', 'G' => 'G', 'O' => 'O', 'L' => 'IG', 'M' => 'IP',
	];

	/** Categories without VAT that need an exemption reason (BT-120/BT-121). */
	private const NEEDS_EXEMPTION_REASON = ['E', 'AE', 'K', 'G', 'O'];

	/** EXTENDED sub-lines that are shown but not part of the totals. */
	private const NOT_SUMMED_LINE_STATUS = ['DETAIL', 'INFORMATION'];

	/** Categories in which the seller needs a VAT ID or tax number for XRechnung (BR-DE-16). */
	private const DE16_CATEGORIES = ['S', 'Z', 'E', 'AE', 'K', 'G', 'L', 'M'];

	/** A broken file can produce thousands of findings; the report stays readable and bounded. */
	public const MAX_FINDINGS = 50;

	/** @var list<array{rule: ?string, message: string, fields: list<string>}> */
	private array $errors = [];
	/** @var list<array{rule: ?string, message: string, fields: list<string>}> */
	private array $warnings = [];

	public function __construct(
		private readonly IL10N $l10n,
	) {
	}

	/**
	 * @param array<string, mixed> $model
	 * @param array<string, string> $malformed
	 * @return array{errors: list<array{rule: ?string, message: string, fields: list<string>}>, warnings: list<array{rule: ?string, message: string, fields: list<string>}>}
	 */
	public function check(array $model, string $profileKind, array $malformed = []): array {
		$this->errors = [];
		$this->warnings = [];

		$this->checkDecimals($malformed);
		$this->checkHeader($model, $profileKind);

		if ($profileKind === 'minimum' || $profileKind === 'basicwl') {
			$this->error('DE-PROFILE', $this->l10n->t('Das Profil MINIMUM bzw. BASIC WL enthält nicht alle Rechnungsangaben nach § 14 UStG und gilt in Deutschland nicht als E-Rechnung.'), ['BT-24']);
		} else {
			$this->checkParties($model);
			$this->checkLines($model['lines']);
			$this->checkTotals($model);
			$this->checkVatBreakdown($model);
		}

		if ($profileKind === 'xrechnung') {
			$this->checkXRechnung($model);
		}

		return ['errors' => $this->cap($this->errors, false), 'warnings' => $this->cap($this->warnings, true)];
	}

	/**
	 * @param list<array{rule: ?string, message: string, fields: list<string>}> $findings
	 * @return list<array{rule: ?string, message: string, fields: list<string>}>
	 */
	private function cap(array $findings, bool $isWarnings): array {
		if (count($findings) <= self::MAX_FINDINGS) {
			return $findings;
		}
		$dropped = (string)(count($findings) - self::MAX_FINDINGS);
		$findings = array_slice($findings, 0, self::MAX_FINDINGS);
		$findings[] = [
			'rule' => null,
			'message' => $isWarnings
				? $this->l10n->t('Weitere %s Warnungen ausgelassen.', [$dropped])
				: $this->l10n->t('Weitere %s Fehler ausgelassen.', [$dropped]),
			'fields' => [],
		];
		return $findings;
	}

	/** @param array<string, string> $malformed */
	private function checkDecimals(array $malformed): void {
		foreach ($malformed as $term => $raw) {
			$this->error('BR-DEC', $this->l10n->t('%1$s enthält „%2$s“. Erlaubt ist eine Zahl mit höchstens zwei Nachkommastellen.', [$term, $raw]), [$term]);
		}
	}

	/** @param array<string, mixed> $model */
	private function checkHeader(array $model, string $profileKind): void {
		$doc = $model['document'];
		if ($doc['specificationId'] === null) {
			$this->error('BR-01', $this->l10n->t('Die Spezifikationskennung (BT-24) fehlt.'), ['BT-24']);
		} elseif ($profileKind === 'unknown') {
			$this->warning('BR-01', $this->l10n->t('Die Spezifikationskennung „%s“ ist unbekannt. Geprüft wurde nach EN 16931.', [$doc['specificationId']]), ['BT-24']);
		}
		$this->required($doc['number'], 'BR-02', $this->l10n->t('Die Rechnungsnummer (BT-1) fehlt.'), 'BT-1');
		if ($doc['issueDate'] === null) {
			$this->error('BR-03', $this->l10n->t('Das Rechnungsdatum (BT-2) fehlt.'), ['BT-2']);
		} elseif (!$this->isDate($doc['issueDate'])) {
			$this->error('BR-03', $this->l10n->t('Das Rechnungsdatum (BT-2) „%s“ ist kein gültiges Datum.', [$doc['issueDate']]), ['BT-2']);
		}
		$this->required($doc['typeCode'], 'BR-04', $this->l10n->t('Der Rechnungstyp (BT-3) fehlt.'), 'BT-3');
		if ($doc['currency'] === null) {
			$this->error('BR-05', $this->l10n->t('Der Währungscode (BT-5) fehlt.'), ['BT-5']);
		} elseif (preg_match('/^[A-Z]{3}$/', $doc['currency']) !== 1) {
			$this->error('BR-CL-04', $this->l10n->t('Der Währungscode (BT-5) „%s“ ist kein ISO-4217-Code.', [$doc['currency']]), ['BT-5']);
		}
		$this->required($model['seller']['name'], 'BR-06', $this->l10n->t('Der Name des Verkäufers (BT-27) fehlt.'), 'BT-27');
		$this->required($model['buyer']['name'], 'BR-07', $this->l10n->t('Der Name des Käufers (BT-44) fehlt.'), 'BT-44');
	}

	/** @param array<string, mixed> $model */
	private function checkParties(array $model): void {
		$seller = $model['seller'];
		$buyer = $model['buyer'];
		if (!$seller['hasAddress']) {
			$this->error('BR-08', $this->l10n->t('Die Anschrift des Verkäufers (BG-5) fehlt.'), ['BG-5']);
		}
		$this->country($seller['country'], 'BR-09', $this->l10n->t('Der Ländercode des Verkäufers (BT-40) fehlt.'), 'BT-40');
		if (!$buyer['hasAddress']) {
			$this->error('BR-10', $this->l10n->t('Die Anschrift des Käufers (BG-8) fehlt.'), ['BG-8']);
		}
		$this->country($buyer['country'], 'BR-11', $this->l10n->t('Der Ländercode des Käufers (BT-55) fehlt.'), 'BT-55');
		if ($seller['id'] === null && $seller['legalId'] === null && $seller['vatId'] === null) {
			$this->error('BR-CO-26', $this->l10n->t('Der Verkäufer braucht eine Kennung (BT-29), eine Registernummer (BT-30) oder eine USt-IdNr. (BT-31).'), ['BT-29', 'BT-30', 'BT-31']);
		}
		foreach (['BT-31' => $seller['vatId'], 'BT-48' => $buyer['vatId']] as $term => $vatId) {
			if ($vatId !== null && preg_match('/^[A-Z]{2}/', $vatId) !== 1) {
				$this->error('BR-CO-09', $this->l10n->t('Die USt-IdNr. (%1$s) „%2$s“ muss mit dem Ländercode beginnen.', [$term, $vatId]), [$term]);
			}
		}
	}

	/** @param list<array<string, mixed>> $lines */
	private function checkLines(array $lines): void {
		if ($lines === []) {
			$this->error('BR-16', $this->l10n->t('Die Rechnung enthält keine Position.'), ['BG-25']);
			return;
		}
		foreach ($lines as $index => $line) {
			$label = $line['id'] ?? (string)($index + 1);
			$this->required($line['id'], 'BR-21', $this->l10n->t('Position %s: Die Positionsnummer (BT-126) fehlt.', [(string)($index + 1)]), 'BT-126');
			$this->required($line['quantity'], 'BR-22', $this->l10n->t('Position %s: Die Menge (BT-129) fehlt.', [$label]), 'BT-129');
			$this->required($line['unitCode'], 'BR-23', $this->l10n->t('Position %s: Die Mengeneinheit (BT-130) fehlt.', [$label]), 'BT-130');
			$this->required($line['netAmountCents'], 'BR-24', $this->l10n->t('Position %s: Der Nettobetrag (BT-131) fehlt.', [$label]), 'BT-131');
			$this->required($line['name'], 'BR-25', $this->l10n->t('Position %s: Die Artikelbezeichnung (BT-153) fehlt.', [$label]), 'BT-153');
			if ($line['netPrice'] === null) {
				$this->error('BR-26', $this->l10n->t('Position %s: Der Nettopreis (BT-146) fehlt.', [$label]), ['BT-146']);
			} elseif (str_starts_with($line['netPrice'], '-')) {
				$this->error('BR-27', $this->l10n->t('Position %s: Der Nettopreis (BT-146) darf nicht negativ sein.', [$label]), ['BT-146']);
			}
			$this->required($line['vatCategory'], 'BR-CO-04', $this->l10n->t('Position %s: Die Umsatzsteuerkategorie (BT-151) fehlt.', [$label]), 'BT-151');
		}
	}

	/** @param array<string, mixed> $model */
	private function checkTotals(array $model): void {
		$t = $model['totals'];
		$this->required($t['lineTotalCents'], 'BR-12', $this->l10n->t('Die Summe der Positionen (BT-106) fehlt.'), 'BT-106');
		$this->required($t['taxBasisTotalCents'], 'BR-13', $this->l10n->t('Der Gesamtbetrag ohne Umsatzsteuer (BT-109) fehlt.'), 'BT-109');
		$this->required($t['grandTotalCents'], 'BR-14', $this->l10n->t('Der Gesamtbetrag mit Umsatzsteuer (BT-112) fehlt.'), 'BT-112');
		$this->required($t['duePayableCents'], 'BR-15', $this->l10n->t('Der fällige Betrag (BT-115) fehlt.'), 'BT-115');

		$lineSum = $this->sum(array_column($this->summedLines($model), 'netAmountCents'));
		if ($t['lineTotalCents'] !== null && $model['lines'] !== [] && $lineSum !== null && $lineSum !== $t['lineTotalCents']) {
			$this->mismatch('BR-CO-10', $this->l10n->t('Die Summe der Positionen (BT-106) muss der Summe der Nettobeträge (BT-131) entsprechen.'), $t['lineTotalCents'], $lineSum, ['BT-106', 'BT-131']);
		}

		$allowances = array_values(array_filter($model['allowancesCharges'], static fn (array $ac) => !$ac['charge']));
		$charges = array_values(array_filter($model['allowancesCharges'], static fn (array $ac) => $ac['charge']));
		$allowanceSum = $this->sum(array_column($allowances, 'amountCents'));
		$chargeSum = $this->sum(array_column($charges, 'amountCents'));
		if (($allowances !== [] || $t['allowanceTotalCents'] !== null) && $allowanceSum !== null && $allowanceSum !== ($t['allowanceTotalCents'] ?? 0)) {
			$this->mismatch('BR-CO-11', $this->l10n->t('Die Summe der Nachlässe (BT-107) muss der Summe der einzelnen Nachlässe (BT-92) entsprechen.'), $t['allowanceTotalCents'] ?? 0, $allowanceSum, ['BT-107']);
		}
		if (($charges !== [] || $t['chargeTotalCents'] !== null) && $chargeSum !== null && $chargeSum !== ($t['chargeTotalCents'] ?? 0)) {
			$this->mismatch('BR-CO-12', $this->l10n->t('Die Summe der Zuschläge (BT-108) muss der Summe der einzelnen Zuschläge (BT-99) entsprechen.'), $t['chargeTotalCents'] ?? 0, $chargeSum, ['BT-108']);
		}

		if ($t['taxBasisTotalCents'] !== null && $t['lineTotalCents'] !== null) {
			$expected = $t['lineTotalCents'] - ($t['allowanceTotalCents'] ?? 0) + ($t['chargeTotalCents'] ?? 0);
			if ($expected !== $t['taxBasisTotalCents']) {
				$this->mismatch('BR-CO-13', $this->l10n->t('Der Gesamtbetrag ohne Umsatzsteuer (BT-109) muss BT-106 minus Nachlässe (BT-107) plus Zuschläge (BT-108) sein.'), $t['taxBasisTotalCents'], $expected, ['BT-109']);
			}
		}

		$taxSum = $this->sum(array_column($model['vatBreakdown'], 'taxCents'));
		if ($taxSum !== null && $t['taxTotalCents'] !== null && $taxSum !== $t['taxTotalCents']) {
			$this->mismatch('BR-CO-14', $this->l10n->t('Die Umsatzsteuer gesamt (BT-110) muss der Summe der Steuerbeträge je Kategorie (BT-117) entsprechen.'), $t['taxTotalCents'], $taxSum, ['BT-110', 'BT-117']);
		}

		if ($t['grandTotalCents'] !== null && $t['taxBasisTotalCents'] !== null) {
			$expected = $t['taxBasisTotalCents'] + ($t['taxTotalCents'] ?? 0);
			if ($expected !== $t['grandTotalCents']) {
				$this->mismatch('BR-CO-15', $this->l10n->t('Der Gesamtbetrag mit Umsatzsteuer (BT-112) muss BT-109 plus Umsatzsteuer (BT-110) sein.'), $t['grandTotalCents'], $expected, ['BT-112']);
			}
		}

		if ($t['duePayableCents'] !== null && $t['grandTotalCents'] !== null) {
			$expected = $t['grandTotalCents'] - ($t['prepaidCents'] ?? 0) + ($t['roundingCents'] ?? 0);
			if ($expected !== $t['duePayableCents']) {
				$this->mismatch('BR-CO-16', $this->l10n->t('Der fällige Betrag (BT-115) muss BT-112 minus Vorauszahlungen (BT-113) plus Rundung (BT-114) sein.'), $t['duePayableCents'], $expected, ['BT-115']);
			}
		}

		if (($t['duePayableCents'] ?? 0) > 0 && $model['document']['dueDate'] === null && $model['document']['paymentTerms'] === null) {
			// Part of EN 16931 since A1:2019, but not in the CEN/KoSIT validation artefacts: a warning, not an error.
			$this->warning('BR-CO-25', $this->l10n->t('Bei einem positiven fälligen Betrag soll ein Fälligkeitsdatum (BT-9) oder eine Zahlungsbedingung (BT-20) angegeben sein.'), ['BT-9', 'BT-20']);
		}
	}

	/** @param array<string, mixed> $model */
	private function checkVatBreakdown(array $model): void {
		$breakdown = $model['vatBreakdown'];
		if ($breakdown === []) {
			$this->error('BR-CO-18', $this->l10n->t('Die Umsatzsteueraufschlüsselung (BG-23) fehlt.'), ['BG-23']);
			return;
		}

		foreach ($breakdown as $vat) {
			$category = (string)($vat['category'] ?? '');
			$infix = self::CATEGORY_RULES[$category] ?? null;
			if ($infix === null) {
				$this->error('BR-CL-17', $this->l10n->t('Die Umsatzsteuerkategorie „%s“ (BT-118) ist unbekannt.', [$category]), ['BT-118']);
				continue;
			}
			$label = $this->vatLabel($category, $vat['rateBp']);

			$expectedBasis = $this->expectedBasis($model, $category, $vat['rateBp']);
			if ($vat['basisCents'] !== null && $expectedBasis !== null && $expectedBasis !== $vat['basisCents']) {
				$this->mismatch('BR-' . $infix . '-08', $this->l10n->t('%s: Die Bemessungsgrundlage (BT-116) muss der Summe der Positionen dieser Kategorie zuzüglich Zuschläge und abzüglich Nachlässe entsprechen.', [$label]), $vat['basisCents'], $expectedBasis, ['BT-116']);
			}

			if ($vat['taxCents'] !== null) {
				if ($category === 'S' || $category === 'L' || $category === 'M') {
					$this->checkTaxAmount($infix, $label, $vat);
				} elseif ($vat['taxCents'] !== 0) {
					$this->error('BR-' . $infix . '-09', $this->l10n->t('%s: Der Steuerbetrag (BT-117) muss 0 sein.', [$label]), ['BT-117']);
				}
			}

			$hasReason = $vat['exemptionReason'] !== null || $vat['exemptionCode'] !== null;
			if (in_array($category, self::NEEDS_EXEMPTION_REASON, true) && !$hasReason) {
				$this->error('BR-' . $infix . '-10', $this->l10n->t('%s: Der Befreiungsgrund (BT-120 oder BT-121) fehlt.', [$label]), ['BT-120', 'BT-121']);
			}
			if (($category === 'S' || $category === 'Z') && $hasReason) {
				$this->error('BR-' . $infix . '-10', $this->l10n->t('%s: Ein Befreiungsgrund (BT-120/BT-121) ist bei dieser Kategorie nicht erlaubt.', [$label]), ['BT-120', 'BT-121']);
			}
		}

		$known = [];
		foreach ($breakdown as $vat) {
			$known[$this->vatKey($vat['category'], $vat['rateBp'])] = true;
		}
		$reported = [];
		foreach ($model['lines'] as $line) {
			$category = $line['vatCategory'];
			if ($category === null || !isset(self::CATEGORY_RULES[$category])) {
				continue;
			}
			$key = $this->vatKey($category, $category === 'O' ? null : $line['vatRateBp']);
			$byCategory = $category === 'O' ? array_filter($breakdown, static fn (array $v) => $v['category'] === 'O') !== [] : isset($known[$key]);
			if (!$byCategory && !isset($reported[$key])) {
				$reported[$key] = true;
				$this->error('BR-' . self::CATEGORY_RULES[$category] . '-01', $this->l10n->t('Zu %s gibt es Positionen, aber keinen Eintrag in der Umsatzsteueraufschlüsselung (BG-23).', [$this->vatLabel($category, $line['vatRateBp'])]), ['BG-23']);
			}
		}
	}

	/** @param array<string, mixed> $vat */
	private function checkTaxAmount(string $infix, string $label, array $vat): void {
		if ($vat['basisCents'] === null || $vat['rateBp'] === null) {
			return;
		}
		$product = $vat['basisCents'] * $vat['rateBp'];
		$expected = ($product < 0 ? -1 : 1) * intdiv(abs($product) + 5000, 10000);
		$diff = abs($vat['taxCents'] - $expected);
		if ($diff === 0) {
			return;
		}
		$message = $this->l10n->t('%s: Der Steuerbetrag (BT-117) muss Bemessungsgrundlage mal Steuersatz sein.', [$label]);
		// KoSIT tolerates a deviation below one currency unit; we flag it as a warning.
		if ($diff >= 100) {
			$this->mismatch('BR-' . $infix . '-09', $message, $vat['taxCents'], $expected, ['BT-117']);
		} else {
			$this->mismatch('BR-' . $infix . '-09', $message, $vat['taxCents'], $expected, ['BT-117'], warning: true);
		}
	}

	/** @param array<string, mixed> $model */
	private function expectedBasis(array $model, string $category, ?int $rateBp): ?int {
		$matches = fn (?string $c, ?int $r): bool => $c === $category && ($category === 'O' || $r === $rateBp);
		$sum = 0;
		foreach ($this->summedLines($model) as $line) {
			if ($matches($line['vatCategory'], $line['vatRateBp'])) {
				if ($line['netAmountCents'] === null) {
					return null;
				}
				$sum += $line['netAmountCents'];
			}
		}
		foreach ($model['allowancesCharges'] as $ac) {
			if ($matches($ac['vatCategory'], $ac['vatRateBp'])) {
				if ($ac['amountCents'] === null) {
					return null;
				}
				$sum += $ac['charge'] ? $ac['amountCents'] : -$ac['amountCents'];
			}
		}
		return $sum;
	}

	/**
	 * @param array<string, mixed> $model
	 * @return list<array<string, mixed>>
	 */
	private function summedLines(array $model): array {
		return array_values(array_filter(
			$model['lines'],
			static fn (array $line) => !in_array($line['lineStatus'] ?? null, self::NOT_SUMMED_LINE_STATUS, true),
		));
	}

	/** @param array<string, mixed> $model */
	private function checkXRechnung(array $model): void {
		$seller = $model['seller'];
		$buyer = $model['buyer'];
		$this->required($model['payment']['meansCode'], 'BR-DE-1', $this->l10n->t('XRechnung: Die Zahlungsanweisungen (BG-16) mit Zahlungsart (BT-81) fehlen.'), 'BT-81');
		if ($seller['contactName'] === null && $seller['contactPhone'] === null && $seller['contactEmail'] === null) {
			$this->error('BR-DE-2', $this->l10n->t('XRechnung: Der Kontakt des Verkäufers (BG-6) fehlt.'), ['BG-6']);
		} else {
			$this->required($seller['contactName'], 'BR-DE-5', $this->l10n->t('XRechnung: Der Ansprechpartner des Verkäufers (BT-41) fehlt.'), 'BT-41');
			$this->required($seller['contactPhone'], 'BR-DE-6', $this->l10n->t('XRechnung: Die Telefonnummer des Verkäufers (BT-42) fehlt.'), 'BT-42');
			$this->required($seller['contactEmail'], 'BR-DE-7', $this->l10n->t('XRechnung: Die E-Mail-Adresse des Verkäufers (BT-43) fehlt.'), 'BT-43');
		}
		$this->required($seller['city'], 'BR-DE-3', $this->l10n->t('XRechnung: Der Ort des Verkäufers (BT-37) fehlt.'), 'BT-37');
		$this->required($seller['postalCode'], 'BR-DE-4', $this->l10n->t('XRechnung: Die Postleitzahl des Verkäufers (BT-38) fehlt.'), 'BT-38');
		$this->required($buyer['city'], 'BR-DE-8', $this->l10n->t('XRechnung: Der Ort des Käufers (BT-52) fehlt.'), 'BT-52');
		$this->required($buyer['postalCode'], 'BR-DE-9', $this->l10n->t('XRechnung: Die Postleitzahl des Käufers (BT-53) fehlt.'), 'BT-53');
		$this->required($model['document']['buyerReference'], 'BR-DE-15', $this->l10n->t('XRechnung: Die Käuferreferenz bzw. Leitweg-ID (BT-10) fehlt.'), 'BT-10');

		$categories = array_column($model['vatBreakdown'], 'category');
		if (array_intersect($categories, self::DE16_CATEGORIES) !== [] && $seller['vatId'] === null && $seller['taxNumber'] === null) {
			$this->error('BR-DE-16', $this->l10n->t('XRechnung: Der Verkäufer braucht eine USt-IdNr. (BT-31) oder eine Steuernummer (BT-32).'), ['BT-31', 'BT-32']);
		}
		if ($seller['electronicAddress'] === null) {
			$this->warning(null, $this->l10n->t('XRechnung 3: Die elektronische Adresse des Verkäufers (BT-34) fehlt.'), ['BT-34']);
		}
		if ($buyer['electronicAddress'] === null) {
			$this->warning(null, $this->l10n->t('XRechnung 3: Die elektronische Adresse des Käufers (BT-49) fehlt.'), ['BT-49']);
		}
	}

	private function country(?string $country, string $rule, string $missingMessage, string $term): void {
		if ($country === null) {
			$this->error($rule, $missingMessage, [$term]);
		} elseif (preg_match('/^[A-Z]{2}$/', $country) !== 1) {
			$this->error('BR-CL-14', $this->l10n->t('Der Ländercode (%1$s) „%2$s“ ist kein ISO-3166-Code.', [$term, $country]), [$term]);
		}
	}

	private function required(mixed $value, string $rule, string $message, string $term): void {
		if ($value === null || $value === '') {
			$this->error($rule, $message, [$term]);
		}
	}

	/** @param list<string> $fields */
	private function mismatch(string $rule, string $message, int $actual, int $expected, array $fields, bool $warning = false): void {
		$text = $message . ' ' . $this->l10n->t('Angegeben: %1$s, erwartet: %2$s.', [$this->money($actual), $this->money($expected)]);
		if ($warning) {
			$this->warning($rule, $text, $fields);
		} else {
			$this->error($rule, $text, $fields);
		}
	}

	/** @param list<?int> $values */
	private function sum(array $values): ?int {
		$sum = 0;
		foreach ($values as $value) {
			if ($value === null) {
				return null;
			}
			$sum += $value;
		}
		return $sum;
	}

	private function money(int $cents): string {
		$abs = abs($cents);
		return ($cents < 0 ? '-' : '') . intdiv($abs, 100) . '.' . str_pad((string)($abs % 100), 2, '0', STR_PAD_LEFT);
	}

	private function vatLabel(string $category, ?int $rateBp): string {
		if ($rateBp === null) {
			return $this->l10n->t('Kategorie %s', [$category]);
		}
		$rate = rtrim(rtrim(intdiv($rateBp, 100) . '.' . str_pad((string)($rateBp % 100), 2, '0', STR_PAD_LEFT), '0'), '.');
		return $this->l10n->t('Kategorie %1$s (%2$s %%)', [$category, $rate]);
	}

	private function vatKey(?string $category, ?int $rateBp): string {
		return ($category ?? '') . '|' . ($rateBp === null ? '' : (string)$rateBp);
	}

	private function isDate(string $value): bool {
		if (preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $value, $m) !== 1) {
			return false;
		}
		return checkdate((int)$m[2], (int)$m[3], (int)$m[1]);
	}

	/** @param list<string> $fields */
	private function error(?string $rule, string $message, array $fields): void {
		$this->errors[] = ['rule' => $rule, 'message' => $message, 'fields' => $fields];
	}

	/** @param list<string> $fields */
	private function warning(?string $rule, string $message, array $fields): void {
		$this->warnings[] = ['rule' => $rule, 'message' => $message, 'fields' => $fields];
	}
}
