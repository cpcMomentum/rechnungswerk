<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use DateTime;
use OCA\Rechnungswerk\Db\Customer;
use OCA\Rechnungswerk\Db\CustomerMapper;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\DB\Exception as DbException;
use OCP\IL10N;

class CustomerService {

	public function __construct(
		private readonly CustomerMapper $mapper,
		private readonly CountryService $countryService,
		private readonly IL10N $l10n,
		private readonly MandateService $mandateService,
	) {
	}

	/**
	 * Ohne Parameter der ganze Bestand; mit search/limit/offset ein Ausschnitt (Handy-App).
	 *
	 * @param array<string, mixed> $query
	 * @return Customer[]
	 * @throws ValidationException
	 */
	public function list(array $query = []): array {
		$filter = $this->listFilter($query);
		return $filter === [] ? $this->mapper->findAll() : $this->mapper->findFiltered($filter);
	}

	/**
	 * Gesamtzahl zur Suche, ohne limit/offset.
	 *
	 * @param array<string, mixed> $query
	 * @throws ValidationException
	 */
	public function count(array $query = []): int {
		$filter = $this->listFilter($query);
		unset($filter['limit'], $filter['offset']);
		return $this->mapper->countFiltered($filter);
	}

	/**
	 * @param array<string, mixed> $query
	 * @return array{search?: string, limit?: int, offset?: int}
	 * @throws ValidationException
	 */
	private function listFilter(array $query): array {
		$filter = [];
		if (isset($query['search']) && is_scalar($query['search']) && trim((string)$query['search']) !== '') {
			$filter['search'] = mb_substr(trim((string)$query['search']), 0, InvoiceService::SEARCH_MAX_LENGTH);
		}
		return $filter + ListPaging::parse($query, $this->l10n);
	}

	/**
	 * @throws NotFoundException
	 */
	public function get(int $id): Customer {
		return $this->findById($id);
	}

	/**
	 * @param array<string, mixed> $data
	 * @throws ValidationException
	 */
	public function create(string $userId, array $data): Customer {
		$this->validate($data);
		$this->ensureUniqueNumber((string)$data['customerNumber'], null);

		$now = new DateTime(); // tz-ok: Zeitstempel
		$customer = new Customer();
		$customer->setOwnerUserId($userId);
		$customer->setCreatedAt($now);
		$customer->setUpdatedAt($now);
		$this->apply($customer, $data, true);
		try {
			return $this->mapper->insert($customer);
		} catch (DbException $e) {
			if ($e->getReason() === DbException::REASON_UNIQUE_CONSTRAINT_VIOLATION) {
				throw $this->duplicateNumberException(trim((string)$data['customerNumber']));
			}
			throw $e;
		}
	}

	/**
	 * @param array<string, mixed> $data
	 * @throws NotFoundException
	 * @throws ValidationException
	 */
	public function update(int $id, array $data): Customer {
		$customer = $this->findById($id);
		$this->validate($data, partial: true);
		if (array_key_exists('customerNumber', $data)
			&& trim((string)$data['customerNumber']) !== $customer->getCustomerNumber()) {
			$this->ensureUniqueNumber((string)$data['customerNumber'], $id);
		}
		$this->apply($customer, $data, false);
		$customer->setUpdatedAt(new DateTime());
		try {
			return $this->mapper->update($customer);
		} catch (DbException $e) {
			if ($e->getReason() === DbException::REASON_UNIQUE_CONSTRAINT_VIOLATION) {
				throw $this->duplicateNumberException(trim((string)$customer->getCustomerNumber()));
			}
			throw $e;
		}
	}

	/**
	 * @throws NotFoundException
	 */
	public function delete(int $id): void {
		$customer = $this->findById($id);
		// Revoke first: if the delete then fails, nothing can be collected against a customer that is meant to be gone.
		$this->mandateService->revokeForCustomer((int)$customer->getId());
		$this->mapper->delete($customer);
	}

	/**
	 * @throws NotFoundException
	 */
	private function findById(int $id): Customer {
		try {
			return $this->mapper->findOne($id);
		} catch (DoesNotExistException) {
			throw new NotFoundException($this->l10n->t('Kunde nicht gefunden.'));
		}
	}

	/**
	 * Company-wide unique customer numbers (manual entry, mirrors DATEV debitor no.).
	 *
	 * @throws ValidationException
	 */
	private function ensureUniqueNumber(string $customerNumber, ?int $excludeId): void {
		$customerNumber = trim($customerNumber);
		if ($customerNumber === '') {
			return;
		}
		foreach ($this->mapper->findAllByNumberIgnoringCase($customerNumber) as $existing) {
			if ($existing->getId() !== $excludeId) {
				throw $this->duplicateNumberException($customerNumber, $existing->getId());
			}
		}
	}

	private function duplicateNumberException(string $customerNumber, ?int $existingId = null): ValidationException {
		$message = $existingId === null
			? $this->l10n->t('Die Kundennummer %s ist bereits vergeben.', [$customerNumber])
			: $this->l10n->t('Die Kundennummer %s ist bereits vergeben (Kunde %d).', [$customerNumber, $existingId]);

		return (new ValidationException($message))->withErrorCode(ErrorCode::CUSTOMER_NUMBER_EXISTS);
	}

	/**
	 * @param array<string, mixed> $data
	 * @throws ValidationException
	 */
	private function validate(array $data, bool $partial = false): void {
		if (!$partial || array_key_exists('name', $data)) {
			$name = trim((string)($data['name'] ?? ''));
			if ($name === '') {
				throw new ValidationException($this->l10n->t('Ein Name ist erforderlich.'));
			}
			if (mb_strlen($name) > 255) {
				throw new ValidationException($this->l10n->t('Der Name darf höchstens 255 Zeichen lang sein.'));
			}
		}
		if (!$partial || array_key_exists('customerNumber', $data)) {
			$number = trim((string)($data['customerNumber'] ?? ''));
			if ($number === '') {
				throw new ValidationException($this->l10n->t('Eine Kundennummer ist erforderlich.'));
			}
			if (mb_strlen($number) > 64) {
				throw new ValidationException($this->l10n->t('Die Kundennummer darf höchstens 64 Zeichen lang sein.'));
			}
		}
		if (array_key_exists('addressAddition', $data)) {
			// Die Spalte ist 255 Zeichen breit; ohne Pruefung liefe ein laengerer
			// Wert erst in der Datenbank auf und dort als 500er (#304).
			$addition = trim((string)($data['addressAddition'] ?? ''));
			if (mb_strlen($addition) > 255) {
				throw new ValidationException($this->l10n->t('Der Adresszusatz darf höchstens 255 Zeichen lang sein.'));
			}
		}
		if (array_key_exists('vatId', $data)) {
			$vatId = trim((string)($data['vatId'] ?? ''));
			if (mb_strlen($vatId) > 64) {
				throw new ValidationException($this->l10n->t('Die USt-IdNr. darf höchstens 64 Zeichen lang sein.'));
			}
		}
		if (array_key_exists('postalCode', $data)) {
			$postalCode = trim((string)($data['postalCode'] ?? ''));
			if (mb_strlen($postalCode) > 16) {
				throw new ValidationException($this->l10n->t('Die PLZ darf höchstens 16 Zeichen lang sein.'));
			}
		}
		if (array_key_exists('city', $data)) {
			$city = trim((string)($data['city'] ?? ''));
			if (mb_strlen($city) > 255) {
				throw new ValidationException($this->l10n->t('Der Ort darf höchstens 255 Zeichen lang sein.'));
			}
		}
		if (array_key_exists('email', $data)) {
			$email = trim((string)($data['email'] ?? ''));
			if (mb_strlen($email) > 255) {
				throw new ValidationException($this->l10n->t('Die E-Mail-Adresse darf höchstens 255 Zeichen lang sein.'));
			}
		}
		if (array_key_exists('contactPerson', $data)) {
			$contactPerson = trim((string)($data['contactPerson'] ?? ''));
			if (mb_strlen($contactPerson) > 255) {
				throw new ValidationException($this->l10n->t('Der Ansprechpartner darf höchstens 255 Zeichen lang sein.'));
			}
		}
		if (array_key_exists('phone', $data)) {
			$phone = trim((string)($data['phone'] ?? ''));
			if (mb_strlen($phone) > 64) {
				throw new ValidationException($this->l10n->t('Die Telefonnummer darf höchstens 64 Zeichen lang sein.'));
			}
		}
		if (array_key_exists('supplierNumber', $data)) {
			$supplierNumber = trim((string)($data['supplierNumber'] ?? ''));
			if (mb_strlen($supplierNumber) > 255) {
				throw new ValidationException($this->l10n->t('Die Lieferantennummer darf höchstens 255 Zeichen lang sein.'));
			}
		}
		if (array_key_exists('iban', $data) && trim((string)$data['iban']) !== '' && !Iban::isValid((string)$data['iban'])) {
			throw new ValidationException($this->l10n->t('Die IBAN ist ungültig (Format oder Prüfziffer).'));
		}
		if (array_key_exists('defaultTaxRateBp', $data) && $data['defaultTaxRateBp'] !== null && (int)$data['defaultTaxRateBp'] < 0) {
			throw new ValidationException($this->l10n->t('Der Steuersatz darf nicht negativ sein.'));
		}
		if (array_key_exists('defaultPaymentTermDays', $data) && $data['defaultPaymentTermDays'] !== null && (int)$data['defaultPaymentTermDays'] < 0) {
			throw new ValidationException($this->l10n->t('Das Zahlungsziel darf nicht negativ sein.'));
		}
	}

	/**
	 * @param array<string, mixed> $data
	 */
	private function apply(Customer $customer, array $data, bool $isNew): void {
		if (array_key_exists('customerNumber', $data)) {
			$customer->setCustomerNumber(trim((string)$data['customerNumber']));
		}
		if (array_key_exists('name', $data)) {
			$customer->setName(trim((string)$data['name']));
		}
		foreach ([
			'vatId' => 'setVatId',
			'supplierNumber' => 'setSupplierNumber',
			'addressAddition' => 'setAddressAddition',
			'address' => 'setAddress',
			'postalCode' => 'setPostalCode',
			'city' => 'setCity',
			'contactPerson' => 'setContactPerson',
			'phone' => 'setPhone',
			'email' => 'setEmail',
			'bankAccountHolder' => 'setBankAccountHolder',
			'iban' => 'setIban',
			'bic' => 'setBic',
			'bankName' => 'setBankName',
			'note' => 'setNote',
		] as $key => $setter) {
			if (array_key_exists($key, $data)) {
				$value = $data[$key] !== null && trim((string)$data[$key]) !== '' ? trim((string)$data[$key]) : null;
				$customer->$setter($value);
			}
		}
		if (array_key_exists('country', $data)) {
			// Leer heisst Inland, ein Name wie "Deutschland" wird uebersetzt,
			// Unbekanntes abgelehnt statt in die zwei Zeichen breite Spalte
			// zu laufen und dort einen 500er auszuloesen (#167).
			$customer->setCountry($this->countryService->resolveForStorage($data['country']));
		} elseif ($isNew) {
			$customer->setCountry('DE');
		}
		if (array_key_exists('defaultPaymentTermDays', $data)) {
			$customer->setDefaultPaymentTermDays($data['defaultPaymentTermDays'] !== null && $data['defaultPaymentTermDays'] !== '' ? (int)$data['defaultPaymentTermDays'] : null);
		}
		if (array_key_exists('defaultTaxRateBp', $data)) {
			$customer->setDefaultTaxRateBp($data['defaultTaxRateBp'] !== null && $data['defaultTaxRateBp'] !== '' ? (int)$data['defaultTaxRateBp'] : null);
		}
	}
}
