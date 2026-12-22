<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Controller;

use OCA\Rechnungswerk\Controller\AuditController;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Service\AuditService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Tests\Unit\TranslatorStub;
use OCP\AppFramework\Http;
use OCP\IRequest;
use PHPUnit\Framework\TestCase;

class AuditControllerTest extends TestCase {

	use TranslatorStub;

	private IRequest $request;
	private AuditService $audit;
	private PermissionService $permissions;

	protected function setUp(): void {
		parent::setUp();
		$this->request = $this->createMock(IRequest::class);
		$this->audit = $this->createMock(AuditService::class);
		$this->permissions = $this->createMock(PermissionService::class);
		$this->permissions->method('hasAccess')->willReturn(true);
	}

	private function controller(): AuditController {
		return new AuditController(
			$this->request,
			'nutzer',
			$this->audit,
			$this->permissions,
			$this->l10nStub(),
		);
	}

	public function testDocumentRequiresATypeSoInvoiceAndSeriesIdsCannotMix(): void {
		$this->audit->expects($this->never())->method('forDocument');

		$response = $this->controller()->document(7);

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::VALIDATION_FAILED, $response->getData()['code']);
	}

	public function testDocumentPassesTheTypeToTheAuditQuery(): void {
		$this->audit->expects($this->once())->method('forDocument')
			->with(7, 'recurring')
			->willReturn([['documentId' => 7, 'documentType' => 'recurring']]);

		$response = $this->controller()->document(7, 'recurring');

		$this->assertSame(Http::STATUS_OK, $response->getStatus());
		$this->assertSame('recurring', $response->getData()[0]['documentType']);
	}
}
