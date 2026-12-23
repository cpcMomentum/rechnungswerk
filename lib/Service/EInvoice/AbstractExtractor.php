<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service\EInvoice;

use DOMElement;
use DOMNode;
use DOMXPath;

/**
 * Reads the EN16931 business terms (BT-x) of one syntax into the syntax-neutral
 * invoice model used by the check view and the business rules.
 *
 * Money becomes integer cents and rates basis points. A present value that is
 * not a plain decimal with at most two decimals is recorded as malformed
 * (BR-DEC / format errors) and yields null.
 */
abstract class AbstractExtractor {
	private const MAX_RATE_BP = 10000;

	protected DOMXPath $xpath;

	/** @var array<string, string> BT => raw value of amounts that could not be read exactly */
	private array $malformed = [];

	/** @return array<string, mixed> the invoice model plus '_malformed' */
	public function extract(DOMXPath $xpath, DOMElement $root): array {
		$this->xpath = $xpath;
		$this->malformed = [];
		$model = $this->read($root);
		$model['_malformed'] = $this->malformed;
		return $model;
	}

	/** @return array<string, mixed> */
	abstract protected function read(DOMElement $root): array;

	abstract public function specificationId(DOMElement $root): ?string;

	/** @return array{lines: int, allowancesCharges: int, vatBreakdown: int} */
	abstract public function counts(DOMXPath $xpath, DOMElement $root): array;

	protected function isTrue(?string $value): bool {
		return in_array(strtolower((string)$value), ['true', '1'], true);
	}

	protected function text(string $query, ?DOMNode $context = null): ?string {
		$nodes = $this->xpath->query($query, $context);
		if ($nodes === false || $nodes->length === 0) {
			return null;
		}
		$value = trim((string)$nodes->item(0)?->textContent);
		return $value === '' ? null : $value;
	}

	/** @return list<string> */
	protected function texts(string $query, ?DOMNode $context = null): array {
		$result = [];
		$nodes = $this->xpath->query($query, $context);
		if ($nodes !== false) {
			foreach ($nodes as $node) {
				$value = trim((string)$node->textContent);
				if ($value !== '') {
					$result[] = $value;
				}
			}
		}
		return $result;
	}

	/** @return list<DOMElement> */
	protected function elements(string $query, ?DOMNode $context = null): array {
		$result = [];
		$nodes = $this->xpath->query($query, $context);
		if ($nodes !== false) {
			foreach ($nodes as $node) {
				if ($node instanceof DOMElement) {
					$result[] = $node;
				}
			}
		}
		return $result;
	}

	protected function attribute(string $query, string $name, ?DOMNode $context = null): ?string {
		$element = $this->elements($query, $context)[0] ?? null;
		if ($element === null || !$element->hasAttribute($name)) {
			return null;
		}
		$value = trim($element->getAttribute($name));
		return $value === '' ? null : $value;
	}

	protected function amount(string $term, ?string $raw): ?int {
		if ($raw === null || $raw === '') {
			return null;
		}
		$cents = Decimal::toCents($raw);
		$digits = Decimal::fractionDigits($raw);
		if ($cents === null || $digits === null || $digits > 2) {
			$this->malformed[$term] = $raw;
		}
		return $cents;
	}

	protected function rate(string $term, ?string $raw): ?int {
		if ($raw === null) {
			return null;
		}
		$bp = Decimal::toBasisPoints($raw);
		if ($bp === null || abs($bp) > self::MAX_RATE_BP) {
			$this->malformed[$term] = $raw;
			return null;
		}
		return $bp;
	}

	protected function quantity(string $term, ?string $raw): ?string {
		if ($raw === null) {
			return null;
		}
		$normalized = Decimal::normalize($raw);
		if ($normalized === null) {
			$this->malformed[$term] = $raw;
			return $raw;
		}
		return $normalized;
	}
}
