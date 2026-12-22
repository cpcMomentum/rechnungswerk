<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Mcp;

use OCA\Rechnungswerk\Db\Customer;
use OCA\Rechnungswerk\Mcp\CustomerWriter;
use PHPUnit\Framework\TestCase;

class CustomerWriterTest extends TestCase {

	public function testMapsOnlyGivenFieldsAndUppercasesCountry(): void {
		$data = (new CustomerWriter())->toServiceData([
			'name' => 'Alpha GmbH',
			'customer_number' => 'K-1001',
			'country' => 'de',
			'default_payment_term_days' => 14,
		]);

		$this->assertSame([
			'name' => 'Alpha GmbH',
			'customerNumber' => 'K-1001',
			'country' => 'DE',
			'defaultPaymentTermDays' => 14,
		], $data);
		$this->assertArrayNotHasKey('iban', $data);
		$this->assertArrayNotHasKey('note', $data);
	}

	public function testWarningsMatchTheNonBlockingUiChecks(): void {
		$writer = new CustomerWriter();
		$incomplete = new Customer();
		$incomplete->setName('Alpha GmbH');
		$incomplete->setCustomerNumber('K-1001');

		$this->assertSame(['NO_EMAIL', 'ADDRESS_INCOMPLETE'], $writer->warnings($incomplete));

		$complete = new Customer();
		$complete->setName('Alpha GmbH');
		$complete->setCustomerNumber('K-1001');
		$complete->setAddress('Hauptstr. 1');
		$complete->setPostalCode('10115');
		$complete->setCity('Berlin');
		$complete->setEmail('rechnung@alpha.example');

		$this->assertSame([], $writer->warnings($complete));
	}
}
