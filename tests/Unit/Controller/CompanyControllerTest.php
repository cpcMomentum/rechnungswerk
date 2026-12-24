<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit\Controller;

use OCA\Rechnungswerk\Controller\CompanyController;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\CompanyService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCP\IRequest;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class CompanyControllerTest extends TestCase {

	private function controller(CompanyService $service, bool $admin = true, bool $access = true, ?string $user = 'alice'): CompanyController {
		$permissions = $this->createMock(PermissionService::class);
		$permissions->method('isAdmin')->willReturn($admin);
		$permissions->method('hasAccess')->willReturn($access);
		return new CompanyController($this->createMock(IRequest::class), $user, $service, $permissions);
	}

	public function testUsersSeeTheCompaniesButOnlyAdminsManageThem(): void {
		$service = $this->createMock(CompanyService::class);
		$service->method('list')->willReturn([['id' => 3]]);
		$service->expects($this->never())->method('create');
		$service->expects($this->never())->method('setArchived');
		$controller = $this->controller($service, admin: false);

		$this->assertSame([['id' => 3]], $controller->index()->getData());
		$this->assertSame(403, $controller->create(['name' => 'A'])->getStatus());
		$this->assertSame(403, $controller->archive(8)->getStatus());
	}

	public function testNothingWithoutAccessOrLogin(): void {
		$service = $this->createMock(CompanyService::class);
		$service->expects($this->never())->method('list');

		$this->assertSame(403, $this->controller($service, admin: false, access: false)->index()->getStatus());
		$this->assertSame(401, $this->controller($service, user: null)->index()->getStatus());
	}

	public function testAdminsCreateAndArchive(): void {
		$service = $this->createMock(CompanyService::class);
		$service->expects($this->once())->method('create')->with('A')->willReturn(['id' => 8]);
		$service->expects($this->once())->method('setArchived')->with(8, true)->willReturn(['id' => 8]);

		$this->assertSame(201, $this->controller($service)->create(['name' => 'A'])->getStatus());
		$this->assertSame(200, $this->controller($service)->archive(8, true)->getStatus());
	}

	/** @return array<string, array{\Exception, int, string}> */
	public static function refusals(): array {
		return [
			'locked' => [new FeatureLockedException('x', 'tenants', ErrorCode::COMPANY_FEATURE_LOCKED), 403, ErrorCode::COMPANY_FEATURE_LOCKED],
			'invalid' => [new ValidationException('x'), 400, ErrorCode::VALIDATION_FAILED],
			'state' => [new IllegalStateException('x'), 409, ErrorCode::COMPANY_STATE_INVALID],
		];
	}

	#[DataProvider('refusals')]
	public function testRefusalsCarryACode(\Exception $refusal, int $status, string $code): void {
		$service = $this->createMock(CompanyService::class);
		$service->method('create')->willThrowException($refusal);

		$response = $this->controller($service)->create(['name' => 'A']);

		$this->assertSame($status, $response->getStatus());
		$this->assertSame($code, $response->getData()['code']);
	}
}
