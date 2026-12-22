<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Db\RecurringRun;
use OCP\DB\Types;
use PHPUnit\Framework\TestCase;

class RecurringEntityTest extends TestCase {

	public function testRecurringTemplateIsNotAnInvoiceType(): void {
		$this->assertSame('recurring_template', Invoice::TYPE_RECURRING_TEMPLATE);
		$this->assertContains(Invoice::TYPE_RECURRING_TEMPLATE, Invoice::TYPES);
		$this->assertNotContains(Invoice::TYPE_RECURRING_TEMPLATE, Invoice::INVOICE_TYPES);

		$invoice = new Invoice();
		$invoice->setRecurringId(42);
		$this->assertSame(42, $invoice->getRecurringId());
		$this->assertSame(42, $invoice->jsonSerialize()['recurringId']);
		$this->assertSame(Types::INTEGER, $invoice->getFieldTypes()['recurringId']);
	}

	public function testRecurringSerializationUsesApiDatesAndOmitsIdempotencyKey(): void {
		$recurring = new Recurring();
		$recurring->setId(7);
		$recurring->setOwnerUserId('alice');
		$recurring->setName('Miete');
		$recurring->setTemplateId(11);
		$recurring->setCustomerId(12);
		$recurring->setIntervalMonths(3);
		$recurring->setAnchorDay(31);
		$recurring->setStartDate(new DateTime('2026-01-31'));
		$recurring->setBillingMode(Recurring::BILLING_ARREARS);
		$recurring->setEndType(Recurring::END_COUNT);
		$recurring->setEndCount(12);
		$recurring->setEndDate(new DateTime('2026-12-31'));
		$recurring->setNextIndex(4);
		$recurring->setNextRunDate(new DateTime('2026-04-30'));
		$recurring->setMode(Recurring::MODE_COMMIT_SEND);
		$recurring->setMailSubject('Ihre Miete');
		$recurring->setMailBody('Anhang');
		$recurring->setStatus(Recurring::STATUS_PAUSED);
		$recurring->setPauseReason('manual');
		$recurring->setLastErrorCode('MAIL_FAILED');
		$recurring->setLastErrorAt(new DateTime('2026-12-20 10:15:00+01:00'));
		$recurring->setApiKeyId(9);
		$recurring->setIdempotencyKey('secret-key');
		$recurring->setCreatedAt(new DateTime('2026-12-01 08:00:00+01:00'));
		$recurring->setUpdatedAt(new DateTime('2026-12-20 10:15:00+01:00'));

		$json = $recurring->jsonSerialize();
		$this->assertSame(7, $json['id']);
		$this->assertSame(11, $json['templateId']);
		$this->assertSame(12, $json['customerId']);
		$this->assertSame('2026-01-31', $json['startDate']);
		$this->assertSame('2026-12-31', $json['endDate']);
		$this->assertSame('2026-04-30', $json['nextRunDate']);
		$this->assertSame('2026-12-20T10:15:00+01:00', $json['lastErrorAt']);
		$this->assertSame('2026-12-01T08:00:00+01:00', $json['createdAt']);
		$this->assertSame('2026-12-20T10:15:00+01:00', $json['updatedAt']);
		$this->assertArrayNotHasKey('idempotencyKey', $json);
		$this->assertStringNotContainsString('secret-key', (string)json_encode($json));
	}

	public function testRunSerializationUsesBooleanCatchUpAndAtomStatusDate(): void {
		$run = new RecurringRun();
		$run->setId(3);
		$run->setRecurringId(7);
		$run->setRunDate(new DateTime('2026-04-30'));
		$run->setOccurrenceIndex(4);
		$run->setCatchUp(1);
		$run->setInvoiceId(99);
		$run->setStatus(RecurringRun::STATUS_SEND_FAILED);
		$run->setStatusAt(new DateTime('2026-04-30 12:00:00+02:00'));
		$run->setErrorCode('SMTP_FAILED');

		$json = $run->jsonSerialize();
		$this->assertSame(3, $json['id']);
		$this->assertSame(7, $json['recurringId']);
		$this->assertSame('2026-04-30', $json['runDate']);
		$this->assertSame(4, $json['occurrenceIndex']);
		$this->assertTrue($json['catchUp']);
		$this->assertSame(99, $json['invoiceId']);
		$this->assertSame('2026-04-30T12:00:00+02:00', $json['statusAt']);
		$this->assertSame('SMTP_FAILED', $json['errorCode']);
		$this->assertSame(Types::SMALLINT, $run->getFieldTypes()['catchUp']);
	}

	public function testRecurringPeriodTypeIsSerialized(): void {
		$recurring = new Recurring();
		$recurring->setPeriodType(Recurring::PERIOD_FROM_RUN);

		$this->assertSame(['calendar', 'from_run'], Recurring::PERIOD_TYPES);
		$this->assertSame('from_run', $recurring->jsonSerialize()['periodType']);
		$this->assertSame(Types::STRING, $recurring->getFieldTypes()['periodType']);

		$default = new Recurring();
		$this->assertNull($default->jsonSerialize()['periodType']);
	}
}
