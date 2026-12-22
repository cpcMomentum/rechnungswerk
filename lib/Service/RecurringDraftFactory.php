<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use OCA\Rechnungswerk\Db\Customer;
use OCA\Rechnungswerk\Db\CustomerMapper;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\Recurring;
use OCP\AppFramework\Db\DoesNotExistException;

/** Creates the draft for the next occurrence of a series inside the caller's transaction. */
class RecurringDraftFactory {

	public function __construct(
		private readonly InvoiceService $invoices,
		private readonly CustomerMapper $customers,
		private readonly RecurrenceCalculator $calculator,
	) {
	}

	public function create(Recurring $series): Invoice {
		$period = $this->calculator->performancePeriod(
			$series->getStartDate(), $series->getAnchorDay(), $series->getIntervalMonths(),
			(int)$series->getNextIndex(), $series->getBillingMode(), $series->getPeriodType(),
		);
		return $this->invoices->createFromRecurringTemplate(
			$series,
			$this->customer($series),
			static fn (string $text): string => RecurringPlaceholders::render($text, $period['start'], $period['end']),
			$period['start'],
			$period['end'],
		);
	}

	private function customer(Recurring $series): ?Customer {
		if ($series->getCustomerId() === null) {
			return null;
		}
		try {
			return $this->customers->findOne($series->getCustomerId());
		} catch (DoesNotExistException) {
			return null;
		}
	}
}
