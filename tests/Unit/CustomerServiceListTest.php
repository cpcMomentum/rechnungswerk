<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\CustomerMapper;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\CountryService;
use OCA\Rechnungswerk\Service\CustomerService;
use OCA\Rechnungswerk\Service\MandateService;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

/** Kundenliste für die Handy-App: Suche und Ausschnitt; ohne Parameter bleibt sie der ganze Bestand. */
class CustomerServiceListTest extends TestCase {

	use TranslatorStub;

	private CustomerMapper&MockObject $mapper;
	private CustomerService $service;

	protected function setUp(): void {
		parent::setUp();
		$this->mapper = $this->createMock(CustomerMapper::class);
		$this->service = new CustomerService($this->mapper, new CountryService($this->l10nStub()), $this->l10nStub(), $this->createMock(MandateService::class));
	}

	public function testWithoutParametersTheWholeBaseIsRead(): void {
		$this->mapper->expects($this->once())->method('findAll')->willReturn([]);
		$this->mapper->expects($this->never())->method('findFiltered');

		$this->assertSame([], $this->service->list());
	}

	public function testSearchAndPagingArePassedOn(): void {
		$this->mapper->expects($this->once())->method('findFiltered')
			->with(['search' => 'Muster', 'limit' => 25, 'offset' => 50])
			->willReturn([]);

		$this->service->list(['search' => ' Muster ', 'limit' => '25', 'offset' => '50', 'colour' => 'blue']);
	}

	public function testLimitIsCapped(): void {
		$this->mapper->expects($this->once())->method('findFiltered')
			->with(['limit' => 500])
			->willReturn([]);

		$this->service->list(['limit' => '9999']);
	}

	public function testBlankSearchIsNoFilter(): void {
		$this->mapper->expects($this->once())->method('findAll')->willReturn([]);

		$this->service->list(['search' => '  ']);
	}

	public function testUnreadablePagingIsRefused(): void {
		$this->mapper->expects($this->never())->method('findFiltered');
		$this->mapper->expects($this->never())->method('findAll');

		$this->expectException(ValidationException::class);
		$this->service->list(['limit' => 'viele']);
	}

	public function testCountKeepsSearchButDropsPaging(): void {
		$this->mapper->expects($this->once())->method('countFiltered')->with(['search' => 'Muster'])->willReturn(12);

		$this->assertSame(12, $this->service->count(['search' => 'Muster', 'limit' => '5', 'offset' => '5']));
	}
}
