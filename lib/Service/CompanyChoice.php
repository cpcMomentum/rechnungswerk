<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\IL10N;

/** The company a request names; without one it is the first company, so clients that know only one keep working. */
final class CompanyChoice {

	public const FLAG = 'tenants';

	/** @throws ValidationException */
	public static function of(mixed $value, SettingsService $settingsService, IL10N $l10n): Settings {
		if ($value === null || $value === '') {
			return $settingsService->getCompany(null);
		}
		$raw = is_int($value) || is_string($value) ? trim((string)$value) : '';
		if (preg_match('/^[1-9]\d{0,17}$/', $raw) === 1) {
			try {
				return $settingsService->getCompany((int)$raw);
			} catch (DoesNotExistException) {
			}
		}
		throw new ValidationException($l10n->t('Diese Firma gibt es nicht.'));
	}

	/** For work without a person who could read a message, such as due series. */
	public static function allowsNewDocuments(Settings $company, EntitlementService $entitlements): bool {
		return $company->getArchived() !== 1 && (!$company->isFurtherCompany() || $entitlements->hasFeature(self::FLAG));
	}

	/**
	 * Only new business is locked: existing documents can still be committed, paid and cancelled.
	 *
	 * @throws ValidationException
	 * @throws FeatureLockedException
	 */
	public static function assertNewDocuments(Settings $company, EntitlementService $entitlements, IL10N $l10n): void {
		if ($company->getArchived() === 1) {
			throw new ValidationException($l10n->t('Diese Firma ist archiviert. Neue Belege sind nicht möglich.'));
		}
		if ($company->isFurtherCompany()) {
			self::assertUnlocked($entitlements, $l10n);
		}
	}

	/** @throws FeatureLockedException */
	public static function assertUnlocked(EntitlementService $entitlements, IL10N $l10n): void {
		if (!$entitlements->hasFeature(self::FLAG)) {
			throw new FeatureLockedException($l10n->t('Weitere Firmen gehören zu WerkPlus. Die erste Firma bleibt kostenlos.'), self::FLAG, ErrorCode::COMPANY_FEATURE_LOCKED);
		}
	}
}
