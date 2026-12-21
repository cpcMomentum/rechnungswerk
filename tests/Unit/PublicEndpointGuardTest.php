<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\Controller\InvoiceController;
use OCA\Rechnungswerk\Controller\MandateController;
use OCA\Rechnungswerk\Controller\McpController;
use OCA\Rechnungswerk\Controller\McpMetadataController;
use OCA\Rechnungswerk\Controller\RecurringController;
use OCP\AppFramework\Http\Attribute\PublicPage;
use PHPUnit\Framework\TestCase;

/** Every endpoint reachable without a session must run through ApiGuard; MCP has its own token check. */
class PublicEndpointGuardTest extends TestCase {

	private const GUARDED = [InvoiceController::class, MandateController::class, RecurringController::class];
	private const OWN_AUTH = [McpController::class, McpMetadataController::class];

	/** The first statement of the method body must be the guard call. */
	private const GUARD_FIRST = '/^\s*if \(\(\$r = \$this->(guard->(access|edit)|guard(Access|Edit))\(/';

	public function testOnlyGuardedControllersExposePublicPages(): void {
		$offenders = [];
		foreach (glob(__DIR__ . '/../../lib/Controller/*.php') as $file) {
			$class = 'OCA\\Rechnungswerk\\Controller\\' . basename($file, '.php');
			foreach ($this->publicPages($class) as $method) {
				if (!in_array($class, [...self::GUARDED, ...self::OWN_AUTH], true)) {
					$offenders[] = $class . '::' . $method->getName();
				}
			}
		}

		$this->assertSame([], $offenders);
	}

	public function testEveryPublicPageOfAGuardedControllerStartsWithTheGuard(): void {
		$unguarded = [];
		$checked = 0;
		foreach (self::GUARDED as $class) {
			foreach ($this->publicPages($class) as $method) {
				$checked++;
				if (preg_match(self::GUARD_FIRST, $this->firstStatement($method)) !== 1) {
					$unguarded[] = $class . '::' . $method->getName();
				}
			}
		}

		$this->assertSame([], $unguarded);
		$this->assertGreaterThanOrEqual(14, $checked);
	}

	public function testInvoiceGuardWrappersOnlyDelegateToApiGuard(): void {
		foreach (['guardAccess' => '$this->guard->access($scope)', 'guardEdit' => '$this->guard->edit($scope)'] as $name => $call) {
			$body = $this->body(new \ReflectionMethod(InvoiceController::class, $name));
			$this->assertStringContainsString('return ' . $call . ';', $body, $name);
		}
	}

	public function testGuardedControllersDoNotCheckScopesThemselves(): void {
		foreach (self::GUARDED as $class) {
			$source = (string)file_get_contents((string)(new \ReflectionClass($class))->getFileName());
			$this->assertStringContainsString('new ApiGuard(', $source, $class);
			$this->assertStringNotContainsString('->hasScope(', $source, $class);
		}
	}

	public function testTheStatementPatternRecognizesAMissingGuard(): void {
		$this->assertSame(1, preg_match(self::GUARD_FIRST, "\t\tif ((\$r = \$this->guard->access('mandates:read')) !== null) {"));
		$this->assertSame(0, preg_match(self::GUARD_FIRST, "\t\treturn new DataResponse(\$this->mandateService->list([]));"));
	}

	/** @return list<\ReflectionMethod> */
	private function publicPages(string $class): array {
		$methods = [];
		foreach ((new \ReflectionClass($class))->getMethods(\ReflectionMethod::IS_PUBLIC) as $method) {
			if ($method->getDeclaringClass()->getName() === $class && $method->getAttributes(PublicPage::class) !== []) {
				$methods[] = $method;
			}
		}
		return $methods;
	}

	private function body(\ReflectionMethod $method): string {
		$lines = file((string)$method->getFileName());
		return implode('', array_slice($lines, $method->getStartLine(), $method->getEndLine() - $method->getStartLine()));
	}

	private function firstStatement(\ReflectionMethod $method): string {
		foreach (explode("\n", $this->body($method)) as $line) {
			if (trim($line) !== '' && !str_starts_with(trim($line), '//')) {
				return $line;
			}
		}
		return '';
	}
}
