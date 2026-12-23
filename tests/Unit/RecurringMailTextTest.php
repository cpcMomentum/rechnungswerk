<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Service\RecurringMailText;
use PHPUnit\Framework\TestCase;

class RecurringMailTextTest extends TestCase {

	private const INVOICE = [
		'number' => 'RE-2026-0042',
		'performancePeriodStart' => '2026-03-01',
		'performancePeriodEnd' => '2026-03-31',
		'greeting' => 'Sehr geehrte Damen und Herren,',
		'extraText' => 'Mit freundlichen Grüßen',
	];

	public function testSubjectAndBodyOfTheSeriesAreRendered(): void {
		$mail = RecurringMailText::render('Miete {leistungsmonat}: {rechnungsnummer}', 'Zeitraum {zeitraum_von} bis {zeitraum_bis}, Nr. {rechnungsnummer}, {fremd}', self::INVOICE);

		$this->assertSame('Miete März: RE-2026-0042', $mail['subject']);
		$this->assertSame('Zeitraum 01.03.2026 bis 31.03.2026, Nr. RE-2026-0042, {fremd}', $mail['body']);
	}

	public function testWithoutOwnTextsTheWordingOfTheSendDialogIsUsed(): void {
		$mail = RecurringMailText::render(null, null, self::INVOICE);

		$this->assertSame('Rechnung RE-2026-0042', $mail['subject']);
		$this->assertSame("Sehr geehrte Damen und Herren,\n\nMit freundlichen Grüßen", $mail['body']);
	}

	public function testAnInvoiceWithoutAGreetingGetsTheStandardSentence(): void {
		$mail = RecurringMailText::render(null, null, ['greeting' => ' ', 'extraText' => null] + self::INVOICE);

		$this->assertSame("Guten Tag,\n\nanbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).", $mail['body']);
	}
}
