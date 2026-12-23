<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use Digitick\Sepa\TransferFile\Factory\TransferFileFacadeFactory;
use Digitick\Sepa\Util\StringHelper;
use InvalidArgumentException;
use OCA\Rechnungswerk\Db\Mandate;

/** pain.008.001.08 per DK annex 3 (GBIC_5): one scheme per file, one payment block per sequence and date. */
class Pain008Builder {

	public const FORMAT = 'pain.008.001.08';
	private const NAME_MAX = 70;
	private const REMITTANCE_MAX = 140;
	private const ID_MAX = 35;

	/** Characters the DK schema allows in identifiers (RestrictedIdentificationSEPA1). */
	public static function sanitizeId(string $value): string {
		$clean = preg_replace("/[^A-Za-z0-9+?\\/\\-:().,' ]/u", '-', $value) ?? '';
		$clean = trim(mb_substr($clean, 0, self::ID_MAX));
		return $clean === '' ? 'NOTPROVIDED' : $clean;
	}

	/** @param list<Pain008Transaction> $transactions */
	public function build(string $messageId, string $scheme, Pain008Creditor $creditor, array $transactions): string {
		if ($transactions === []) {
			throw new InvalidArgumentException('A pain.008 file needs at least one transaction.');
		}
		if (!in_array($scheme, Mandate::SCHEMES, true)) {
			throw new InvalidArgumentException('Unknown direct debit scheme ' . $scheme);
		}

		$file = TransferFileFacadeFactory::createDirectDebit(self::sanitizeId($messageId), $this->text($creditor->name, self::NAME_MAX), self::FORMAT);
		$blocks = [];
		foreach ($transactions as $tx) {
			$key = $tx->sequenceType . ' ' . $tx->collectionDate->format('Y-m-d');
			if (!isset($blocks[$key])) {
				$blocks[$key] = self::sanitizeId($messageId . '-' . (count($blocks) + 1));
				$file->addPaymentInfo($blocks[$key], array_filter([
					'id' => $blocks[$key],
					'creditorName' => $this->text($creditor->name, self::NAME_MAX),
					'creditorAccountIBAN' => $creditor->iban,
					'creditorAgentBIC' => $creditor->bic,
					'seqType' => $tx->sequenceType,
					'creditorId' => $creditor->creditorId,
					'localInstrumentCode' => $scheme,
					'dueDate' => \DateTimeImmutable::createFromInterface($tx->collectionDate),
				], static fn ($v) => $v !== null && $v !== ''));
			}
			// GBIC_5: an address needs town and country; anything less makes the file invalid, so it is left out.
			$address = trim((string)$tx->city) !== '' && trim((string)$tx->country) !== '';
			$file->addTransfer($blocks[$key], array_filter([
				'amount' => $tx->amountCents,
				'debtorIban' => $tx->debtorIban,
				'debtorBic' => $tx->debtorBic,
				'debtorName' => $this->text($tx->debtorName, self::NAME_MAX),
				'debtorMandate' => $tx->mandateReference,
				'debtorMandateSignDate' => \DateTimeImmutable::createFromInterface($tx->mandateSignedAt),
				'remittanceInformation' => $this->text($tx->remittance, self::REMITTANCE_MAX),
				'endToEndId' => self::sanitizeId($tx->endToEndId),
				'streetName' => $address && $tx->street !== null ? $this->text($tx->street, self::NAME_MAX) : null,
				'postCode' => $address && $tx->postalCode !== null ? $this->text($tx->postalCode, 16) : null,
				'townName' => $address ? $this->text((string)$tx->city, 35) : null,
				'debtorCountry' => $address ? strtoupper(trim((string)$tx->country)) : null,
			], static fn ($v) => $v !== null && $v !== ''));
		}
		return $file->asXML();
	}

	/** Transliterated first, as the library would do it later: an umlaut becomes two characters. */
	private function text(string $value, int $max): string {
		$value = trim(preg_replace('/\s+/', ' ', StringHelper::sanitizeString($value)) ?? '');
		return trim(substr($value === '' ? 'NOTPROVIDED' : $value, 0, $max));
	}
}
