<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\Customer;
use OCA\Rechnungswerk\Db\CustomerMapper;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\CountryService;
use OCA\Rechnungswerk\Service\CustomerService;
use OCA\Rechnungswerk\Service\MandateService;
use PHPUnit\Framework\MockObject\MockObject;
use OCP\AppFramework\Db\DoesNotExistException;
use PHPUnit\Framework\TestCase;

class CustomerServiceTest extends TestCase {

	use TranslatorStub;

	private CustomerMapper $mapper;
	private CustomerService $service;

	private MandateService&MockObject $mandates;

	protected function setUp(): void {
		parent::setUp();
		$this->mapper = $this->createMock(CustomerMapper::class);
		$this->mandates = $this->createMock(MandateService::class);
		$this->service = new CustomerService($this->mapper, new CountryService($this->l10nStub()), $this->l10nStub(), $this->mandates);
	}

	private function freeNumber(): void {
		$this->mapper->method('findByNumber')
			->willThrowException(new DoesNotExistException('none'));
	}

	public function testCreateAppliesDefaults(): void {
		$this->freeNumber();
		$this->mapper->method('insert')->willReturnArgument(0);

		$customer = $this->service->create('alice', [
			'customerNumber' => ' 10001 ',
			'name' => '  Muster GmbH  ',
		]);

		$this->assertSame('10001', $customer->getCustomerNumber());
		$this->assertSame('Muster GmbH', $customer->getName());
		$this->assertSame('alice', $customer->getOwnerUserId());
		$this->assertSame('DE', $customer->getCountry());
		$this->assertNull($customer->getDefaultPaymentTermDays());
		$this->assertNull($customer->getDefaultTaxRateBp());
	}

	public function testCreateKeepsProvidedValues(): void {
		$this->freeNumber();
		$this->mapper->method('insert')->willReturnArgument(0);

		$customer = $this->service->create('alice', [
			'customerNumber' => '10002',
			'name' => 'Hofladen',
			'iban' => 'DE89 3704 0044 0532 0130 00',
			'defaultPaymentTermDays' => 30,
			'defaultTaxRateBp' => 700,
			'country' => 'at',
		]);

		$this->assertSame('DE89 3704 0044 0532 0130 00', $customer->getIban());
		$this->assertSame(30, $customer->getDefaultPaymentTermDays());
		$this->assertSame(700, $customer->getDefaultTaxRateBp());
		$this->assertSame('AT', $customer->getCountry());
	}

	public function testCreateKeepsSupplierNumber(): void {
		$this->freeNumber();
		$this->mapper->method('insert')->willReturnArgument(0);

		$customer = $this->service->create('alice', [
			'customerNumber' => '10006',
			'name' => 'Hofladen',
			'supplierNumber' => '  L-4711  ',
		]);

		$this->assertSame('L-4711', $customer->getSupplierNumber());
	}

	public function testCreateRejectsTooLongSupplierNumber(): void {
		$this->freeNumber();
		$this->mapper->method('insert')->willReturnArgument(0);

		$this->expectException(ValidationException::class);
		$this->service->create('alice', [
			'customerNumber' => '10007',
			'name' => 'Hofladen',
			'supplierNumber' => str_repeat('L', 256),
		]);
	}

	/**
	 * #167: Beim Uebernehmen aus dem Adressbuch kam "Deutschland" an und lief
	 * ungeprueft in eine zwei Zeichen breite Spalte.
	 */
	public function testCreateTranslatesWrittenOutCountryName(): void {
		$this->freeNumber();
		$this->mapper->method('insert')->willReturnArgument(0);

		$customer = $this->service->create('alice', [
			'customerNumber' => '10003',
			'name' => 'Beispiel GmbH',
			'country' => 'Deutschland',
		]);

		$this->assertSame('DE', $customer->getCountry());
	}

	public function testCreateRejectsUnknownCountryInsteadOfHittingTheDatabase(): void {
		$this->freeNumber();
		$this->mapper->method('insert')->willReturnArgument(0);

		$this->expectException(ValidationException::class);
		$this->service->create('alice', [
			'customerNumber' => '10004',
			'name' => 'Beispiel GmbH',
			'country' => 'Absurdistan',
		]);
	}

	public function testCreateFallsBackToDomesticOnEmptyCountry(): void {
		$this->freeNumber();
		$this->mapper->method('insert')->willReturnArgument(0);

		$customer = $this->service->create('alice', [
			'customerNumber' => '10005',
			'name' => 'Beispiel GmbH',
			'country' => '',
		]);

		$this->assertSame('DE', $customer->getCountry());
	}

	public function testCreateRejectsEmptyName(): void {
		$this->expectException(ValidationException::class);
		$this->service->create('alice', ['customerNumber' => '1', 'name' => '   ']);
	}

	public function testCreateRejectsEmptyCustomerNumber(): void {
		$this->expectException(ValidationException::class);
		$this->service->create('alice', ['customerNumber' => '  ', 'name' => 'X']);
	}

	public function testCreateRejectsDuplicateNumber(): void {
		$existing = new Customer();
		$existing->setId(7);
		$existing->setCustomerNumber('10001');
		$this->mapper->method('findByNumber')->willReturn($existing);

		$this->expectException(ValidationException::class);
		$this->service->create('alice', ['customerNumber' => '10001', 'name' => 'Zweiter']);
	}

	public function testCreateRejectsInvalidIban(): void {
		$this->freeNumber();
		$this->expectException(ValidationException::class);
		$this->service->create('alice', [
			'customerNumber' => '10003',
			'name' => 'X',
			'iban' => 'DE89 3704 0044 0532 0130 01', // wrong check digits
		]);
	}

	public function testUpdateRejectsDuplicateNumberOfOtherCustomer(): void {
		$current = new Customer();
		$current->setId(1);
		$current->setCustomerNumber('10001');
		$other = new Customer();
		$other->setId(2);
		$other->setCustomerNumber('10002');

		$this->mapper->method('findOne')->willReturn($current);
		$this->mapper->method('findByNumber')->willReturn($other);

		$this->expectException(ValidationException::class);
		$this->service->update(1, ['customerNumber' => '10002']);
	}

	public function testUpdateAllowsKeepingOwnNumber(): void {
		$current = new Customer();
		$current->setId(1);
		$current->setCustomerNumber('10001');
		$current->setName('Alt');

		$this->mapper->method('findOne')->willReturn($current);
		$this->mapper->method('findByNumber')->willReturn($current);
		$this->mapper->method('update')->willReturnArgument(0);

		$updated = $this->service->update(1, ['customerNumber' => '10001', 'name' => 'Neu']);
		$this->assertSame('Neu', $updated->getName());
	}

	public function testUpdateRejectsTooLongSupplierNumber(): void {
		$this->mapper->method('findOne')->willReturn($this->existing());
		$this->mapper->expects($this->never())->method('update');

		$this->expectException(ValidationException::class);
		$this->service->update(1, ['supplierNumber' => str_repeat('L', 256)]);
	}

	public function testUpdateClearsBlankSupplierNumber(): void {
		$current = $this->existing();
		$current->setSupplierNumber('L-4711');
		$this->mapper->method('findOne')->willReturn($current);
		$this->mapper->method('update')->willReturnArgument(0);

		$updated = $this->service->update(1, ['supplierNumber' => '   ']);
		$this->assertNull($updated->getSupplierNumber());
	}

	private function existing(): Customer {
		$current = new Customer();
		$current->setId(1);
		$current->setCustomerNumber('10001');
		$current->setName('Alt');

		return $current;
	}

	public function testGetUnknownThrowsNotFound(): void {
		$this->mapper->method('findOne')
			->willThrowException(new DoesNotExistException('nope'));

		$this->expectException(NotFoundException::class);
		$this->service->get(999);
	}

	public function testDeletingACustomerRevokesItsActiveMandatesFirst(): void {
		$customer = new Customer();
		$customer->setId(7);
		$this->mapper->method('findOne')->with(7)->willReturn($customer);
		$order = [];
		$this->mandates->expects($this->once())->method('revokeForCustomer')->with(7)
			->willReturnCallback(function () use (&$order): int {
				$order[] = 'revoke';
				return 1;
			});
		$this->mapper->expects($this->once())->method('delete')->with($customer)
			->willReturnCallback(function (Customer $c) use (&$order): Customer {
				$order[] = 'delete';
				return $c;
			});

		$this->service->delete(7);

		$this->assertSame(['revoke', 'delete'], $order);
	}

	public function testDeletingAnUnknownCustomerRevokesNothing(): void {
		$this->mapper->method('findOne')->willThrowException(new DoesNotExistException('none'));
		$this->mandates->expects($this->never())->method('revokeForCustomer');

		$this->expectException(NotFoundException::class);
		$this->service->delete(99);
	}
}
