<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\BackgroundJob;

use OCA\Rechnungswerk\Service\RecurringRunner;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\BackgroundJob\TimedJob;
use Psr\Log\LoggerInterface;

class RecurringInvoiceJob extends TimedJob {

	public function __construct(
		ITimeFactory $time,
		private readonly RecurringRunner $runner,
		private readonly LoggerInterface $logger,
	) {
		parent::__construct($time);
		$this->setInterval(3600);
		$this->setAllowParallelRuns(false);
	}

	protected function run($argument): void {
		try {
			$this->runner->run();
		} catch (\Throwable $e) {
			$this->logger->error('RechnungsWerk: Serienlauf abgebrochen', ['exception' => $e]);
		}
	}
}
