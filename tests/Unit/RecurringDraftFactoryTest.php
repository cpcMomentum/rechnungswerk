<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use DateTimeInterface;
use OCA\Rechnungswerk\Db\Customer;
use OCA\Rechnungswerk\Db\CustomerMapper;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\RecurrenceCalculator;
use OCA\Rechnungswerk\Service\RecurringDraft;
use OCA\Rechnungswerk\Service\RecurringDraftFactory;
use OCP\AppFramework\Db\DoesNotExistException;
use PHPUnit\Framework\TestCase;

class RecurringDraftFactoryTest extends TestCase {

	/** @var array{customer: ?Customer, text: string, start: string, end: string}|array{} */
	private array $passed = [];

	private function create(CustomerMapper $customers, ?int $customerId): void {
		$invoices = $this->createMock(InvoiceService::class);
		$invoices->method('createFromRecurringTemplate')->willReturnCallback(
			function (Recurring $series, ?Customer $customer, callable $render, DateTimeInterface $start, DateTimeInterface $end): RecurringDraft {
				$this->passed = [
					'customer' => $customer,
					'text' => $render('Miete {leistungsmonat} {jahr}'),
					'start' => $start->format('Y-m-d'),
					'end' => $end->format('Y-m-d'),
				];
				return new RecurringDraft(new Invoice(), false);
			},
		);
		$series = new Recurring();
		$series->setCustomerId($customerId);
		$series->setIntervalMonths(1);
		$series->setAnchorDay(5);
		$series->setStartDate(new DateTime('2026-01-05'));
		$series->setNextIndex(3);
		$series->setBillingMode(Recurring::BILLING_ARREARS);
		$series->setPeriodType(Recurring::PERIOD_CALENDAR);
		(new RecurringDraftFactory($invoices, $customers, new RecurrenceCalculator()))->create($series);
	}

	public function testTheDraftGetsThePeriodOfItsOccurrenceAndTheCurrentCustomer(): void {
		$customer = new Customer();
		$customers = $this->createMock(CustomerMapper::class);
		$customers->expects($this->once())->method('findOne')->with(12)->willReturn($customer);

		$this->create($customers, 12);

		$this->assertSame(['customer' => $customer, 'text' => 'Miete März 2026', 'start' => '2026-03-01', 'end' => '2026-03-31'], $this->passed);
	}

	public function testADeletedCustomerLeavesTheTemplateData(): void {
		$customers = $this->createMock(CustomerMapper::class);
		$customers->method('findOne')->willThrowException(new DoesNotExistException('weg'));

		$this->create($customers, 12);

		$this->assertNull($this->passed['customer']);
	}
}
