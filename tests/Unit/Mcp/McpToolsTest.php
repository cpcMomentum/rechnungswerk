<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Mcp;

use OCA\Rechnungswerk\Db\Customer;
use OCA\Rechnungswerk\Db\Product;
use OCA\Rechnungswerk\Exception\AttachmentReadException;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Mcp\Core\AuthenticatedCaller;
use OCA\Rechnungswerk\Mcp\Core\McpAudit;
use OCA\Rechnungswerk\Mcp\Core\McpRateLimiter;
use OCA\Rechnungswerk\Mcp\Core\SchemaValidator;
use OCA\Rechnungswerk\Mcp\Core\Tool;
use OCA\Rechnungswerk\Mcp\Core\ToolResult;
use OCA\Rechnungswerk\Mcp\CustomerWriter;
use OCA\Rechnungswerk\Mcp\InvoiceAccess;
use OCA\Rechnungswerk\Mcp\InvoicePresenter;
use OCA\Rechnungswerk\Mcp\InvoiceWriter;
use OCA\Rechnungswerk\Mcp\Tools\AttachInvoiceAttachmentFromFiles;
use OCA\Rechnungswerk\Mcp\Tools\CancelInvoice;
use OCA\Rechnungswerk\Mcp\Tools\CommitInvoice;
use OCA\Rechnungswerk\Mcp\Tools\CreateCustomer;
use OCA\Rechnungswerk\Mcp\Tools\CreateInvoiceDraft;
use OCA\Rechnungswerk\Mcp\Tools\GetCustomer;
use OCA\Rechnungswerk\Mcp\Tools\GetInvoice;
use OCA\Rechnungswerk\Mcp\Tools\ListInvoiceAttachments;
use OCA\Rechnungswerk\Mcp\Tools\ListCustomers;
use OCA\Rechnungswerk\Mcp\Tools\ListInvoices;
use OCA\Rechnungswerk\Mcp\Tools\ListOpenItems;
use OCA\Rechnungswerk\Mcp\Tools\ListProducts;
use OCA\Rechnungswerk\Mcp\Tools\MarkInvoicePaid;
use OCA\Rechnungswerk\Mcp\Tools\RemoveInvoiceAttachment;
use OCA\Rechnungswerk\Mcp\Tools\SendInvoice;
use OCA\Rechnungswerk\Mcp\Tools\UpdateInvoiceDraft;
use OCA\Rechnungswerk\Mcp\Tools\UploadInvoiceAttachment;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCA\Rechnungswerk\Service\AttachmentService;
use OCA\Rechnungswerk\Service\AuthContext;
use OCA\Rechnungswerk\Service\CustomerService;
use OCA\Rechnungswerk\Service\InvoiceService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\ProductService;
use OCP\Files\IRootFolder;
use OCP\IRequest;
use OCP\ITempManager;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

class McpToolsTest extends TestCase {

	private InvoiceService&MockObject $invoices;
	private CustomerService&MockObject $customers;
	private ProductService&MockObject $products;
	private AttachmentService&MockObject $attachments;
	private McpAudit&MockObject $audit;
	private McpRateLimiter&MockObject $limiter;
	private LoggerInterface&MockObject $logger;
	private AuthContext $authContext;
	private bool $hasAccess = true;
	private bool $canEdit = true;
	private InvoiceAccess $access;
	private InvoicePresenter $presenter;

	protected function setUp(): void {
		$this->invoices = $this->createMock(InvoiceService::class);
		$this->customers = $this->createMock(CustomerService::class);
		$this->products = $this->createMock(ProductService::class);
		$this->attachments = $this->createMock(AttachmentService::class);
		$this->audit = $this->createMock(McpAudit::class);
		$this->limiter = $this->createMock(McpRateLimiter::class);
		$this->limiter->method('allowWrite')->willReturn(true);
		$this->logger = $this->createMock(LoggerInterface::class);

		$permissions = $this->createStub(PermissionService::class);
		$permissions->method('hasAccess')->willReturnCallback(fn (): bool => $this->hasAccess);
		$permissions->method('canEdit')->willReturnCallback(fn (): bool => $this->hasAccess && $this->canEdit);

		// Das MCP-Token darf nie als API-Schlüssel ausgewertet werden.
		$request = $this->createStub(IRequest::class);
		$request->method('getHeader')->willReturn('Bearer rwmcp_secret');
		$apiKeys = $this->createMock(ApiKeyService::class);
		$apiKeys->expects($this->never())->method('authenticate');
		$this->authContext = new AuthContext($request, $apiKeys, null);

		$this->access = new InvoiceAccess($this->invoices, $this->customers, $this->products, $permissions, $this->authContext, $this->attachments, $this->createStub(IRootFolder::class), $this->createStub(ITempManager::class));
		$this->presenter = new InvoicePresenter();
	}

	// --- Lesen -------------------------------------------------------------

	public function testReadToolsShowNothingWithoutRole(): void {
		$this->hasAccess = false;
		$this->invoices->expects($this->never())->method('list');
		$this->invoices->expects($this->never())->method('get');
		$this->customers->expects($this->never())->method('list');

		$this->assertSame(0, $this->call(new ListInvoices($this->access, $this->presenter), [])->structured()['total']);
		$this->assertSame(0, $this->call(new ListOpenItems($this->access, $this->presenter), [])->structured()['count']);
		$this->assertSame([], $this->call(new ListCustomers($this->access, $this->presenter), [])->structured()['customers']);
		$this->assertSame(ToolResult::NOT_FOUND, $this->call(new GetInvoice($this->access, $this->presenter), ['invoice_id' => 5])->text());
	}

	public function testAnAdvanceShowsItsOrderAndWhatWasReceived(): void {
		$this->invoices->method('list')->willReturn([
			$this->row(['id' => 1, 'billingKind' => 'partial', 'orderTitle' => 'Dachausbau', 'receivedCents' => 238000]),
			$this->row(['id' => 2]),
		]);

		$rows = $this->call(new ListInvoices($this->access, $this->presenter), [])->structured()['invoices'];

		$this->assertSame(['partial', 'Dachausbau', '2380.00'], [$rows[0]['billing_kind'], $rows[0]['order_title'], $rows[0]['received_gross']]);
		$this->assertSame([null, null, null], [$rows[1]['billing_kind'], $rows[1]['order_title'], $rows[1]['received_gross']]);
	}

	public function testListInvoicesFiltersAndShowsDecimalAmounts(): void {
		$this->invoices->expects($this->once())->method('list')->with(['status' => 'committed'])->willReturn([
			$this->row(['id' => 1, 'customerId' => 7, 'totalCents' => 11900, 'subtotalCents' => 10000, 'paymentStatus' => 'overdue']),
			$this->row(['id' => 2, 'customerId' => 8, 'number' => 'RE-2026-0002']),
		]);

		$result = $this->call(new ListInvoices($this->access, $this->presenter), ['status' => 'committed', 'customer_id' => 7])->structured();

		$this->assertSame(1, $result['total']);
		$this->assertSame(1, $result['invoices'][0]['id']);
		$this->assertSame('119.00', $result['invoices'][0]['total_gross']);
		$this->assertSame('100.00', $result['invoices'][0]['total_net']);
		$this->assertSame('overdue', $result['invoices'][0]['payment_status']);
		$this->assertNull($result['next_cursor']);
	}

	public function testListInvoicesDoesNotExposeRecurringTemplates(): void {
		$this->invoices->method('list')->willReturn([
			$this->row(['id' => 1]),
			$this->row(['id' => 2, 'invoiceType' => 'recurring_template']),
			$this->row(['id' => 3, 'invoiceType' => 'cancellation']),
		]);

		$result = $this->call(new ListInvoices($this->access, $this->presenter), [])->structured();

		$this->assertSame([1, 3], array_column($result['invoices'], 'id'));
		$this->assertSame(2, $result['total']);
	}

	public function testSummaryAndDetailExposeTheRoundingAdjustment(): void {
		$row = $this->row(['roundingAdjustmentCents' => 1, 'subtotalCents' => 10000, 'totalCents' => 11901]);
		$this->invoices->method('list')->willReturn([$row]);
		$this->invoices->method('get')->with(1)->willReturn($row);

		$list = $this->call(new ListInvoices($this->access, $this->presenter), [])->structured();
		$detail = $this->call(new GetInvoice($this->access, $this->presenter), ['invoice_id' => 1])->structured()['invoice'];

		$this->assertSame('0.01', $list['invoices'][0]['rounding_adjustment']);
		$this->assertSame('0.01', $detail['rounding_adjustment']);
		$this->assertSame('119.01', $detail['total_gross']);
	}

	public function testListInvoicesReportsAFilterErrorFromTheService(): void {
		$this->invoices->method('list')->willThrowException(new ValidationException('"2026-02-30" ist kein gültiges Datum.'));

		$result = $this->call(new ListInvoices($this->access, $this->presenter), ['from' => '2026-02-30']);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('2026-02-30', $result->text());
		$this->assertStringEndsWith('(error code: VALIDATION_FAILED)', $result->text());
	}

	public function testGetInvoiceTreatsQuotesAndMissingAlike(): void {
		$this->invoices->method('get')->willThrowException(new NotFoundException('Rechnung nicht gefunden.'));

		$this->assertSame(ToolResult::NOT_FOUND, $this->call(new GetInvoice($this->access, $this->presenter), ['invoice_id' => 9])->text());
	}

	public function testGetInvoiceShowsItemsInMachineNumbers(): void {
		$this->invoices->method('get')->with(5)->willReturn($this->row([
			'id' => 5,
			'items' => [['name' => 'Beratung', 'description' => null, 'quantity' => '2.5', 'unitLabel' => 'Std.', 'unitCode' => 'HUR', 'unitPriceE4' => 1234500, 'taxRateBp' => 1900, 'lineTotalCents' => 30863, 'productId' => null]],
			'taxBreakdown' => [['rateBp' => 1900, 'netCents' => 30863, 'taxCents' => 5864]],
		]));

		$invoice = $this->call(new GetInvoice($this->access, $this->presenter), ['invoice_id' => 5])->structured()['invoice'];

		$this->assertSame('Beratung', $invoice['items'][0]['name']);
		$this->assertSame('2.5', $invoice['items'][0]['quantity']);
		$this->assertSame('123.45', $invoice['items'][0]['unit_price_net']);
		$this->assertSame('19', $invoice['items'][0]['tax_rate']);
		$this->assertSame('308.63', $invoice['items'][0]['line_total_net']);
		$this->assertSame('kunde@example.com', $invoice['recipient']['email']);
	}

	public function testDeductionsOfAFinalInvoiceAreNoEditableItems(): void {
		$line = ['name' => 'Dachausbau', 'quantity' => '1', 'unitPriceE4' => 100000000, 'taxRateBp' => 1900, 'lineTotalCents' => 1000000];
		$deduction = ['name' => 'Abzüglich Abschlagsrechnung RE-41', 'quantity' => '-1', 'unitPriceE4' => 30000000, 'lineTotalCents' => -300000, 'advanceInvoiceId' => 4] + $line;
		$row = $this->row(['id' => 5, 'billingKind' => 'final', 'items' => [$line, $deduction]]);
		$this->invoices->method('get')->willReturnOnConsecutiveCalls($row, ['invoiceType' => 'cancellation', 'billingKind' => null] + $row);
		$tool = new GetInvoice($this->access, $this->presenter);

		$final = $this->call($tool, ['invoice_id' => 5])->structured()['invoice'];
		$this->assertSame(['Dachausbau'], array_column($final['items'], 'name'));
		$this->assertSame([['name' => 'Abzüglich Abschlagsrechnung RE-41', 'tax_rate' => '19', 'line_total_net' => '-3000.00']], $final['deductions']);

		$storno = $this->call($tool, ['invoice_id' => 5])->structured()['invoice'];
		$this->assertCount(2, $storno['items']);
		$this->assertSame([], $storno['deductions']);
	}

	public function testOpenItemsListsOnlyUnpaidAndOverdueWithTheirSum(): void {
		$this->invoices->method('list')->with(['status' => 'committed'])->willReturn([
			$this->row(['id' => 1, 'paymentStatus' => 'overdue', 'totalCents' => 11900, 'dueDate' => '2026-11-01']),
			$this->row(['id' => 2, 'paymentStatus' => 'paid', 'totalCents' => 5000]),
			$this->row(['id' => 3, 'paymentStatus' => 'unpaid', 'totalCents' => 2380, 'dueDate' => '2026-12-20']),
			$this->row(['id' => 4, 'invoiceType' => 'cancellation', 'paymentStatus' => null, 'totalCents' => -11900]),
		]);

		$result = $this->call(new ListOpenItems($this->access, $this->presenter), [])->structured();

		$this->assertSame([1, 3], array_column($result['invoices'], 'id'));
		$this->assertSame(2, $result['count']);
		$this->assertSame('142.80', $result['open_total_gross']);
		$this->assertSame(1, $result['overdue_count']);
	}

	public function testListOpenItemsDoesNotExposeRecurringTemplates(): void {
		$this->invoices->method('list')->willReturn([
			$this->row(['id' => 1, 'paymentStatus' => 'unpaid', 'totalCents' => 11900]),
			$this->row(['id' => 2, 'invoiceType' => 'recurring_template', 'paymentStatus' => 'unpaid', 'totalCents' => 5000]),
		]);

		$result = $this->call(new ListOpenItems($this->access, $this->presenter), [])->structured();

		$this->assertSame([1], array_column($result['invoices'], 'id'));
		$this->assertSame(1, $result['count']);
		$this->assertSame('119.00', $result['open_total_gross']);
	}

	public function testCustomerOutputLeavesBankDataOut(): void {
		$this->customers->method('get')->with(7)->willReturn($this->customer());

		$customer = $this->call(new GetCustomer($this->access, $this->presenter), ['customer_id' => 7])->structured()['customer'];

		$this->assertSame('K-1001', $customer['customer_number']);
		$this->assertSame('L-4711', $customer['supplier_number']);
		$this->assertSame(14, $customer['default_payment_term_days']);
		$encoded = json_encode($customer);
		$this->assertStringNotContainsString('DE89', (string)$encoded);
		$this->assertStringNotContainsString('iban', (string)$encoded);
		$this->assertStringNotContainsString('bic', (string)$encoded);
	}

	public function testListCustomersSearchesNameAndNumber(): void {
		$other = $this->customer();
		$other->setId(8);
		$other->setName('Beta AG');
		$other->setCustomerNumber('K-2000');
		$this->customers->method('list')->willReturn([$this->customer(), $other]);

		$result = $this->call(new ListCustomers($this->access, $this->presenter), ['query' => 'k-20'])->structured();

		$this->assertSame([8], array_column($result['customers'], 'id'));
	}

	public function testListProductsShowsTheDecimalPrice(): void {
		$this->products->method('list')->willReturn([$this->product()]);

		$product = $this->call(new ListProducts($this->access, $this->presenter), [])->structured()['products'][0];

		$this->assertSame('95.50', $product['unit_price_net']);
		$this->assertSame('19', $product['tax_rate']);
	}

	// --- Schreiben ---------------------------------------------------------

	public function testCreateCustomerMapsArgumentsAndActsAsTheCaller(): void {
		$this->customers->expects($this->once())->method('create')->with('vera', $this->callback(function (array $data): bool {
			$this->assertSame([
				'name' => 'Alpha GmbH',
				'customerNumber' => 'K-1001',
				'addressAddition' => 'z. Hd. Anna',
				'address' => 'Hauptstr. 1',
				'postalCode' => '10115',
				'city' => 'Berlin',
				'country' => 'DE',
				'email' => 'rechnung@alpha.example',
				'contactPerson' => 'Anna',
				'phone' => '123',
				'vatId' => 'DE123456789',
				'supplierNumber' => 'L-4711',
				'defaultPaymentTermDays' => 14,
			], $data);
			$this->assertSame('vera', $this->authContext->getUserId());

			return true;
		}))->willReturnCallback(function (): Customer {
			$customer = $this->customer();
			$customer->setId(9);

			return $customer;
		});
		$this->audit->expects($this->once())->method('record')->with($this->anything(), 'create_customer', 'customer 9');

		$result = $this->call($this->tool(CreateCustomer::class), [
			'name' => 'Alpha GmbH',
			'customer_number' => 'K-1001',
			'address_addition' => 'z. Hd. Anna',
			'address' => 'Hauptstr. 1',
			'postal_code' => '10115',
			'city' => 'Berlin',
			'country' => 'de',
			'email' => 'rechnung@alpha.example',
			'contact_person' => 'Anna',
			'phone' => '123',
			'vat_id' => 'DE123456789',
			'supplier_number' => 'L-4711',
			'default_payment_term_days' => 14,
		]);

		$this->assertFalse($result->isError(), $result->text());
		$this->assertSame(9, $result->structured()['customer']['id']);
		$this->assertSame([], $result->structured()['warnings']);
		$this->assertStringNotContainsString('iban', (string)json_encode($result->structured()));
	}

	public function testCreateCustomerWarnsAboutMissingEmailAndAddress(): void {
		$this->customers->method('create')->willReturnCallback(function (): Customer {
			$customer = new Customer();
			$customer->setId(9);
			$customer->setCustomerNumber('K-1001');
			$customer->setName('Alpha GmbH');

			return $customer;
		});

		$result = $this->call($this->tool(CreateCustomer::class), ['name' => 'Alpha GmbH', 'customer_number' => 'K-1001']);

		$this->assertFalse($result->isError(), $result->text());
		$this->assertSame(['NO_EMAIL', 'ADDRESS_INCOMPLETE'], $result->structured()['warnings']);
	}

	public function testCreateCustomerPassesDuplicateNumberWithCode(): void {
		$this->customers->method('create')->willThrowException(
			(new ValidationException('Die Kundennummer K-1001 ist bereits vergeben (Kunde 7).'))->withErrorCode(ErrorCode::CUSTOMER_NUMBER_EXISTS)
		);
		$this->audit->expects($this->never())->method('record');

		$result = $this->call($this->tool(CreateCustomer::class), ['name' => 'Alpha GmbH', 'customer_number' => 'K-1001']);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('Kunde 7', $result->text());
		$this->assertStringEndsWith('(error code: CUSTOMER_NUMBER_EXISTS)', $result->text());
	}

	public function testCreateCustomerSchemaRejectsBankFieldsAndOverlongValues(): void {
		$schema = $this->tool(CreateCustomer::class)->inputSchema();
		$validator = new SchemaValidator();

		$this->assertNotSame([], $validator->validate($schema, ['name' => 'X', 'customer_number' => '1', 'iban' => 'DE89370400440532013000']));
		$this->assertNotSame([], $validator->validate($schema, ['name' => 'X', 'customer_number' => '1', 'postal_code' => str_repeat('1', 17)]));
		$this->assertNotSame([], $validator->validate($schema, ['customer_number' => '1']));
		$this->assertSame([], $validator->validate($schema, ['name' => 'X', 'customer_number' => '1']));
	}

	public function testCreateDraftCopiesTheCustomerAndConvertsNumbers(): void {
		$this->customers->method('get')->with(7)->willReturn($this->customer());
		$this->invoices->expects($this->once())->method('create')->with('vera', $this->callback(function (array $data): bool {
			$this->assertSame(7, $data['customerId']);
			$this->assertSame('Alpha GmbH', $data['recipientName']);
			$this->assertSame('Hauptstr. 1', $data['recipientAddress']);
			$this->assertSame('L-4711', $data['supplierNumber']);
			$this->assertSame('K-1001', $data['recipientCustomerNumber']);
			$this->assertSame('rechnung@alpha.example', $data['recipientEmail']);
			$this->assertSame(14, $data['paymentTermDays']);
			$this->assertSame('B-77', $data['orderNumber']);
			$this->assertSame([[
				'name' => 'Beratung',
				'quantity' => '2,5',
				'unitPriceInput' => '120,5',
				'taxRateBp' => 1900,
			]], $data['items']);

			return true;
		}))->willReturnCallback(function (): array {
			// Der Service schreibt sein Protokoll mit dem Nutzer aus AuthContext.
			$this->assertSame('vera', $this->authContext->getUserId());
			$this->assertNull($this->authContext->getApiKeyId());

			return $this->row(['id' => 31, 'status' => 'draft', 'number' => null]);
		});
		$this->audit->expects($this->once())->method('record')->with($this->anything(), 'create_invoice_draft', 'invoice 31');

		$result = $this->call($this->createTool(), [
			'customer_id' => 7,
			'order_number' => 'B-77',
			'items' => [['name' => 'Beratung', 'quantity' => '2.5', 'unit_price_net' => '120.5', 'tax_rate' => '19']],
		]);

		$this->assertFalse($result->isError(), $result->text());
		$this->assertSame(31, $result->structured()['invoice']['id']);
	}

	public function testCreateDraftFillsAnItemFromTheProduct(): void {
		$this->products->method('get')->with(3)->willReturn($this->product());
		$this->invoices->expects($this->once())->method('create')->with('vera', $this->callback(function (array $data): bool {
			$this->assertSame([[
				'productId' => 3,
				'name' => 'Wartung',
				'description' => 'Monatliche Wartung',
				'unitCode' => 'MON',
				'unitLabel' => 'Monat',
				'unitPriceInput' => '95,50',
				'taxRateBp' => 1900,
				'quantity' => '3',
			]], $data['items']);
			$this->assertSame('Neukunde', $data['recipientName']);
			$this->assertArrayNotHasKey('customerId', $data);

			return true;
		}))->willReturn($this->row(['id' => 32, 'status' => 'draft']));

		$result = $this->call($this->createTool(), [
			'recipient_name' => 'Neukunde',
			'items' => [['product_id' => 3, 'quantity' => '3']],
		]);

		$this->assertFalse($result->isError(), $result->text());
	}

	public function testCreateDraftWithUnknownCustomerOrProductCreatesNothing(): void {
		$this->customers->method('get')->willThrowException(new NotFoundException('x'));
		$this->products->method('get')->willThrowException(new NotFoundException('x'));
		$this->invoices->expects($this->never())->method('create');

		$customer = $this->call($this->createTool(), ['customer_id' => 99, 'items' => [$this->item()]]);
		$product = $this->call($this->createTool(), ['recipient_name' => 'X', 'items' => [['product_id' => 99]]]);

		$this->assertStringContainsString('customer_id', $customer->text());
		$this->assertStringContainsString('product_id', $product->text());
	}

	public function testCreateDraftNeedsARecipient(): void {
		$this->invoices->expects($this->never())->method('create');

		$result = $this->call($this->createTool(), ['items' => [$this->item()]]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('customer_id or recipient_name', $result->text());
	}

	public function testNumbersMustUseADot(): void {
		$this->invoices->expects($this->never())->method('create');

		$price = $this->call($this->createTool(), ['recipient_name' => 'X', 'items' => [['name' => 'A', 'unit_price_net' => '1,5', 'tax_rate' => '19']]]);
		$quantity = $this->call($this->createTool(), ['recipient_name' => 'X', 'items' => [['name' => 'A', 'quantity' => '1.000,5', 'unit_price_net' => '1', 'tax_rate' => '19']]]);
		$tax = $this->call($this->createTool(), ['recipient_name' => 'X', 'items' => [['name' => 'A', 'unit_price_net' => '1', 'tax_rate' => '19%']]]);

		$this->assertStringContainsString('items[0].unit_price_net', $price->text());
		$this->assertStringContainsString('items[0].quantity', $quantity->text());
		$this->assertStringContainsString('items[0].tax_rate', $tax->text());
	}

	public function testAnItemWithoutProductNeedsNamePriceAndTaxRate(): void {
		$this->invoices->expects($this->never())->method('create');

		$result = $this->call($this->createTool(), ['recipient_name' => 'X', 'items' => [['quantity' => '1']]]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('items[0]', $result->text());
		$this->assertStringContainsString('name', $result->text());
		$this->assertStringContainsString('unit_price_net', $result->text());
		$this->assertStringContainsString('tax_rate', $result->text());
	}

	public function testServiceValidationIsPassedOnToTheModel(): void {
		$this->invoices->method('create')->willThrowException(new ValidationException('Der Preis „1.23456“ hat zu viele Nachkommastellen.'));

		$result = $this->call($this->createTool(), ['recipient_name' => 'X', 'items' => [$this->item()]]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('zu viele Nachkommastellen', $result->text());
	}

	public function testEveryWriteNeedsTheEditRight(): void {
		$this->canEdit = false;
		foreach (['create', 'updateInvoice', 'commit', 'cancel', 'sendToCustomer', 'markPaid'] as $method) {
			$this->invoices->expects($this->never())->method($method);
		}
		$this->customers->expects($this->never())->method('create');
		$this->attachments->expects($this->never())->method('add');
		$this->attachments->expects($this->never())->method('remove');
		$this->audit->expects($this->never())->method('record');

		foreach ($this->writeCalls() as [$tool, $arguments]) {
			$result = $this->call($tool, $arguments);
			$this->assertTrue($result->isError(), $tool->name());
		}
	}

	public function testEveryWriteStopsAtTheRateLimit(): void {
		$limiter = $this->createStub(McpRateLimiter::class);
		$limiter->method('allowWrite')->willReturn(false);
		$this->limiter = $limiter;
		foreach (['create', 'updateInvoice', 'commit', 'cancel', 'sendToCustomer', 'markPaid'] as $method) {
			$this->invoices->expects($this->never())->method($method);
		}
		$this->customers->expects($this->never())->method('create');
		$this->attachments->expects($this->never())->method('add');
		$this->attachments->expects($this->never())->method('remove');

		foreach ($this->writeCalls() as [$tool, $arguments]) {
			$this->assertStringContainsString('Limit', $this->call($tool, $arguments)->text(), $tool->name());
		}
	}

	public function testUpdateDraftPassesOnlyTheGivenFields(): void {
		$this->invoices->expects($this->once())->method('updateInvoice')->with(5, ['orderNumber' => 'B-1', 'paymentTermDays' => 30])
			->willReturn($this->row(['id' => 5, 'status' => 'draft']));
		$this->audit->expects($this->once())->method('record')->with($this->anything(), 'update_invoice_draft', 'invoice 5');

		$result = $this->call($this->tool(UpdateInvoiceDraft::class), ['invoice_id' => 5, 'order_number' => 'B-1', 'payment_term_days' => 30]);

		$this->assertFalse($result->isError(), $result->text());
	}

	public function testUpdateOfACommittedInvoiceReportsWhy(): void {
		$this->invoices->method('updateInvoice')->willThrowException(new IllegalStateException('Festgeschriebene oder stornierte Rechnungen können nicht mehr geändert werden.'));

		$result = $this->call($this->tool(UpdateInvoiceDraft::class), ['invoice_id' => 5, 'order_number' => 'B-1']);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('nicht mehr geändert', $result->text());
	}

	public function testServiceErrorsCarryTheirErrorCode(): void {
		$this->invoices->method('updateInvoice')->willThrowException(
			(new IllegalStateException('Festgeschriebene oder stornierte Rechnungen können nicht mehr geändert werden.'))->withErrorCode(ErrorCode::INVOICE_ALREADY_COMMITTED)
		);
		$this->audit->expects($this->never())->method('record');

		$result = $this->call($this->tool(UpdateInvoiceDraft::class), ['invoice_id' => 5, 'order_number' => 'B-1']);

		$this->assertTrue($result->isError());
		$this->assertSame('Festgeschriebene oder stornierte Rechnungen können nicht mehr geändert werden. (error code: INVOICE_ALREADY_COMMITTED)', $result->text());
	}

	public function testServiceErrorsWithoutACodeGetTheDefaultOfTheirKind(): void {
		$this->invoices->method('commit')->willThrowException(new IllegalStateException('Nur Entwürfe können festgeschrieben werden.'));
		$this->invoices->method('create')->willThrowException(new ValidationException('Der Preis hat zu viele Nachkommastellen.'));

		$commit = $this->call($this->tool(CommitInvoice::class), ['invoice_id' => 5]);
		$create = $this->call($this->createTool(), ['recipient_name' => 'X', 'items' => [$this->item()]]);

		$this->assertStringEndsWith('(error code: ' . ErrorCode::INVOICE_STATE_INVALID . ')', $commit->text());
		$this->assertStringEndsWith('(error code: ' . ErrorCode::VALIDATION_FAILED . ')', $create->text());
	}

	public function testNotFoundStaysTheSameWithoutACode(): void {
		$this->invoices->method('commit')->willThrowException((new NotFoundException('Rechnung nicht gefunden.'))->withErrorCode(ErrorCode::INVOICE_NOT_FOUND));

		$this->assertSame(ToolResult::NOT_FOUND, $this->call($this->tool(CommitInvoice::class), ['invoice_id' => 5])->text());
	}

	public function testRemoveAttachmentAsksTheServiceForAnInvoiceOnly(): void {
		$this->attachments->expects($this->once())->method('remove')->with(AttachmentService::KIND_INVOICE, 5, 'a.pdf');
		$this->audit->expects($this->once())->method('record')->with($this->anything(), 'remove_invoice_attachment', 'invoice 5');

		$this->assertFalse($this->call($this->tool(RemoveInvoiceAttachment::class), ['invoice_id' => 5, 'file_name' => 'a.pdf'])->isError());
	}

	public function testUpdateWithNothingToChangeIsRefused(): void {
		$this->invoices->expects($this->never())->method('updateInvoice');

		$this->assertTrue($this->call($this->tool(UpdateInvoiceDraft::class), ['invoice_id' => 5])->isError());
	}

	public function testCommitAndCancelActAsTheCallerAndAreAudited(): void {
		$this->invoices->expects($this->once())->method('commit')->with(5)->willReturn($this->row(['id' => 5]));
		$this->invoices->expects($this->once())->method('cancel')->with(5, 'vera')->willReturn($this->row(['id' => 6, 'invoiceType' => 'cancellation', 'relatedInvoiceId' => 5]));
		$this->audit->expects($this->exactly(2))->method('record');

		$commit = $this->call($this->tool(CommitInvoice::class), ['invoice_id' => 5]);
		$cancel = $this->call($this->tool(CancelInvoice::class), ['invoice_id' => 5]);

		$this->assertSame(5, $commit->structured()['invoice']['id']);
		$this->assertSame(6, $cancel->structured()['cancellation']['id']);
	}

	public function testCommitOfAMissingInvoiceIsNotFound(): void {
		$this->invoices->method('commit')->willThrowException(new NotFoundException('x'));
		$this->audit->expects($this->never())->method('record');

		$this->assertSame(ToolResult::NOT_FOUND, $this->call($this->tool(CommitInvoice::class), ['invoice_id' => 5])->text());
	}

	public function testSendNeedsExplicitConfirmation(): void {
		$this->invoices->expects($this->never())->method('sendToCustomer');

		$result = $this->call($this->tool(SendInvoice::class), ['invoice_id' => 5, 'confirm_send' => false, 'subject' => 'Ihre Rechnung', 'body' => 'Hallo']);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('confirm_send', $result->text());
	}

	public function testSendAlwaysGoesToTheInvoiceAddress(): void {
		$this->assertArrayNotHasKey('to', $this->tool(SendInvoice::class)->inputSchema()['properties']);

		$this->invoices->method('get')->with(5)->willReturn($this->row(['id' => 5]));
		$this->invoices->expects($this->once())->method('sendToCustomer')->with(5, 'kunde@example.com', 'Ihre Rechnung RE-2026-0001', 'Hallo')
			->willReturn(['Leistungsnachweis.pdf', 'Stundenzettel.pdf']);
		$this->audit->expects($this->once())->method('record')->with($this->anything(), 'send_invoice', 'invoice 5');

		$result = $this->call($this->tool(SendInvoice::class), ['invoice_id' => 5, 'confirm_send' => true, 'subject' => 'Ihre Rechnung RE-2026-0001', 'body' => 'Hallo']);

		$this->assertFalse($result->isError(), $result->text());
		$this->assertSame('kunde@example.com', $result->structured()['sent_to']);
		$this->assertSame(2, $result->structured()['attachment_count']);
		$this->assertSame(['Leistungsnachweis.pdf', 'Stundenzettel.pdf'], $result->structured()['attachments']);
	}

	public function testSendWithoutAttachmentsReportsAnEmptyList(): void {
		$this->invoices->method('get')->willReturn($this->row(['id' => 5]));
		$this->invoices->method('sendToCustomer')->willReturn([]);

		$result = $this->call($this->tool(SendInvoice::class), ['invoice_id' => 5, 'confirm_send' => true, 'subject' => 'S', 'body' => 'B'])->structured();

		$this->assertSame(0, $result['attachment_count']);
		$this->assertSame([], $result['attachments']);
	}

	public function testSendWithoutAnyAddressIsRefused(): void {
		$this->invoices->method('get')->willReturn($this->row(['id' => 5, 'recipientEmail' => null]));
		$this->invoices->expects($this->never())->method('sendToCustomer');

		$result = $this->call($this->tool(SendInvoice::class), ['invoice_id' => 5, 'confirm_send' => true, 'subject' => 'S', 'body' => 'B']);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('RechnungsWerk', $result->text());
	}

	public function testSendFailureIsLoggedAndReported(): void {
		$this->invoices->method('get')->willReturn($this->row(['id' => 5]));
		$this->invoices->method('sendToCustomer')->willThrowException(new \RuntimeException('smtp down'));
		$this->logger->expects($this->once())->method('error');
		$this->audit->expects($this->never())->method('record');

		$result = $this->call($this->tool(SendInvoice::class), ['invoice_id' => 5, 'confirm_send' => true, 'subject' => 'S', 'body' => 'B']);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('Nothing was sent', $result->text());
	}

	public function testSendWithAnUnreadableAttachmentIsRefusedWithoutLogging(): void {
		$this->invoices->method('get')->willReturn($this->row(['id' => 5]));
		$this->invoices->method('sendToCustomer')->willThrowException(
			new AttachmentReadException('Ein Anhang konnte nicht gelesen werden. Es wurde nichts versendet.')
		);
		$this->logger->expects($this->never())->method('error');
		$this->audit->expects($this->never())->method('record');

		$result = $this->call($this->tool(SendInvoice::class), ['invoice_id' => 5, 'confirm_send' => true, 'subject' => 'S', 'body' => 'B']);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('attachment', $result->text());
		$this->assertStringContainsString('Nothing was sent', $result->text());
	}

	public function testSendOfAMissingInvoiceIsNotFound(): void {
		$this->invoices->method('get')->willThrowException(new NotFoundException('x'));
		$this->invoices->expects($this->never())->method('sendToCustomer');

		$this->assertSame(ToolResult::NOT_FOUND, $this->call($this->tool(SendInvoice::class), ['invoice_id' => 5, 'confirm_send' => true, 'subject' => 'S', 'body' => 'B'])->text());
	}

	public function testSendOfADraftReportsTheServiceReasonWithoutLogging(): void {
		$this->invoices->method('get')->willReturn($this->row(['id' => 5]));
		$this->invoices->method('sendToCustomer')->willThrowException(new IllegalStateException('Nur festgeschriebene Rechnungen können versendet werden.'));
		$this->logger->expects($this->never())->method('error');

		$result = $this->call($this->tool(SendInvoice::class), ['invoice_id' => 5, 'confirm_send' => true, 'subject' => 'S', 'body' => 'B']);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('festgeschriebene', $result->text());
	}

	public function testSendKeepsItsSignatureNextToTheAttachmentTools(): void {
		$schema = $this->tool(SendInvoice::class)->inputSchema();

		$this->assertSame(['invoice_id', 'confirm_send', 'subject', 'body'], array_keys($schema['properties']));
		$this->assertSame(['invoice_id', 'confirm_send', 'subject', 'body'], $schema['required']);
		$this->assertStringContainsString('attachments', $this->tool(SendInvoice::class)->description());
	}

	public function testSendSubjectRejectsLineBreaks(): void {
		$this->invoices->expects($this->never())->method('sendToCustomer');

		$result = $this->call($this->tool(SendInvoice::class), ['invoice_id' => 5, 'confirm_send' => true, 'subject' => "A\nBcc: x@example.com", 'body' => "Zeile 1\nZeile 2"]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('subject', $result->text());
	}

	public function testCommitAndCancelUseTheTighterFinalLimit(): void {
		$limiter = $this->createMock(McpRateLimiter::class);
		$limiter->expects($this->exactly(2))->method('allowWrite')->with($this->anything(), 'final', 20)->willReturn(false);
		$this->limiter = $limiter;
		$this->invoices->expects($this->never())->method('commit');
		$this->invoices->expects($this->never())->method('cancel');

		$this->assertTrue($this->call($this->tool(CommitInvoice::class), ['invoice_id' => 5])->isError());
		$this->assertTrue($this->call($this->tool(CancelInvoice::class), ['invoice_id' => 5])->isError());
	}

	public function testReadOnlyCallerCannotWriteEvenPastTheDispatcher(): void {
		foreach (['create', 'updateInvoice', 'commit', 'cancel', 'sendToCustomer', 'markPaid'] as $method) {
			$this->invoices->expects($this->never())->method($method);
		}
		$this->customers->expects($this->never())->method('create');
		$this->attachments->expects($this->never())->method('add');
		$this->attachments->expects($this->never())->method('remove');
		$this->audit->expects($this->never())->method('record');

		foreach ($this->writeCalls() as [$tool, $arguments]) {
			$result = $tool->call(new AuthenticatedCaller('vera', 'claude', AuthenticatedCaller::VIA_KEY, true), $arguments);
			$this->assertTrue($result->isError(), $tool->name());
		}
	}

	public function testMarkPaidOfAQuoteIsNotFound(): void {
		$this->invoices->method('get')->with(9)->willThrowException(new NotFoundException('quote'));
		$this->invoices->expects($this->never())->method('markPaid');

		$this->assertSame(ToolResult::NOT_FOUND, $this->call($this->tool(MarkInvoicePaid::class), ['invoice_id' => 9])->text());
	}

	public function testCreateDraftPassesTheRequestIdAsIdempotencyKey(): void {
		$this->invoices->expects($this->once())->method('create')->with('vera', $this->anything(), null, 'mcp:7f3c-retry')
			->willReturn($this->row(['id' => 9, 'status' => 'draft']));
		$this->audit->expects($this->once())->method('record')->with($this->anything(), 'create_invoice_draft', 'invoice 9');

		$result = $this->call($this->createTool(), ['recipient_name' => 'X', 'request_id' => '7f3c-retry', 'items' => [$this->item()]]);

		$this->assertFalse($result->isError(), $result->text());
		$this->assertFalse($result->structured()['already_created']);
	}

	public function testBlankRequestIdIsRefused(): void {
		$this->invoices->expects($this->never())->method('create');

		$result = $this->call($this->createTool(), ['recipient_name' => 'X', 'request_id' => '   ', 'items' => [$this->item()]]);

		$this->assertTrue($result->isError());
		$this->assertStringContainsString('request_id', $result->text());
	}

	public function testRequestIdIsTrimmed(): void {
		$this->invoices->expects($this->once())->method('create')->with('vera', $this->anything(), null, 'mcp:7f3c')
			->willReturn($this->row(['id' => 9, 'status' => 'draft']));

		$this->assertFalse($this->call($this->createTool(), ['recipient_name' => 'X', 'request_id' => ' 7f3c ', 'items' => [$this->item()]])->isError());
	}

	public function testCreateDraftWithoutRequestIdHasNoIdempotencyKey(): void {
		$this->invoices->expects($this->once())->method('create')->with('vera', $this->anything(), null, null)
			->willReturn($this->row(['id' => 9, 'status' => 'draft']));

		$this->assertFalse($this->call($this->createTool(), ['recipient_name' => 'X', 'items' => [$this->item()]])->isError());
	}

	public function testRepeatedCreateReturnsTheFirstDraftWithoutASecondAuditEntry(): void {
		$this->invoices->method('create')->willReturn($this->row(['id' => 9, 'status' => 'draft', 'warnings' => ['NO_VAT_ID', InvoiceService::WARNING_IDEMPOTENT_REPLAY]]));
		$this->audit->expects($this->never())->method('record');

		$result = $this->call($this->createTool(), ['recipient_name' => 'X', 'request_id' => '7f3c-retry', 'items' => [$this->item()]]);

		$this->assertFalse($result->isError(), $result->text());
		$this->assertSame(9, $result->structured()['invoice']['id']);
		$this->assertTrue($result->structured()['already_created']);
		$this->assertSame(['NO_VAT_ID'], $result->structured()['warnings']);
	}

	public function testGivenCustomerNumberOverridesTheCopiedOne(): void {
		$this->customers->method('get')->with(7)->willReturn($this->customer());
		$seen = [];
		$this->invoices->expects($this->exactly(2))->method('create')->willReturnCallback(function (string $userId, array $data) use (&$seen): array {
			$seen[] = $data['recipientCustomerNumber'];

			return $this->row(['id' => 9, 'status' => 'draft']);
		});

		$this->call($this->createTool(), ['customer_id' => 7, 'customer_number' => 'K-9', 'items' => [$this->item()]]);
		$this->call($this->createTool(), ['customer_id' => 7, 'customer_number' => '', 'items' => [$this->item()]]);

		$this->assertSame(['K-9', ''], $seen);
	}

	public function testRequestIdLengthLeavesRoomForThePrefix(): void {
		$schema = $this->createTool()->inputSchema();

		$this->assertSame(InvoiceService::IDEMPOTENCY_KEY_MAX - 4, $schema['properties']['request_id']['maxLength']);
		$this->assertSame(1, $schema['properties']['request_id']['minLength']);
	}

	public function testUpdateDraftSetsTheCustomerNumber(): void {
		$this->invoices->expects($this->once())->method('updateInvoice')->with(5, ['recipientCustomerNumber' => 'K-2002'])->willReturn($this->row(['id' => 5, 'status' => 'draft']));

		$this->assertFalse($this->call($this->tool(UpdateInvoiceDraft::class), ['invoice_id' => 5, 'customer_number' => 'K-2002'])->isError());
		$this->assertSame(64, $this->tool(UpdateInvoiceDraft::class)->inputSchema()['properties']['customer_number']['maxLength']);
	}

	public function testGetInvoiceShowsTheCustomerNumber(): void {
		$this->invoices->method('get')->with(5)->willReturn($this->row(['id' => 5, 'recipientCustomerNumber' => 'K-1001']));

		$this->assertSame('K-1001', $this->call(new GetInvoice($this->access, $this->presenter), ['invoice_id' => 5])->structured()['invoice']['recipient']['customer_number']);
	}

	public function testCreateDraftRejectsMalformedServiceDates(): void {
		$this->invoices->expects($this->never())->method('create');

		foreach (['performance_date' => '31.12.2026', 'performance_period_start' => 'tomorrow', 'performance_period_end' => '2026-02-31'] as $field => $value) {
			$result = $this->call($this->createTool(), ['recipient_name' => 'X', $field => $value, 'items' => [$this->item()]]);
			$this->assertTrue($result->isError(), $field);
			$this->assertStringContainsString($field, $result->text());
		}
	}

	public function testUpdateDraftMayClearAServiceDate(): void {
		$this->invoices->expects($this->once())->method('updateInvoice')->with(5, ['performanceDate' => ''])->willReturn($this->row(['id' => 5, 'status' => 'draft']));

		$this->assertFalse($this->call($this->tool(UpdateInvoiceDraft::class), ['invoice_id' => 5, 'performance_date' => ''])->isError());
	}

	public function testMarkPaidChecksTheDate(): void {
		$this->invoices->expects($this->once())->method('markPaid')->with(5, '2026-12-01')->willReturn($this->row(['id' => 5, 'paymentStatus' => 'paid']));

		$bad = $this->call($this->tool(MarkInvoicePaid::class), ['invoice_id' => 5, 'paid_on' => '2026-13-01']);
		$good = $this->call($this->tool(MarkInvoicePaid::class), ['invoice_id' => 5, 'paid_on' => '2026-12-01']);

		$this->assertTrue($bad->isError());
		$this->assertSame('paid', $good->structured()['invoice']['payment_status']);
	}

	public function testAnnotationsMarkReadsWritesAndIrreversibleSteps(): void {
		foreach ($this->allTools() as $tool) {
			$annotations = $tool->annotations();
			$write = !str_starts_with($tool->name(), 'list_') && !str_starts_with($tool->name(), 'get_');
			$this->assertSame(!$write, $annotations['readOnlyHint'], $tool->name());
			if (in_array($tool->name(), ['commit_invoice', 'cancel_invoice', 'send_invoice', 'remove_invoice_attachment'], true)) {
				$this->assertTrue($annotations['destructiveHint'], $tool->name());
			}
		}
	}

	public function testEverySchemaUsesOnlyWhatTheValidatorKnows(): void {
		$validator = new SchemaValidator();
		foreach ($this->allTools() as $tool) {
			$this->assertIsArray($validator->validate($tool->inputSchema(), []), $tool->name());
			$this->assertNotSame('', $tool->description());
		}
		$schema = $this->createTool()->inputSchema();
		$this->assertSame([], $validator->validate($schema, ['customer_id' => 1, 'items' => [$this->item(), ['product_id' => 2]]]));
		$this->assertNotSame([], $validator->validate($schema, ['customer_id' => 1, 'items' => []]));
	}

	// --- Hilfen ------------------------------------------------------------

	private function call(Tool $tool, array $arguments): ToolResult {
		return $tool->call(new AuthenticatedCaller('vera', 'claude'), $arguments);
	}

	private function createTool(): CreateInvoiceDraft {
		return $this->tool(CreateInvoiceDraft::class);
	}

	/** @param class-string<Tool> $class */
	private function tool(string $class): Tool {
		return match ($class) {
			CreateCustomer::class => new $class($this->access, new CustomerWriter(), $this->presenter, $this->limiter, $this->audit),
			CreateInvoiceDraft::class, UpdateInvoiceDraft::class => new $class($this->access, new InvoiceWriter($this->access), $this->presenter, $this->limiter, $this->audit),
			SendInvoice::class => new SendInvoice($this->access, $this->presenter, $this->limiter, $this->audit, $this->logger),
			AttachInvoiceAttachmentFromFiles::class => new AttachInvoiceAttachmentFromFiles($this->access, $this->presenter, $this->limiter, $this->audit, $this->logger),
			RemoveInvoiceAttachment::class => new RemoveInvoiceAttachment($this->access, $this->presenter, $this->limiter, $this->audit, $this->logger),
			UploadInvoiceAttachment::class => new UploadInvoiceAttachment($this->access, $this->presenter, $this->limiter, $this->audit, $this->createStub(ITempManager::class), $this->logger),
			default => new $class($this->access, $this->presenter, $this->limiter, $this->audit),
		};
	}

	/** @return list<Tool> */
	private function allTools(): array {
		$read = array_map(fn (string $class): Tool => new $class($this->access, $this->presenter), [
			ListInvoices::class, GetInvoice::class, ListOpenItems::class, ListCustomers::class, GetCustomer::class, ListProducts::class,
		]);

		return [...$read, new ListInvoiceAttachments($this->access, $this->presenter), ...array_column($this->writeCalls(), 0)];
	}

	/** @return list<array{0: Tool, 1: array<string, mixed>}> */
	private function writeCalls(): array {
		return [
			[$this->createTool(), ['recipient_name' => 'X', 'items' => [$this->item()]]],
			[$this->tool(CreateCustomer::class), ['name' => 'X', 'customer_number' => 'K-1']],
			[$this->tool(UpdateInvoiceDraft::class), ['invoice_id' => 5, 'order_number' => 'B-1']],
			[$this->tool(CommitInvoice::class), ['invoice_id' => 5]],
			[$this->tool(CancelInvoice::class), ['invoice_id' => 5]],
			[$this->tool(SendInvoice::class), ['invoice_id' => 5, 'confirm_send' => true, 'subject' => 'S', 'body' => 'B']],
			[$this->tool(MarkInvoicePaid::class), ['invoice_id' => 5]],
			[$this->tool(UploadInvoiceAttachment::class), ['invoice_id' => 5, 'file_name' => 'a.pdf', 'content_base64' => base64_encode('%PDF-1.4')]],
			[$this->tool(RemoveInvoiceAttachment::class), ['invoice_id' => 5, 'file_name' => 'a.pdf']],
			[$this->tool(AttachInvoiceAttachmentFromFiles::class), ['invoice_id' => 5, 'path' => 'Dokumente/a.pdf']],
		];
	}

	/** @return array<string, string> */
	private function item(): array {
		return ['name' => 'Beratung', 'quantity' => '1', 'unit_price_net' => '100', 'tax_rate' => '19'];
	}

	/** @return array<string, mixed> wie InvoiceService::get() und list() liefern */
	private function row(array $overrides = []): array {
		return $overrides + [
			'id' => 1,
			'number' => 'RE-2026-0001',
			'status' => 'committed',
			'invoiceType' => 'invoice',
			'customerId' => 7,
			'recipientName' => 'Alpha GmbH',
			'recipientAddressAddition' => null,
			'recipientAddress' => 'Hauptstr. 1',
			'recipientPostalCode' => '10115',
			'recipientCity' => 'Berlin',
			'recipientCountry' => 'DE',
			'recipientEmail' => 'kunde@example.com',
			'recipientVatId' => null,
			'supplierNumber' => null,
			'issueDate' => '2026-12-01',
			'performanceDate' => null,
			'performancePeriodStart' => null,
			'performancePeriodEnd' => null,
			'dueDate' => '2026-12-15',
			'paymentTermDays' => 14,
			'orderNumber' => null,
			'referenceNumber' => null,
			'buyerReference' => null,
			'relatedInvoiceId' => null,
			'relatedNumber' => null,
			'subtotalCents' => 10000,
			'totalCents' => 11900,
			'taxBreakdown' => [],
			'extraText' => null,
			'paidAt' => null,
			'paymentStatus' => 'unpaid',
			'committedAt' => '2026-12-01T10:00:00+00:00',
			'items' => [],
		];
	}

	private function customer(): Customer {
		$customer = new Customer();
		$customer->setId(7);
		$customer->setCustomerNumber('K-1001');
		$customer->setName('Alpha GmbH');
		$customer->setAddress('Hauptstr. 1');
		$customer->setPostalCode('10115');
		$customer->setCity('Berlin');
		$customer->setCountry('DE');
		$customer->setEmail('rechnung@alpha.example');
		$customer->setSupplierNumber('L-4711');
		$customer->setDefaultPaymentTermDays(14);
		$customer->setIban('DE89370400440532013000');
		$customer->setBic('COBADEFFXXX');
		$customer->setBankAccountHolder('Alpha GmbH');

		return $customer;
	}

	private function product(): Product {
		$product = new Product();
		$product->setId(3);
		$product->setName('Wartung');
		$product->setDescription('Monatliche Wartung');
		$product->setDefaultUnitCode('MON');
		$product->setDefaultUnitLabel('Monat');
		$product->setDefaultPriceE4(955000);
		$product->setDefaultTaxRateBp(1900);

		return $product;
	}
}
