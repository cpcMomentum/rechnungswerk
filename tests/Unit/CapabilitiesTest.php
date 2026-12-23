<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Capabilities;
use OCP\App\IAppManager;
use OCP\Capabilities\ICapability;
use PHPUnit\Framework\TestCase;

/** Die Handy-App liest aus den Capabilities, was der Server kann, und gatet daran. */
class CapabilitiesTest extends TestCase {

	private function capabilities(string $version = '0.11.0'): Capabilities {
		$appManager = $this->createMock(IAppManager::class);
		$appManager->method('getAppVersion')->with(Application::APP_ID)->willReturn($version);
		return new Capabilities($appManager);
	}

	public function testIsACapabilityProvider(): void {
		$this->assertInstanceOf(ICapability::class, $this->capabilities());
	}

	public function testPublishesVersionAndFeaturesUnderTheAppId(): void {
		$caps = $this->capabilities('0.11.0')->getCapabilities();

		$this->assertSame([Application::APP_ID], array_keys($caps));
		$this->assertSame('0.11.0', $caps[Application::APP_ID]['version']);
		$this->assertIsList($caps[Application::APP_ID]['features']);
	}

	public function testAdvertisesEveryFeatureTheMobileAppGatesOn(): void {
		$features = $this->capabilities()->getCapabilities()[Application::APP_ID]['features'];

		foreach (['invoice_search', 'invoice_payment_filter', 'invoice_customer_filter', 'open_summary', 'list_paging'] as $feature) {
			$this->assertContains($feature, $features);
		}
	}

	public function testFeatureKeysAreUniqueSnakeCase(): void {
		$features = $this->capabilities()->getCapabilities()[Application::APP_ID]['features'];

		$this->assertSame($features, array_values(array_unique($features)));
		foreach ($features as $feature) {
			$this->assertMatchesRegularExpression('/^[a-z][a-z0-9_]*$/', $feature);
		}
	}

	public function testDoesNotLeakLicenseOrCompanyData(): void {
		$json = json_encode($this->capabilities()->getCapabilities(), JSON_THROW_ON_ERROR);

		$this->assertStringNotContainsStringIgnoringCase('license', $json);
		$this->assertStringNotContainsStringIgnoringCase('key', $json);
	}
}
