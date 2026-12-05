<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Controller\ReportController;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\ReportService;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\DataResponse;
use OCP\IRequest;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use Psr\Log\LoggerInterface;

/** Die Berichts-Endpunkte tragen wie die Rechnungs-API neben dem Text einen stabilen Code. */
class ReportControllerErrorCodeTest extends TestCase {

	private ReportService&MockObject $service;

	private function controller(?string $userId = 'alice', bool $allowed = true): ReportController {
		$this->service = $this->createMock(ReportService::class);
		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('hasAccess')->willReturn($allowed);

		return new ReportController(
			$this->createMock(IRequest::class),
			$userId,
			$this->service,
			$permissions,
			$this->createMock(LoggerInterface::class),
		);
	}

	/** @return array<string, array{string}> */
	public static function endpoints(): array {
		return ['show' => ['show'], 'csv' => ['csv'], 'pdf' => ['pdf']];
	}

	#[\PHPUnit\Framework\Attributes\DataProvider('endpoints')]
	public function testWithoutSessionAnswersNotAuthenticated(string $endpoint): void {
		$response = $this->controller(null)->$endpoint('2026-01-01', '2026-12-31');

		$this->assertInstanceOf(DataResponse::class, $response);
		$this->assertSame(Http::STATUS_UNAUTHORIZED, $response->getStatus());
		$this->assertSame(ErrorCode::NOT_AUTHENTICATED, $response->getData()['code']);
	}

	#[\PHPUnit\Framework\Attributes\DataProvider('endpoints')]
	public function testWithoutAppAccessAnswersForbidden(string $endpoint): void {
		$response = $this->controller('bob', false)->$endpoint('2026-01-01', '2026-12-31');

		$this->assertInstanceOf(DataResponse::class, $response);
		$this->assertSame(Http::STATUS_FORBIDDEN, $response->getStatus());
		$this->assertSame(ErrorCode::FORBIDDEN, $response->getData()['code']);
	}

	#[\PHPUnit\Framework\Attributes\DataProvider('endpoints')]
	public function testInvalidPeriodAnswersValidationFailed(string $endpoint): void {
		$controller = $this->controller();
		$this->service->method('build')->willThrowException(new ValidationException('Ungültiger Zeitraum.'));

		$response = $controller->$endpoint('2026-12-31', '2026-01-01');

		$this->assertInstanceOf(DataResponse::class, $response);
		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(['error' => 'Ungültiger Zeitraum.', 'code' => ErrorCode::VALIDATION_FAILED], $response->getData());
	}

	public function testValidationKeepsTheCodeOfTheThrowSite(): void {
		$controller = $this->controller();
		$this->service->method('build')->willThrowException(
			(new ValidationException('Datum fehlt.'))->withErrorCode(ErrorCode::NUMBER_FORMAT_INVALID)
		);

		$response = $controller->show('', '');

		$this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
		$this->assertSame(ErrorCode::NUMBER_FORMAT_INVALID, $response->getData()['code']);
	}

	public function testFailingPdfAnswersPdfGenerationFailed(): void {
		$controller = $this->controller();
		$this->service->method('build')->willReturn(['rows' => []]);
		$this->service->method('toPdf')->willThrowException(new \RuntimeException('dompdf kaputt'));

		$response = $controller->pdf('2026-01-01', '2026-12-31');

		$this->assertInstanceOf(DataResponse::class, $response);
		$this->assertSame(Http::STATUS_INTERNAL_SERVER_ERROR, $response->getStatus());
		$this->assertSame(ErrorCode::PDF_GENERATION_FAILED, $response->getData()['code']);
		$this->assertStringNotContainsString('dompdf', $response->getData()['error']);
	}
}
