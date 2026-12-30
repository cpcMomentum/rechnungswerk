<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Controller;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Db\Settings;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Exception\ValidationException;
use OCA\Rechnungswerk\Service\ApiKeyService;
use OCA\Rechnungswerk\Service\CompanyChoice;
use OCA\Rechnungswerk\Service\CompanyClock;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\PermissionService;
use OCA\Rechnungswerk\Service\SettingsService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\NoCSRFRequired;
use OCP\AppFramework\Http\DataDisplayResponse;
use OCP\AppFramework\Http\DataResponse;
use OCP\Constants;
use OCP\Files\File;
use OCP\Files\Folder;
use OCP\Files\IRootFolder;
use OCP\Files\NotFoundException;
use OCP\IL10N;
use OCP\IRequest;

/**
 * Central company settings. Readable by every user with access (the editor
 * needs defaults like tax rate / standard texts); writable by app admins only.
 */
class SettingsController extends Controller {

	/** Logo formats the PDF renderer (dompdf) can embed reliably. */
	private const LOGO_MIMES = ['image/png', 'image/jpeg', 'image/gif'];

	public function __construct(
		IRequest $request,
		private readonly ?string $userId,
		private readonly SettingsService $settingsService,
		private readonly PermissionService $permissionService,
		private readonly IRootFolder $rootFolder,
		private readonly CompanyClock $clock,
		private readonly EntitlementService $entitlementService,
		private readonly IL10N $l10n,
	) {
		parent::__construct(Application::APP_ID, $request);
	}

	#[NoAdminRequired]
	public function show(mixed $companyId = null): DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated'], Http::STATUS_UNAUTHORIZED);
		}
		if (!$this->permissionService->hasAccess($this->userId)) {
			return new DataResponse(['error' => 'Forbidden'], Http::STATUS_FORBIDDEN);
		}
		try {
			return new DataResponse($this->serialize($this->company($companyId)));
		} catch (ValidationException $e) {
			return $this->unknownCompany($e);
		}
	}

	/** @throws ValidationException */
	private function company(mixed $companyId): Settings {
		return CompanyChoice::of($companyId, $this->settingsService, $this->l10n);
	}

	private function unknownCompany(ValidationException $e): DataResponse {
		return new DataResponse(['error' => $e->getMessage(), 'code' => ErrorCode::VALIDATION_FAILED], Http::STATUS_BAD_REQUEST);
	}

	/**
	 * Serialize settings with the computed archive-folder display path added.
	 *
	 * Both show() and save() return this shape so the client always receives
	 * archiveFolderPath. Returning the raw entity from save() (no computed path)
	 * made the picked folder's label vanish after saving until a reload (#301).
	 *
	 * @return array<string, mixed>
	 */
	private function serialize(Settings $settings): array {
		$data = $settings->jsonSerialize();
		// Display path of the archive target, resolved from the viewer's own
		// files so the label matches what the admin sees in the picker.
		$data['archiveFolderPath'] = $this->archiveFolderPath($settings->getArchiveFolderId());
		$data['timezones'] = CompanyClock::zoneNames();
		// Kalendertag der Firma, damit der Client nicht das Browserdatum nimmt (Berichte).
		$data['today'] = $this->clock->today($settings->getId())->format('Y-m-d');
		if (!$this->sepaUnlocked()) {
			foreach (SettingsService::SEPA_FIELDS as $field) {
				unset($data[$field]);
			}
		}
		return $data;
	}

	private function sepaUnlocked(): bool {
		return $this->entitlementService->hasFeature('sepa_export');
	}

	/** User-relative display path of the archive folder, or null if unset/unreachable. */
	private function archiveFolderPath(?int $folderId): ?string {
		if ($folderId === null || $this->userId === null) {
			return null;
		}
		try {
			$userFolder = $this->rootFolder->getUserFolder($this->userId);
			$node = $userFolder->getById($folderId)[0] ?? null;
			if ($node instanceof Folder) {
				return $userFolder->getRelativePath($node->getPath()) ?? $node->getName();
			}
			// Not mounted in this user's view (e.g. team folder the viewer is not
			// a member of) — fall back to the global node name.
			$global = $this->rootFolder->getById($folderId)[0] ?? null;
			return $global instanceof Folder ? $global->getName() : null;
		} catch (\Throwable) {
			return null;
		}
	}

	#[NoAdminRequired]
	public function save(array $data = [], mixed $companyId = null): DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated'], Http::STATUS_UNAUTHORIZED);
		}
		if (!$this->permissionService->isAdmin($this->userId)) {
			return new DataResponse(['error' => 'Forbidden'], Http::STATUS_FORBIDDEN);
		}
		if (!$this->sepaUnlocked() && array_intersect(SettingsService::SEPA_FIELDS, array_keys($data)) !== []) {
			return new DataResponse([
				'error' => $this->l10n->t('Die SEPA-Einstellungen erfordern eine aktive WerkPlus-Lizenz.'),
				'code' => ApiKeyService::ERR_KEY_GATE_CLOSED,
				'feature' => 'sepa_export',
				'werkplusLimit' => true,
			], Http::STATUS_FORBIDDEN);
		}
		try {
			return new DataResponse($this->serialize($this->settingsService->save($data, $this->company($companyId)->getId())));
		} catch (ValidationException $e) {
			return new DataResponse(['error' => $e->getMessage()], Http::STATUS_BAD_REQUEST);
		}
	}

	/**
	 * Set the company logo from a file in the current admin's Nextcloud files.
	 * The path is resolved to a stable file id (stored centrally); the file is
	 * later read back globally via the root folder (see ZugferdService), so it
	 * does not matter that the central settings are not owned by a real user.
	 */
	#[NoAdminRequired]
	public function setLogo(string $path = '', mixed $companyId = null): DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated'], Http::STATUS_UNAUTHORIZED);
		}
		if (!$this->permissionService->isAdmin($this->userId)) {
			return new DataResponse(['error' => 'Forbidden'], Http::STATUS_FORBIDDEN);
		}
		if (trim($path) === '') {
			return new DataResponse(['error' => 'Kein Pfad angegeben.'], Http::STATUS_BAD_REQUEST);
		}
		try {
			$node = $this->rootFolder->getUserFolder($this->userId)->get($path);
		} catch (NotFoundException) {
			return new DataResponse(['error' => 'Datei nicht gefunden.'], Http::STATUS_NOT_FOUND);
		}
		if (!$node instanceof File || !in_array($node->getMimeType(), self::LOGO_MIMES, true)) {
			return new DataResponse(['error' => 'Bitte ein PNG-, JPEG- oder GIF-Bild wählen.'], Http::STATUS_BAD_REQUEST);
		}
		try {
			$company = $this->company($companyId);
		} catch (ValidationException $e) {
			return $this->unknownCompany($e);
		}
		$settings = $this->settingsService->saveLogoFileId($node->getId(), $company->getId());
		return new DataResponse(['logoFileId' => $settings->getLogoFileId()]);
	}

	/** Remove the company logo (app admin only). */
	#[NoAdminRequired]
	public function deleteLogo(mixed $companyId = null): DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated'], Http::STATUS_UNAUTHORIZED);
		}
		if (!$this->permissionService->isAdmin($this->userId)) {
			return new DataResponse(['error' => 'Forbidden'], Http::STATUS_FORBIDDEN);
		}
		try {
			$company = $this->company($companyId);
		} catch (ValidationException $e) {
			return $this->unknownCompany($e);
		}
		$this->settingsService->saveLogoFileId(null, $company->getId());
		return new DataResponse(['logoFileId' => null]);
	}

	/**
	 * Pick the archive target folder from the admin's file view (#38). Stored
	 * by file id (like the logo) so it survives renames and resolves globally
	 * — team/group folders included.
	 */
	#[NoAdminRequired]
	public function setArchiveFolder(string $path = '', mixed $companyId = null): DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated'], Http::STATUS_UNAUTHORIZED);
		}
		if (!$this->permissionService->isAdmin($this->userId)) {
			return new DataResponse(['error' => 'Forbidden'], Http::STATUS_FORBIDDEN);
		}
		if (trim($path) === '') {
			return new DataResponse(['error' => 'Kein Pfad angegeben.'], Http::STATUS_BAD_REQUEST);
		}
		try {
			$node = $this->rootFolder->getUserFolder($this->userId)->get($path);
		} catch (NotFoundException) {
			return new DataResponse(['error' => 'Ordner nicht gefunden.'], Http::STATUS_NOT_FOUND);
		}
		if (!$node instanceof Folder) {
			return new DataResponse(['error' => 'Bitte einen Ordner wählen.'], Http::STATUS_BAD_REQUEST);
		}
		if (($node->getPermissions() & Constants::PERMISSION_CREATE) === 0) {
			return new DataResponse(['error' => 'In diesem Ordner dürfen keine Dateien angelegt werden.'], Http::STATUS_BAD_REQUEST);
		}
		try {
			$company = $this->company($companyId);
		} catch (ValidationException $e) {
			return $this->unknownCompany($e);
		}
		$settings = $this->settingsService->saveArchiveFolderId($node->getId(), $company->getId());
		return new DataResponse([
			'archiveFolderId' => $settings->getArchiveFolderId(),
			'archiveFolderPath' => $this->archiveFolderPath($settings->getArchiveFolderId()),
		]);
	}

	/** Clear the archive target folder (app admin only); disables the toggle. */
	#[NoAdminRequired]
	public function deleteArchiveFolder(mixed $companyId = null): DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated'], Http::STATUS_UNAUTHORIZED);
		}
		if (!$this->permissionService->isAdmin($this->userId)) {
			return new DataResponse(['error' => 'Forbidden'], Http::STATUS_FORBIDDEN);
		}
		try {
			$company = $this->company($companyId);
		} catch (ValidationException $e) {
			return $this->unknownCompany($e);
		}
		$this->settingsService->saveArchiveFolderId(null, $company->getId());
		return new DataResponse(['archiveFolderId' => null, 'archiveFolderPath' => null, 'archiveEnabled' => false]);
	}

	/**
	 * Stream the company logo for the settings preview. Readable by every user
	 * with access (mirrors show()); resolved globally by file id.
	 */
	#[NoAdminRequired]
	#[NoCSRFRequired]
	public function getLogo(mixed $companyId = null): DataDisplayResponse|DataResponse {
		if ($this->userId === null) {
			return new DataResponse(['error' => 'Not authenticated'], Http::STATUS_UNAUTHORIZED);
		}
		if (!$this->permissionService->hasAccess($this->userId)) {
			return new DataResponse(['error' => 'Forbidden'], Http::STATUS_FORBIDDEN);
		}
		try {
			$company = $this->company($companyId);
		} catch (ValidationException $e) {
			return $this->unknownCompany($e);
		}
		$fileId = $company->getLogoFileId();
		if ($fileId === null) {
			return new DataResponse(['error' => 'Kein Logo gesetzt.'], Http::STATUS_NOT_FOUND);
		}
		$node = $this->rootFolder->getById($fileId)[0] ?? null;
		if (!$node instanceof File) {
			return new DataResponse(['error' => 'Logo-Datei nicht gefunden.'], Http::STATUS_NOT_FOUND);
		}
		// Re-check the type at read time: the underlying file content could have
		// been replaced after it was picked (the file id stays the same).
		$mime = $node->getMimeType();
		if (!in_array($mime, self::LOGO_MIMES, true)) {
			return new DataResponse(['error' => 'Logo ist kein gültiges Bild.'], Http::STATUS_NOT_FOUND);
		}
		return new DataDisplayResponse(
			$node->getContent(),
			Http::STATUS_OK,
			['Content-Type' => $mime],
		);
	}
}
