<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Db\Mandate;
use PHPUnit\Framework\TestCase;

class MandateTest extends TestCase {

	private function mandate(): Mandate {
		$m = new Mandate();
		$m->setId(4);
		$m->setReference('M-2026-0001');
		$m->setScheme(Mandate::SCHEME_CORE);
		$m->setRecurring(1);
		$m->setSignedAt(new DateTime('2026-03-01'));
		$m->setAccountHolder('Erika Mustermann');
		$m->setIbanEnc('ciphertext');
		$m->setIbanHmac(str_repeat('a', 128));
		$m->setIbanMasked('DE89 •••• 3000');
		$m->setStatus(Mandate::STATUS_ACTIVE);
		$m->setFinalRequested(0);
		$m->setCreatedAt(1760000000);
		$m->setCreatedBy('alice');
		return $m;
	}

	public function testJsonNeverCarriesCiphertextOrFingerprint(): void {
		$json = json_encode($this->mandate());

		$this->assertStringNotContainsString('ciphertext', $json);
		$this->assertStringNotContainsString(str_repeat('a', 128), $json);
		$this->assertArrayNotHasKey('iban', $this->mandate()->jsonSerialize());
		$this->assertSame('DE89 •••• 3000', $this->mandate()->jsonSerialize()['ibanMasked']);
		$this->assertSame('2026-03-01', $this->mandate()->jsonSerialize()['signedAt']);
		$this->assertTrue($this->mandate()->jsonSerialize()['recurring']);
	}

	public function testRecurringMandateIsCollectedAsRcurEvenTheFirstTime(): void {
		$this->assertSame(Mandate::SEQ_RCUR, $this->mandate()->sequenceType());
	}

	public function testFirstCollectionCanBeMarkedFrstOnRequest(): void {
		$m = $this->mandate();
		$this->assertSame(Mandate::SEQ_FRST, $m->sequenceType(distinguishFirst: true));

		$m->setFirstCollectedAt(new DateTime('2026-04-01'));
		$this->assertSame(Mandate::SEQ_RCUR, $m->sequenceType(distinguishFirst: true));
	}

	public function testOneOffMandateIsOoff(): void {
		$m = $this->mandate();
		$m->setRecurring(0);
		$this->assertSame(Mandate::SEQ_OOFF, $m->sequenceType());
	}

	public function testFinalRequestTurnsTheNextCollectionIntoFnal(): void {
		$m = $this->mandate();
		$m->setFinalRequested(1);
		$this->assertSame(Mandate::SEQ_FNAL, $m->sequenceType());
	}

	public function testMandateExpiresThirtySixMonthsAfterSignatureWithoutCollection(): void {
		$m = $this->mandate();

		$this->assertSame(Mandate::STATUS_ACTIVE, $m->effectiveStatus(new DateTime('2029-03-01')));
		$this->assertSame(Mandate::STATUS_EXPIRED, $m->effectiveStatus(new DateTime('2029-03-02')));
	}

	public function testLastCollectionRestartsTheThirtySixMonths(): void {
		$m = $this->mandate();
		$m->setLastCollectedAt(new DateTime('2028-12-15'));

		$this->assertSame(Mandate::STATUS_ACTIVE, $m->effectiveStatus(new DateTime('2031-12-15')));
		$this->assertSame(Mandate::STATUS_EXPIRED, $m->effectiveStatus(new DateTime('2031-12-16')));
	}

	public function testRevokedStaysRevoked(): void {
		$m = $this->mandate();
		$m->setStatus(Mandate::STATUS_REVOKED);

		$this->assertSame(Mandate::STATUS_REVOKED, $m->effectiveStatus(new DateTime('2026-03-02')));
	}

	public function testAUsedUpMandateStaysCompleted(): void {
		$m = $this->mandate();
		$m->setStatus(Mandate::STATUS_COMPLETED);

		$this->assertSame(Mandate::STATUS_COMPLETED, $m->effectiveStatus(new DateTime('2030-01-01')));
	}
}
