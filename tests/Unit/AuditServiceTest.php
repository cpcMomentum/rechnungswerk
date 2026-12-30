<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Db\ApiKey;
use OCA\Rechnungswerk\Db\ApiKeyMapper;
use OCA\Rechnungswerk\Db\AuditEntry;
use OCA\Rechnungswerk\Db\AuditEntryMapper;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\Recurring;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\AuthContext;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\EventDispatcher\IEventDispatcher;
use OCP\IUserManager;
use OCP\Log\Audit\CriticalActionPerformedEvent;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class AuditServiceTest extends TestCase {

	private AuditEntryMapper&MockObject $mapper;
	private ApiKeyMapper&MockObject $apiKeyMapper;
	private AuthContext&MockObject $authContext;
	private IUserManager&MockObject $userManager;
	private IEventDispatcher&MockObject $eventDispatcher;
	private AuditService $service;

	protected function setUp(): void {
		$this->mapper = $this->createMock(AuditEntryMapper::class);
		$this->apiKeyMapper = $this->createMock(ApiKeyMapper::class);
		$this->authContext = $this->createMock(AuthContext::class);
		$this->userManager = $this->createMock(IUserManager::class);
		$this->eventDispatcher = $this->createMock(IEventDispatcher::class);
		$timeFactory = $this->createMock(ITimeFactory::class);
		$timeFactory->method('getTime')->willReturn(1_800_000_000);

		$this->service = new AuditService(
			$this->mapper,
			$this->apiKeyMapper,
			$this->authContext,
			$this->userManager,
			$this->eventDispatcher,
			$timeFactory,
			$this->createMock(LoggerInterface::class),
		);
	}

	private function draft(): Invoice {
		$invoice = new Invoice();
		$invoice->setId(15);
		$invoice->setInvoiceType(Invoice::TYPE_INVOICE);
		return $invoice;
	}

	public function testSessionUserIsRecordedWithoutKey(): void {
		$this->authContext->method('getUserId')->willReturn('alice');
		$this->authContext->method('getApiKeyId')->willReturn(null);

		$this->mapper->expects($this->once())->method('insert')
			->with($this->callback(function (AuditEntry $e): bool {
				return $e->getUserId() === 'alice'
					&& $e->getApiKeyId() === null
					&& $e->getAction() === AuditEntry::DELETE
					&& $e->getDocumentId() === 15
					&& $e->getDocumentType() === Invoice::TYPE_INVOICE
					&& $e->getDocumentNumber() === null
					&& $e->getCreatedAt() === 1_800_000_000;
			}))
			->willReturnArgument(0);

		$this->service->record(AuditEntry::DELETE, $this->draft());
	}

	public function testApiKeyIsRecordedForMachineAccess(): void {
		$this->authContext->method('getUserId')->willReturn('wilma');
		$this->authContext->method('getApiKeyId')->willReturn(3);

		$this->mapper->expects($this->once())->method('insert')
			->with($this->callback(fn (AuditEntry $e): bool => $e->getUserId() === 'wilma' && $e->getApiKeyId() === 3))
			->willReturnArgument(0);

		$this->service->record(AuditEntry::CREATE, $this->draft());
	}

	public function testRecurringSeriesUsesItsOwnTypeWithoutAnInvoiceNumber(): void {
		$series = new Recurring();
		$series->setId(7);
		$series->setName('Miete');
		$this->mapper->expects($this->once())->method('insert')
			->with($this->callback(fn (AuditEntry $e): bool => $e->getDocumentId() === 7
				&& $e->getDocumentType() === Recurring::TYPE_SERIES
				&& $e->getDocumentNumber() === null))
			->willReturnArgument(0);

		$this->service->recordRecurring(AuditEntry::UPDATE, $series);
	}

	public function testAuditEventCarriesNoNullParameters(): void {
		$this->authContext->method('getUserId')->willReturn(null);
		$this->authContext->method('getApiKeyId')->willReturn(null);
		$this->mapper->method('insert')->willReturnArgument(0);

		$this->eventDispatcher->expects($this->once())->method('dispatchTyped')
			->with($this->callback(function (CriticalActionPerformedEvent $event): bool {
				$params = $event->getParameters();
				foreach ($params as $value) {
					if (!is_string($value)) {
						return false;
					}
				}
				return substr_count($event->getLogMessage(), '%s') === count($params)
					&& $params['action'] === AuditEntry::DELETE
					&& $params['id'] === '15';
			}));

		$this->service->record(AuditEntry::DELETE, $this->draft());
		$this->service->flush();
	}

	public function testTheReceivedAmountReachesTheAuditLog(): void {
		$this->mapper->method('insert')->willReturnArgument(0);
		$this->eventDispatcher->expects($this->once())->method('dispatchTyped')
			->with($this->callback(static fn (CriticalActionPerformedEvent $event): bool
				=> str_ends_with(vsprintf($event->getLogMessage(), $event->getParameters()), 'amount in cents 238000')));

		$this->service->record(AuditEntry::PAY, $this->draft(), 238000);
		$this->service->flush();
	}

	public function testEventWaitsForFlush(): void {
		$this->mapper->method('insert')->willReturnArgument(0);
		$this->eventDispatcher->expects($this->never())->method('dispatchTyped');

		$this->service->record(AuditEntry::DELETE, $this->draft());
		$this->service->discard();
		$this->service->flush();
	}

	public function testFailingListenerDoesNotEscapeFlush(): void {
		$this->mapper->method('insert')->willReturnArgument(0);
		$this->eventDispatcher->method('dispatchTyped')->willThrowException(new \RuntimeException('listener'));

		$this->service->record(AuditEntry::COMMIT, $this->draft());
		$this->service->flush();
		$this->addToAssertionCount(1);
	}

	public function testAnEntryKeepsTheCompanyOfItsDocument(): void {
		$stored = [];
		$this->mapper->method('insert')->willReturnCallback(function (AuditEntry $entry) use (&$stored): AuditEntry {
			$stored[] = $entry->getCompanyId();
			return $entry;
		});
		$document = $this->draft();
		$document->setCompanyId(8);
		$series = new \OCA\Rechnungswerk\Db\Recurring();
		$series->setCompanyId(9);

		$this->service->record(AuditEntry::COMMIT, $document);
		$this->service->recordRecurring(AuditEntry::RECURRING_PAUSE, $series);

		$this->assertSame([8, 9], $stored);
	}

	public function testRecordNowDispatchesRightAway(): void {
		$this->mapper->method('insert')->willReturnArgument(0);
		$this->eventDispatcher->expects($this->once())->method('dispatchTyped');

		$this->service->recordNow(AuditEntry::DATEV_CONFIRM, $this->draft());
	}

	public function testRecordNowOnlyLogsAFailingEntry(): void {
		$this->mapper->method('insert')->willThrowException(new \RuntimeException('db down'));
		$this->eventDispatcher->expects($this->never())->method('dispatchTyped');

		$this->service->recordNow(AuditEntry::DATEV_SEND, $this->draft());
		$this->service->flush();
	}

	public function testPresentResolvesNamesAndMarksDeletedDocuments(): void {
		$byUser = $this->entry(1, 15, 'alice', null);
		$byKey = $this->entry(2, 16, 'gone', 3);
		$this->mapper->method('findPage')->willReturn([$byUser, $byKey]);
		$this->mapper->method('existingDocumentIds')->with([15, 16])->willReturn([16 => true]);
		$this->userManager->method('getDisplayName')->willReturnMap([
			['alice', 'Alice Admin'],
			['gone', null],
		]);
		$key = new ApiKey();
		$key->setName('WerkPlus');
		$this->apiKeyMapper->method('find')->with(3)->willReturn($key);

		$rows = $this->service->list(5, null, 50, 0);

		$this->assertSame('Alice Admin', $rows[0]['userDisplayName']);
		$this->assertNull($rows[0]['apiKeyName']);
		$this->assertFalse($rows[0]['documentExists']);
		$this->assertSame('gone', $rows[1]['userDisplayName']);
		$this->assertSame('WerkPlus', $rows[1]['apiKeyName']);
		$this->assertTrue($rows[1]['documentExists']);
	}

	public function testPresentChecksSeriesAndInvoiceTablesByDocumentType(): void {
		$series = $this->entry(1, 7, 'alice', null);
		$series->setDocumentType(Recurring::TYPE_SERIES);
		$template = $this->entry(2, 15, 'alice', null);
		$template->setDocumentType(Invoice::TYPE_RECURRING_TEMPLATE);
		$this->mapper->method('findPage')->willReturn([$series, $template]);
		$calls = [];
		$this->mapper->method('existingDocumentIds')->willReturnCallback(
			function (array $ids, ?string $type = null) use (&$calls): array {
				$calls[] = [$ids, $type];
				return $type === Recurring::TYPE_SERIES ? [7 => true] : [15 => true];
			},
		);

		$rows = $this->service->list(5, null, 50, 0);

		$this->assertSame([[[15], null], [[7], Recurring::TYPE_SERIES]], $calls);
		$this->assertTrue($rows[0]['documentExists']);
		$this->assertTrue($rows[1]['documentExists']);
	}

	public function testListClampsPageSize(): void {
		$this->mapper->expects($this->once())->method('findPage')
			->with(5, 'RE', AuditService::PAGE_SIZE_MAX, 0)
			->willReturn([]);

		$this->service->list(5, 'RE', 100000, -5);
	}

	private function entry(int $id, int $documentId, string $userId, ?int $keyId): AuditEntry {
		$entry = new AuditEntry();
		$entry->setId($id);
		$entry->setCreatedAt(1_800_000_000);
		$entry->setUserId($userId);
		$entry->setApiKeyId($keyId);
		$entry->setAction(AuditEntry::CREATE);
		$entry->setDocumentId($documentId);
		$entry->setDocumentType(Invoice::TYPE_INVOICE);
		return $entry;
	}

	public function testMandateActionGoesToTheAdminAuditWithoutBankDataOrDocumentRow(): void {
		$this->authContext->method('getUserId')->willReturn('wilma');
		$this->authContext->method('getApiKeyId')->willReturn(3);
		$this->mapper->expects($this->never())->method('insert');
		$dispatched = null;
		$this->eventDispatcher->expects($this->once())->method('dispatchTyped')
			->willReturnCallback(function (CriticalActionPerformedEvent $e) use (&$dispatched): void {
				$dispatched = $e;
			});

		$mandate = new \OCA\Rechnungswerk\Db\Mandate();
		$mandate->setId(21);
		$mandate->setReference('M-1');
		$mandate->setAccountHolder('Erika Mustermann');
		$mandate->setIbanMasked('DE89 •••• 3000');
		$mandate->setIbanEnc('cipher');
		$this->service->recordMandate('mandate_create', $mandate);

		$this->assertNotNull($dispatched);
		$parameters = $dispatched->getParameters();
		$this->assertSame('21', $parameters['id']);
		$this->assertSame('wilma', $parameters['user']);
		$this->assertSame('3', $parameters['apiKey']);
		$flat = $dispatched->getLogMessage() . json_encode($parameters);
		$this->assertStringNotContainsString('cipher', $flat);
		$this->assertStringNotContainsString('3000', $flat);
		$this->assertStringNotContainsString('Mustermann', $flat);
	}

	public function testAFailingMandateAuditListenerDoesNotBreakTheAction(): void {
		$this->authContext->method('getUserId')->willReturn('wilma');
		$this->eventDispatcher->method('dispatchTyped')->willThrowException(new \RuntimeException('listener down'));

		$mandate = new \OCA\Rechnungswerk\Db\Mandate();
		$mandate->setId(21);
		$this->service->recordMandate('mandate_revoke', $mandate);

		$this->addToAssertionCount(1);
	}

	public function testQueuedMandateEventsWaitForFlushAndCanBeDropped(): void {
		$this->authContext->method('getUserId')->willReturn('wilma');
		$mandate = new \OCA\Rechnungswerk\Db\Mandate();
		$mandate->setId(21);
		$this->eventDispatcher->expects($this->once())->method('dispatchTyped');

		$this->service->queueMandate('complete_after_final_collection', $mandate);
		$this->service->discard();
		$this->service->queueMandate('complete_after_final_collection', $mandate);
		$this->service->flush();
	}

	public function testBatchEventsNameOnlyBatchAndUser(): void {
		$this->authContext->method('getUserId')->willReturn('wilma');
		$this->mapper->expects($this->never())->method('insert');
		$dispatched = null;
		$this->eventDispatcher->expects($this->once())->method('dispatchTyped')
			->willReturnCallback(function (CriticalActionPerformedEvent $e) use (&$dispatched): void {
				$dispatched = $e;
			});

		$this->service->recordSepaBatch('sepa_batch_download', 40);

		$this->assertSame(['action' => 'sepa_batch_download', 'id' => '40', 'user' => 'wilma'], $dispatched?->getParameters());
	}

	public function testAFailingBatchAuditListenerIsOnlyLogged(): void {
		$this->eventDispatcher->method('dispatchTyped')->willThrowException(new \RuntimeException('listener down'));

		$this->service->recordSepaBatch('sepa_batch_download', 40);
		$this->addToAssertionCount(1);
	}
}
