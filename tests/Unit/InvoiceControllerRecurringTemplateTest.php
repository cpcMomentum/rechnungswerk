<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use OCA\Rechnungswerk\Controller\InvoiceController;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItemMapper;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Service\AttachmentService;
use OCA\Rechnungswerk\Service\ArchiveService;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\CountryService;
use OCA\Rechnungswerk\Service\DirectDebitService;
use OCA\Rechnungswerk\Service\DocumentStore;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\MailService;
use OCA\Rechnungswerk\Service\NumberFormatMessage;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\SettingsService;
use OCA\Rechnungswerk\Service\ZugferdService;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\DataResponse;
use OCP\AppFramework\Http\Response;
use OCP\IDBConnection;
use OCP\IRequest;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class InvoiceControllerRecurringTemplateTest extends TestCase {

	use TranslatorStub;
	use CompanyClockStub;

	private InvoiceService $service;
	private InvoiceMapper&MockObject $invoiceMapper;

	protected function setUp(): void {
		parent::setUp();
		$this->invoiceMapper = $this->createMock(InvoiceMapper::class);
		$template = new Invoice();
		$template->setId(7);
		$template->setOwnerUserId('alice');
		$template->setInvoiceType(Invoice::TYPE_RECURRING_TEMPLATE);
		$template->setStatus(Invoice::STATUS_DRAFT);
		$template->setRecipientName('Kunde AG');
		$template->setCreatedAt(new DateTime('2026-12-01'));
		$template->setUpdatedAt(new DateTime('2026-12-01'));
		$this->invoiceMapper->method('findOne')->willReturn($template);
		$this->invoiceMapper->method('findOneForUpdate')->willReturn($template);

		$settingsService = $this->createMock(SettingsService::class);
		$settingsService->method('getCompany')->willReturn(new Settings());
		$this->service = new InvoiceService(
			$this->invoiceMapper,
			$this->createMock(InvoiceItemMapper::class),
			$settingsService,
			$this->createMock(ZugferdService::class),
			$this->createMock(ArchiveService::class),
			$this->createMock(DocumentStore::class),
			$this->createMock(MailService::class),
			$this->createMock(CountryService::class),
			$this->createMock(IDBConnection::class),
			$this->createMock(LoggerInterface::class),
			new NumberFormatMessage($this->l10nStub()),
			$this->l10nStub(),
			$this->createMock(AuditService::class),
			$this->companyClock('2026-12-21T10:00:00Z'),
			$this->createMock(AttachmentService::class),
			$this->createMock(DirectDebitService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\TextSnippetService::class),
			$this->createMock(\OCA\Rechnungswerk\Service\EntitlementService::class),
		);
	}

	public static function invoiceActions(): array {
		return [
			'show' => ['show', [7], 'invoices:read'],
			'update' => ['update', [7, ['recipientName' => 'Neu']], null],
			'delete' => ['destroy', [7], 'invoices:delete'],
			'commit' => ['commit', [7], 'invoices:commit'],
			'cancel' => ['cancel', [7], 'invoices:cancel'],
			'duplicate' => ['duplicate', [7], null],
			'download' => ['download', [7], 'invoices:pdf'],
			'preview' => ['preview', [7], null],
			'send' => ['send', [7, 'kunde@example.test', 'Betreff', 'Text'], 'invoices:send'],
			'datev' => ['sendToDatev', [7], 'invoices:send'],
			'pay' => ['markPaid', [7], 'invoices:pay'],
			'unpay' => ['markUnpaid', [7], null],
		];
	}

	public static function machineInvoiceActions(): array {
		return array_filter(
			self::invoiceActions(),
			static fn (array $case): bool => $case[2] !== null,
		);
	}

	#[DataProvider('invoiceActions')]
	public function testSessionInvoiceActionsReturnInvoiceNotFoundForTemplate(string $action, array $arguments, ?string $scope): void {
		$response = $this->controller(false, $scope === null ? [] : [$scope])->{$action}(...$arguments);

		$this->assertInvoiceNotFound($response, $action);
	}

	#[DataProvider('machineInvoiceActions')]
	public function testMachineInvoiceActionsReturnInvoiceNotFoundForTemplate(string $action, array $arguments, string $scope): void {
		$response = $this->controller(true, [$scope])->{$action}(...$arguments);

		$this->assertInvoiceNotFound($response, $action);
	}

	private function assertInvoiceNotFound(Response $response, string $action): void {
		$this->assertInstanceOf(DataResponse::class, $response, $action);
		$this->assertSame(Http::STATUS_NOT_FOUND, $response->getStatus(), $action);
		$this->assertSame(ErrorCode::INVOICE_NOT_FOUND, $response->getData()['code'] ?? null, $action);
	}

	private function controller(bool $machine, array $scopes): InvoiceController {
		$context = $this->createMock(AuthContext::class);
		$context->method('getUserId')->willReturn('alice');
		$context->method('isMachine')->willReturn($machine);
		$context->method('getApiKeyId')->willReturn($machine ? 3 : null);
		$context->method('rejection')->willReturn(null);
		$context->method('hasScope')->willReturnCallback(
			static fn (string $scope): bool => in_array($scope, $scopes, true),
		);

		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('hasAccess')->willReturn(true);
		$permissions->method('canEdit')->willReturn(true);

		return new InvoiceController(
			$this->createMock(IRequest::class),
			$context,
			$this->service,
			$permissions,
			$this->createMock(LoggerInterface::class),
		);
	}
}
