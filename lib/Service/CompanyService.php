<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use OCA\Rechnungswerk\Db\RecurringMapper;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Db\SettingsMapper;
use OCA\Rechnungswerk\Exception\FeatureLockedException;
use OCA\Rechnungswerk\Exception\IllegalStateException;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCP\AppFramework\Db\DoesNotExistException;
use OCP\IL10N;

/** The companies of this instance. The first one is free, every further one belongs to WerkPlus. */
class CompanyService {

	private const NAME_MAX = 255;

	public function __construct(
		private readonly SettingsService $settingsService,
		private readonly SettingsMapper $mapper,
		private readonly RecurringMapper $recurringMapper,
		private readonly EntitlementService $entitlements,
		private readonly IL10N $l10n,
	) {
	}

	/** @return list<array{id: int, name: string, archived: bool, first: bool}> the first company first */
	public function list(): array {
		return array_values(array_map($this->present(...), $this->settingsService->companies()));
	}

	/**
	 * Deliberately copies nothing: bank account, DATEV address and mailbox of another company must not slip in.
	 *
	 * @return array{id: int, name: string, archived: bool, first: bool}
	 * @throws ValidationException
	 * @throws FeatureLockedException
	 */
	public function create(mixed $name): array {
		CompanyChoice::assertUnlocked($this->entitlements, $this->l10n);
		$name = is_string($name) ? trim($name) : '';
		if ($name === '' || mb_strlen($name) > self::NAME_MAX) {
			throw new ValidationException($this->l10n->t('Bitte einen Firmennamen mit höchstens 255 Zeichen eingeben.'));
		}
		foreach ($this->settingsService->companies() as $company) {
			if (mb_strtolower(trim((string)$company->getCompanyName())) === mb_strtolower($name)) {
				throw new ValidationException($this->l10n->t('Eine Firma mit diesem Namen gibt es schon.'));
			}
		}
		return $this->present($this->settingsService->addCompany($name));
	}

	/**
	 * @return array{id: int, name: string, archived: bool, first: bool}
	 * @throws ValidationException
	 * @throws IllegalStateException
	 */
	public function setArchived(int $id, bool $archived): array {
		try {
			$company = $this->settingsService->getCompany($id);
		} catch (DoesNotExistException) {
			throw new ValidationException($this->l10n->t('Diese Firma gibt es nicht.'));
		}
		if ($archived && !$company->isFurtherCompany()) {
			throw new IllegalStateException($this->l10n->t('Die erste Firma lässt sich nicht archivieren.'));
		}
		if ($archived && $this->recurringMapper->countRunning($id) > 0) {
			throw new IllegalStateException($this->l10n->t('Diese Firma hat noch laufende Serienrechnungen. Bitte beende sie zuerst.'));
		}
		$company->setArchived($archived ? 1 : 0);
		return $this->present($this->mapper->update($company));
	}

	/** @return array{id: int, name: string, archived: bool, first: bool} */
	private function present(Settings $company): array {
		return [
			'id' => (int)$company->getId(),
			'name' => (string)$company->getCompanyName(),
			'archived' => $company->getArchived() === 1,
			'first' => !$company->isFurtherCompany(),
		];
	}
}
