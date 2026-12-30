<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Notification;

use OCA\Rechnungswerk\AppInfo\Application;
use OCA\Rechnungswerk\Db\RecurringRun;
use OCA\Rechnungswerk\Exception\ErrorCode;
use OCA\Rechnungswerk\Service\CompanyChoice;
use OCA\Rechnungswerk\Service\EntitlementService;
use OCA\Rechnungswerk\Service\OrderService;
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
	public const SUBJECT_RECURRING_SUMMARY = 'recurring_summary';
	public const SUBJECT_RECURRING_INVOICE_FAILED = 'recurring_invoice_failed';
	public const SUBJECT_RECURRING_DIRECT_DEBIT_RESET = 'recurring_direct_debit_reset';
	public const SUBJECT_RECURRING_KEY_REVOKED = 'recurring_key_revoked';
	public const SUBJECT_RECURRING_FAILED = 'recurring_failed';
	public const SUBJECT_RECURRING_PAUSED = 'recurring_paused';
	private const RECURRING_SUBJECTS = [
		self::SUBJECT_RECURRING_SUMMARY,
		self::SUBJECT_RECURRING_INVOICE_FAILED,
		self::SUBJECT_RECURRING_DIRECT_DEBIT_RESET,
		self::SUBJECT_RECURRING_KEY_REVOKED,
		self::SUBJECT_RECURRING_FAILED,
		self::SUBJECT_RECURRING_PAUSED,
	];
	public const OBJECT_RECURRING_SUMMARY = 'recurring_summary';
	public const OBJECT_RECURRING_INVOICE = 'recurring_invoice';
	public const OBJECT_RECURRING = 'recurring';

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
		if (in_array($notification->getSubject(), self::RECURRING_SUBJECTS, true)) {
			return $this->prepareRecurring($notification, $l10n);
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

	private function prepareRecurring(INotification $notification, IL10N $l10n): INotification {
		$params = $notification->getSubjectParameters();
		$name = (string)($params['name'] ?? '');
		$path = '/recurring/' . (int)($params['recurringId'] ?? 0);
		switch ($notification->getSubject()) {
			case self::SUBJECT_RECURRING_SUMMARY:
				$drafts = (int)($params['drafts'] ?? 0);
				$committed = (int)($params['committed'] ?? 0);
				$path = $drafts + $committed === 1 ? '/invoices/' . (int)($params['invoiceId'] ?? 0) : '/invoices';
				$notification->setParsedSubject(match (true) {
					$drafts > 0 && $committed > 0 => $l10n->t('Rechnungen aus Serien: %1$s als Entwurf, %2$s festgeschrieben.', [(string)$drafts, (string)$committed]),
					$committed === 1 => $l10n->t('Eine Rechnung aus einer Serie wurde festgeschrieben.'),
					$committed > 1 => $l10n->t('%s Rechnungen aus Serien wurden festgeschrieben.', [(string)$committed]),
					$drafts === 1 => $l10n->t('Ein neuer Rechnungsentwurf aus einer Serie liegt bereit.'),
					default => $l10n->t('%s neue Rechnungsentwürfe aus Serien liegen bereit.', [(string)$drafts]),
				});
				$notification->setParsedMessage($this->summaryDetails($params, $l10n));
				break;
			case self::SUBJECT_RECURRING_INVOICE_FAILED:
				$path = '/invoices/' . (int)($params['invoiceId'] ?? 0);
				$date = $this->calendarDay((string)($params['runDate'] ?? ''), $l10n);
				if (($params['status'] ?? '') === RecurringRun::STATUS_COMMITTED) {
					$notification->setParsedSubject($l10n->t('Serie „%1$s“, Termin %2$s: Die Rechnung ist festgeschrieben, danach brach der Lauf ab.', [$name, $date]));
					$notification->setParsedMessage($l10n->t('Bitte prüfen, ob sie an DATEV übergeben und abgelegt wurde.'));
					break;
				}
				$notification->setParsedSubject(($params['status'] ?? '') === RecurringRun::STATUS_SEND_FAILED
					? $l10n->t('Serie „%1$s“, Termin %2$s: Die Rechnung wurde nicht automatisch versendet.', [$name, $date])
					: $l10n->t('Serie „%1$s“, Termin %2$s: Die Rechnung wurde nicht automatisch festgeschrieben.', [$name, $date]));
				$notification->setParsedMessage($this->failureReason($params, $l10n));
				break;
			case self::SUBJECT_RECURRING_DIRECT_DEBIT_RESET:
				$path = '/invoices/' . (int)($params['invoiceId'] ?? 0);
				$notification->setParsedSubject($l10n->t('Serie „%1$s“, Termin %2$s: Die Rechnung entstand ohne Lastschrift.', [
					$name, $this->calendarDay((string)($params['runDate'] ?? ''), $l10n),
				]));
				$notification->setParsedMessage($l10n->t('Das Mandat ist nicht mehr verwendbar oder Lastschriften sind nicht freigeschaltet. Die Rechnung liegt als Entwurf mit Zahlungsart Überweisung bereit.'));
				break;
			case self::SUBJECT_RECURRING_KEY_REVOKED:
				$path = '/invoices/' . (int)($params['invoiceId'] ?? 0);
				$notification->setParsedSubject($l10n->t('Serie „%1$s“, Termin %2$s: Die Rechnung blieb ein Entwurf.', [
					$name, $this->calendarDay((string)($params['runDate'] ?? ''), $l10n),
				]));
				$notification->setParsedMessage($l10n->t('Der API-Schlüssel der Serie ist widerrufen. Wer die Serie in RechnungsWerk prüft und speichert, schaltet das automatische Festschreiben wieder ein.'));
				break;
			case self::SUBJECT_RECURRING_FAILED:
				$notification->setParsedSubject($l10n->t('Serie „%1$s“, Termin %2$s: Der Entwurf konnte nicht angelegt werden.', [
					$name, $this->calendarDay((string)($params['runDate'] ?? ''), $l10n),
				]));
				$notification->setParsedMessage(trim(($params['reason'] ?? '') . ' '
					. $l10n->t('RechnungsWerk versucht es stündlich erneut. Bleibt der Fehler, prüfe bitte die Vorlage der Serie.')));
				break;
			default:
				$notification->setParsedSubject($l10n->t('Die Serie „%s“ wurde angehalten.', [$name]));
				$notification->setParsedMessage($l10n->t('Die zuständige Person hat keinen Zugriff mehr auf RechnungsWerk. Wer die Serie fortsetzt, übernimmt sie.'));
		}
		$notification->setIcon($this->urlGenerator->getAbsoluteURL($this->urlGenerator->imagePath(Application::APP_ID, 'app-dark.svg')));
		$notification->setLink($this->urlGenerator->linkToRouteAbsolute(Application::APP_ID . '.page.index') . '#' . $path);
		return $notification;
	}

	/** @param array<string, int|string> $params */
	private function summaryDetails(array $params, IL10N $l10n): string {
		$parts = [];
		if ((int)($params['drafts'] ?? 0) > 0) {
			$parts[] = $l10n->t('Entwürfe bitte prüfen und festschreiben.');
		}
		if ((int)($params['caughtUp'] ?? 0) > 0) {
			$parts[] = $l10n->t('Nachgeholte Termine bleiben immer Entwürfe, auch bei automatischem Festschreiben.');
		}
		if ((int)($params['sent'] ?? 0) > 0) {
			$parts[] = $l10n->t('An Kunden gesendet: %s.', [(string)$params['sent']]);
		}
		if ((int)($params['handoverFailed'] ?? 0) > 0) {
			$parts[] = $l10n->t('DATEV-Übergabe oder Ablage gescheitert: %s.', [(string)$params['handoverFailed']]);
		}
		return implode(' ', $parts);
	}

	/** @param array<string, int|string> $params */
	private function failureReason(array $params, IL10N $l10n): string {
		$reason = (string)($params['reason'] ?? '');
		return match ($params['errorCode'] ?? '') {
			ErrorCode::RECURRING_SEND_UNCLEAR => $l10n->t('Der Lauf brach beim Versand ab. Ob die E-Mail hinausging, ist unklar. Bitte vor einem erneuten Senden prüfen.'),
			ErrorCode::RECURRING_INTERRUPTED => $l10n->t('Der Lauf brach vorher ab und wird nicht wiederholt. Bitte von Hand abschließen.'),
			default => $reason !== '' ? $reason : $l10n->t('Technischer Fehler, Einzelheiten stehen im Nextcloud-Protokoll. Bitte von Hand abschließen.'),
		};
	}

	private function calendarDay(string $day, IL10N $l10n): string {
		$date = \DateTime::createFromFormat('!Y-m-d', $day, new \DateTimeZone('UTC'));
		return $date === false ? $day : $this->dates->formatDate($date->getTimestamp(), 'medium', new \DateTimeZone('UTC'), $l10n);
	}

	/** @return array<string, string> literale t()-Aufrufe, damit die Extraktion die Texte findet */
	public static function featureLabels(IL10N $l10n): array {
		return [
			'api_keys' => $l10n->t('API-Schlüssel'),
			'rw_mcp' => $l10n->t('KI-Zugriff über MCP'),
			'sepa_export' => $l10n->t('SEPA-Lastschriften'),
			'rw_recurring' => $l10n->t('Serienrechnungen'),
			OrderService::FLAG => $l10n->t('Abschlagsrechnungen'),
			CompanyChoice::FLAG => $l10n->t('weitere Firmen'),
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
