<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Controller\SepaBatchController;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\NotFoundException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\SepaBatchService;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\DataDownloadResponse;
use OCP\AppFramework\Http\DataResponse;
use OCP\IRequest;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;

class SepaBatchControllerTest extends TestCase {

	private SepaBatchService&MockObject $service;

	protected function setUp(): void {
		parent::setUp();
		$this->service = $this->createMock(SepaBatchService::class);
	}

	private function controller(?string $user = 'alice', bool $access = true, bool $edit = true): SepaBatchController {
		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('hasAccess')->willReturn($access);
		$permissions->method('canEdit')->willReturn($edit);
		return new SepaBatchController($this->createMock(IRequest::class), $user, $this->service, $permissions);
	}

	public function testDueAndListAreReadable(): void {
		$this->service->expects($this->once())->method('due')->with('2026-12-30')->willReturn(['items' => []]);
		$this->service->method('list')->willReturn([['id' => 1]]);

		$this->assertSame(['items' => []], $this->controller(edit: false)->due('2026-12-30')->getData());
		$this->assertSame([['id' => 1]], $this->controller(edit: false)->index()->getData());
	}

	public function testCreatePassesIdsSchemeAndUser(): void {
		$this->service->expects($this->once())->method('create')->with([1, 2], 'CORE', 'alice')->willReturn(['batch' => ['id' => 40], 'skipped' => []]);

		$response = $this->controller()->create(['invoiceIds' => [1, 2], 'scheme' => 'CORE']);

		$this->assertSame(Http::STATUS_CREATED, $response->getStatus());
	}

	public function testCreateWithoutIdsIsAValidationError(): void {
		$this->service->method('create')->willThrowException((new ValidationException('leer'))->withErrorCode(ErrorCode::VALIDATION_FAILED));

		$response = $this->controller()->create(['scheme' => 'CORE']);

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $response->getData()['code']);
	}

	public function testDownloadDeliversTheFrozenFile(): void {
		if (!class_exists(\Symfony\Component\String\UnicodeString::class)) {
			$this->markTestSkipped('DownloadResponse needs symfony/string, which only the server ships.');
		}
		$this->service->method('file')->with(40)->willReturn(['filename' => 'Lastschriften-CORE-RW1.xml', 'content' => '<xml/>']);

		$response = $this->controller(edit: false)->xml(40);

		$this->assertInstanceOf(DataDownloadResponse::class, $response);
		$this->assertSame('<xml/>', $response->render());
		$this->assertStringContainsString('application/xml', $response->getHeaders()['Content-Type']);
		$this->assertStringContainsString('Lastschriften-CORE-RW1.xml', $response->getHeaders()['Content-Disposition']);
		$this->assertSame('no-store', $response->getHeaders()['Cache-Control'] ?? null);
	}

	/** @return array<string, array{string, \Throwable, int, string}> */
	public static function failures(): array {
		return [
			'not found' => ['show', (new NotFoundException('x'))->withErrorCode(ErrorCode::SEPA_BATCH_NOT_FOUND), Http::STATUS_NOT_FOUND, ErrorCode::SEPA_BATCH_NOT_FOUND],
			'already submitted' => ['submit', (new IllegalStateException('x'))->withErrorCode(ErrorCode::SEPA_BATCH_STATE_INVALID), Http::STATUS_CONFLICT, ErrorCode::SEPA_BATCH_STATE_INVALID],
			'discard twice' => ['discard', (new IllegalStateException('x'))->withErrorCode(ErrorCode::SEPA_BATCH_STATE_INVALID), Http::STATUS_CONFLICT, ErrorCode::SEPA_BATCH_STATE_INVALID],
			'download of an unknown file' => ['xml', (new NotFoundException('x'))->withErrorCode(ErrorCode::SEPA_BATCH_NOT_FOUND), Http::STATUS_NOT_FOUND, ErrorCode::SEPA_BATCH_NOT_FOUND],
			'tampered file' => ['xml', (new IllegalStateException('x'))->withErrorCode(ErrorCode::SEPA_FILE_INTEGRITY), Http::STATUS_INTERNAL_SERVER_ERROR, ErrorCode::SEPA_FILE_INTEGRITY],
			'discarded file' => ['xml', (new IllegalStateException('x'))->withErrorCode(ErrorCode::SEPA_BATCH_STATE_INVALID), Http::STATUS_CONFLICT, ErrorCode::SEPA_BATCH_STATE_INVALID],
			'no license' => ['show', new FeatureLockedException('x', 'sepa_export'), Http::STATUS_FORBIDDEN, 'KEY_GATE_CLOSED'],
		];
	}

	#[DataProvider('failures')]
	public function testFailuresMapToStatusAndCode(string $action, \Throwable $error, int $status, string $code): void {
		$method = ['show' => 'get', 'xml' => 'file'][$action] ?? $action;
		$this->service->method($method)->willThrowException($error);

		$response = $this->controller()->$action(40);

		$this->assertSame($status, $response->getStatus());
		$this->assertSame($code, $response->getData()['code']);
		if ($error instanceof FeatureLockedException) {
			$this->assertSame('sepa_export', $response->getData()['feature']);
		}
	}

	public function testWithoutSessionNothingHappens(): void {
		$this->service->expects($this->never())->method($this->anything());

		$this->assertSame(Http::STATUS_UNAUTHORIZED, $this->controller(user: null)->index()->getStatus());
	}

	public function testReadersMayNotChangeFiles(): void {
		$this->service->expects($this->never())->method('create');
		$this->service->expects($this->never())->method('submit');
		$this->service->expects($this->never())->method('discard');
		$reader = $this->controller(edit: false);

		foreach ([$reader->create(['invoiceIds' => [1], 'scheme' => 'CORE']), $reader->submit(40), $reader->discard(40)] as $response) {
			$this->assertInstanceOf(DataResponse::class, $response);
			$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		}
	}

	public function testUsersWithoutAccessSeeNothing(): void {
		$this->service->expects($this->never())->method('due');

		$this->assertSame(Http::STATUS_FORBIDDEN, $this->controller(access: false, edit: false)->due('')->getStatus());
		$this->assertSame(Http::STATUS_FORBIDDEN, $this->controller(access: false, edit: false)->xml(40)->getStatus());
	}

	public function testAReturnIsRecordedWithTheReason(): void {
		$this->service->expects($this->once())->method('recordReturn')->with(7, 'AC04', 'alice')->willReturn(['invoiceId' => 7]);

		$this->assertSame(Http::STATUS_OK, $this->controller()->returnDebit(7, ['reason' => 'AC04'])->getStatus());
	}

	public function testAReturnWithoutReasonPassesNull(): void {
		$this->service->expects($this->once())->method('recordReturn')->with(7, null, 'alice')->willReturn(['invoiceId' => 7]);

		$this->controller()->returnDebit(7);
	}

	/** @return array<string, array{\Throwable, int, string}> */
	public static function returnFailures(): array {
		return [
			'not submitted' => [(new IllegalStateException('x'))->withErrorCode(ErrorCode::DIRECT_DEBIT_NOT_SUBMITTED), Http::STATUS_CONFLICT, ErrorCode::DIRECT_DEBIT_NOT_SUBMITTED],
			'unknown invoice' => [(new NotFoundException('x'))->withErrorCode(ErrorCode::INVOICE_NOT_FOUND), Http::STATUS_NOT_FOUND, ErrorCode::INVOICE_NOT_FOUND],
			'bad reason' => [(new ValidationException('x'))->withErrorCode(ErrorCode::VALIDATION_FAILED), Http::STATUS_BAD_REQUEST, ErrorCode::VALIDATION_FAILED],
		];
	}

	#[DataProvider('returnFailures')]
	public function testReturnFailures(\Throwable $error, int $status, string $code): void {
		$this->service->method('recordReturn')->willThrowException($error);

		$response = $this->controller()->returnDebit(7, ['reason' => 'x']);

		$this->assertSame($status, $response->getStatus());
		$this->assertSame($code, $response->getData()['code']);
	}

	public function testReadersCannotRecordReturns(): void {
		$this->service->expects($this->never())->method('recordReturn');

		$this->assertSame(Http::STATUS_FORBIDDEN, $this->controller(edit: false)->returnDebit(7)->getStatus());
	}
}
