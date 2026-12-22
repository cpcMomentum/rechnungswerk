<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Notification;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\TrialNoticeService;
use OCA\Rechnungswerk\Service\WerkPlusLinks;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\IDateTimeFormatter;
use OCP\IDateTimeZone;
use OCP\IL10N;
use OCP\IURLGenerator;
use OCP\L10N\IFactory;
use OCP\Notification\AlreadyProcessedException;
use OCP\Notification\IAction;
use OCP\Notification\INotification;
use OCP\Notification\INotifier;
use OCP\Notification\UnknownNotificationException;

class Notifier implements INotifier {

	public const SUBJECT_TRIAL = 'werkplus_trial';
	public const OBJECT_TRIAL = 'werkplus_trial';
	public const SUBJECT_WERKPLUS_END = 'werkplus_end';
	public const OBJECT_WERKPLUS_END = 'werkplus_end';

	public function __construct(
		private readonly IFactory $l10nFactory,
		private readonly IURLGenerator $urlGenerator,
		private readonly IDateTimeFormatter $dates,
		private readonly IDateTimeZone $timeZones,
		private readonly ITimeFactory $timeFactory,
		private readonly EntitlementService $entitlement,
	) {
	}

	public function getID(): string {
		return Application::APP_ID;
	}

	public function getName(): string {
		return 'RechnungsWerk';
	}

	public function prepare(INotification $notification, string $languageCode): INotification {
		if ($notification->getApp() !== Application::APP_ID) {
			throw new UnknownNotificationException();
		}
		$l10n = $this->l10nFactory->get(Application::APP_ID, $languageCode);
		if ($notification->getSubject() === self::SUBJECT_WERKPLUS_END) {
			return $this->prepareWerkPlusEnd($notification, $l10n);
		}
		if ($notification->getSubject() !== self::SUBJECT_TRIAL) {
			throw new UnknownNotificationException();
		}
		$params = $notification->getSubjectParameters();
		$trialEnd = (int)($params['trialEnd'] ?? 0);
		$isEnd = ($params['stage'] ?? '') === TrialNoticeService::STAGE_END;
		if (!$this->isCurrent((string)($params['stage'] ?? ''), $trialEnd)) {
			throw new AlreadyProcessedException();
		}
		if ($isEnd) {
			$notification->setParsedSubject($l10n->t('Der WerkPlus-Testzeitraum ist beendet.'));
			$notification->setParsedMessage($l10n->t('RechnungsWerk läuft im freien Umfang weiter, deine Daten bleiben erhalten.'));
		} else {
			// Zeitzone des Empfaengers, sonst zeigt die Glocke beim Testende kurz vor Mitternacht den Vortag.
			$timeZone = $this->timeZones->getTimeZone($trialEnd, $notification->getUser());
			$notification->setParsedSubject($l10n->t('Der WerkPlus-Testzeitraum endet am %s.', [
				$this->dates->formatDate($trialEnd, 'long', $timeZone, $l10n),
			]));
			$notification->setParsedMessage($l10n->t('Danach läuft RechnungsWerk im freien Umfang weiter, deine Daten bleiben erhalten.'));
		}
		$notification->setIcon($this->urlGenerator->getAbsoluteURL($this->urlGenerator->imagePath(Application::APP_ID, 'app-dark.svg')));
		$buy = $notification->createAction();
		$buy->setLabel('buy')
			->setParsedLabel($l10n->t('Jetzt kaufen'))
			->setLink(WerkPlusLinks::BUY, IAction::TYPE_WEB)
			->setPrimary(true);
		$notification->addParsedAction($buy);
		return $notification;
	}

	private function prepareWerkPlusEnd(INotification $notification, IL10N $l10n): INotification {
		if ($this->entitlement->tier() === 'werkplus') {
			throw new AlreadyProcessedException();
		}
		$features = implode(', ', array_values(array_intersect_key(self::featureLabels($l10n), array_flip(EntitlementService::GATED_FLAGS))));
		$notification->setParsedSubject($l10n->t('WerkPlus ist für diese Nextcloud nicht mehr aktiv. %s sind jetzt aus, deine gespeicherten Daten bleiben erhalten.', [$features]));
		$notification->setIcon($this->urlGenerator->getAbsoluteURL($this->urlGenerator->imagePath(Application::APP_ID, 'app-dark.svg')));
		$renew = $notification->createAction();
		$renew->setLabel('renew')
			->setParsedLabel($l10n->t('WerkPlus verlängern'))
			->setLink(WerkPlusLinks::BUY, IAction::TYPE_WEB)
			->setPrimary(true);
		$notification->addParsedAction($renew);
		return $notification;
	}

	/** @return array<string, string> literale t()-Aufrufe, damit die Extraktion die Texte findet */
	public static function featureLabels(IL10N $l10n): array {
		return [
			'api_keys' => $l10n->t('API-Schlüssel'),
			'rw_mcp' => $l10n->t('KI-Zugriff über MCP'),
			'sepa_export' => $l10n->t('SEPA-Lastschriften'),
			'rw_recurring' => $l10n->t('Serienrechnungen'),
		];
	}

	// Nach Kauf, naechster Stufe oder neuem Testzeitraum ist die Erinnerung ueberholt.
	private function isCurrent(string $stage, int $trialEnd): bool {
		$now = $this->timeFactory->getTime();
		$trialEndsAt = $this->entitlement->trialEndsAt();
		return match ($stage) {
			TrialNoticeService::STAGE_7D => $trialEndsAt === $trialEnd && $now < $trialEnd - 86400,
			TrialNoticeService::STAGE_1D => $trialEndsAt === $trialEnd && $now < $trialEnd,
			TrialNoticeService::STAGE_END => !($this->entitlement->tier() === 'werkplus' && $trialEndsAt === null),
			default => false,
		};
	}
}
