<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

use OCP\App\IAppManager;
use OCP\AppFramework\Http;
use OCP\AppFramework\Utility\ITimeFactory;
use OCP\ICache;
use OCP\ICacheFactory;
use OCP\IRequest;
use OCP\IURLGenerator;
use OCP\IUserManager;
use OCP\Security\Bruteforce\IThrottler;
use OCP\Security\Bruteforce\MaxDelayReached;
use Psr\Log\LoggerInterface;

/** Gültig entscheidet `oidc`; hier kommt hinzu, ob das Token für diesen Endpunkt und einen zugelassenen Client ist. */
class BearerAuthenticator {

	public const SCOPES = 'openid profile offline_access';

	private const MAX_FAILURES = 10;
	private const FAILURE_WINDOW = 600;

	private ICache $failures;

	public function __construct(
		private McpSettings $settings,
		private TokenValidator $validator,
		private McpApp $app,
		private IURLGenerator $urls,
		private IUserManager $users,
		private IAppManager $appManager,
		private ITimeFactory $time,
		ICacheFactory $cacheFactory,
		private LoggerInterface $logger,
		private McpKeyStore $keys,
		private IRequest $request,
		private IThrottler $throttler,
	) {
		$this->failures = $cacheFactory->createDistributed($app->appId() . '_mcp_authfail');
	}

	/**
	 * @throws McpAuthException
	 */
	public function authenticate(#[\SensitiveParameter] string $authorizationHeader): AuthenticatedCaller {
		if (!$this->settings->isEnabled()) {
			throw new McpAuthException(Http::STATUS_NOT_FOUND);
		}

		if (!preg_match('/^Bearer\s+(\S+)$/i', trim($authorizationHeader), $match)) {
			throw new McpAuthException(Http::STATUS_UNAUTHORIZED, $this->challenge(null));
		}
		$token = $match[1];

		if ($this->app instanceof McpCredentials && $this->keys->isKey($token)) {
			return $this->finish($this->authenticateKey($token));
		}

		// Was nie für uns ausgestellt sein kann, kostet weder einen oidc-Aufruf noch einen Fehlversuch.
		$claims = $this->accessTokenClaims($token);
		$clientId = $claims === null ? null : $this->boundClientId($claims);
		if ($clientId === null) {
			throw new McpAuthException(Http::STATUS_UNAUTHORIZED, $this->challenge('invalid_token'));
		}

		$failureKey = hash('sha256', $token);
		if ($this->tooManyFailures($failureKey)) {
			$this->rejected('zu viele Fehlversuche', $clientId);
			throw new McpAuthException(Http::STATUS_TOO_MANY_REQUESTS);
		}

		$userId = $this->validator->userIdFor($token);
		if ($userId === null || ($claims['sub'] ?? null) !== $userId) {
			$this->countFailure($failureKey);
			$this->rejected('Token ungueltig oder fremd', $clientId);
			throw new McpAuthException(Http::STATUS_UNAUTHORIZED, $this->challenge('invalid_token'));
		}

		$this->checkAccount($userId, $clientId);

		return $this->finish(new AuthenticatedCaller($userId, $clientId));
	}

	/**
	 * @throws McpAuthException
	 */
	private function authenticateKey(#[\SensitiveParameter] string $token): AuthenticatedCaller {
		// Geraten wird über die Brute-Force-Bremse von Nextcloud je Adresse gebremst.
		$action = $this->app->appId() . '_mcp_key';
		$address = $this->request->getRemoteAddress();
		try {
			$this->throttler->sleepDelayOrThrowOnMax($address, $action);
		} catch (MaxDelayReached) {
			$this->rejected('zu viele Fehlversuche', 'key');
			throw new McpAuthException(Http::STATUS_TOO_MANY_REQUESTS);
		}

		$key = $this->keys->resolve($token);
		if ($key === null) {
			$this->throttler->registerAttempt($action, $address);
			$this->rejected('Schluessel ungueltig', 'key');
			throw new McpAuthException(Http::STATUS_UNAUTHORIZED, $this->challenge('invalid_token'));
		}

		$clientId = AuthenticatedCaller::keyClientId($key->keyId);
		if ($key->expired) {
			// Ein echter, abgelaufener Schlüssel ist kein Ratversuch und zählt nicht für die Bremse.
			$this->rejected('Schluessel abgelaufen', $clientId, $key->userId);
			throw new McpAuthException(Http::STATUS_UNAUTHORIZED, $this->challenge('invalid_token'));
		}

		$this->checkAccount($key->userId, $clientId);

		return new AuthenticatedCaller($key->userId, $clientId, AuthenticatedCaller::VIA_KEY, $key->readOnly, $key->keyId);
	}

	private function tooManyFailures(string $failureKey): bool {
		return (int)$this->failures->get($failureKey) >= self::MAX_FAILURES;
	}

	private function countFailure(string $failureKey): void {
		$this->failures->set($failureKey, (int)$this->failures->get($failureKey) + 1, self::FAILURE_WINDOW);
	}

	/**
	 * @throws McpAuthException
	 */
	private function checkAccount(string $userId, string $clientId): void {
		// Für eine #[PublicPage] prüft Nextcloud die Gruppenfreigabe der App nicht, also hier wie im Browser.
		$user = $this->users->get($userId);
		if ($user === null || !$user->isEnabled() || !$this->appManager->isEnabledForUser($this->app->appId(), $user)) {
			$this->rejected('Konto gesperrt oder App nicht freigegeben', $clientId, $userId);
			throw new McpAuthException(Http::STATUS_UNAUTHORIZED, $this->challenge('invalid_token'));
		}

		$refusal = $this->app->refusal($userId);
		if ($refusal !== null) {
			$this->rejected($refusal, $clientId, $userId);
			throw new McpAuthException(Http::STATUS_FORBIDDEN);
		}
	}

	/**
	 * @throws McpAuthException
	 */
	private function finish(AuthenticatedCaller $caller): AuthenticatedCaller {
		// Sperre und „zuletzt benutzt“ nur, wenn die App McpCredentials mitbringt.
		if ($this->app instanceof McpCredentials) {
			$blocked = $this->keys->blockedReason($caller);
			if ($blocked !== null) {
				$this->rejected($blocked, $caller->clientId, $caller->userId);
				throw new McpAuthException(Http::STATUS_FORBIDDEN);
			}
			$this->keys->used($caller);
		}

		return $caller;
	}

	public function protectedResourceMetadataUrl(): string {
		return $this->urls->linkToRouteAbsolute($this->app->metadataRoute());
	}

	private function rejected(string $reason, string $clientId, ?string $userId = null): void {
		$this->logger->warning($this->app->displayName() . ' MCP: Anmeldung abgelehnt ({grund}), Client {client}, Konto {user}', [
			'app' => $this->app->appId(),
			'grund' => $reason,
			'client' => $clientId,
			'user' => $userId ?? '-',
		]);
	}

	// Signatur hat oidc geprüft; typ at+jwt, weil ID-Tokens auch an fremde Clients gehen.
	/** @return array<string, mixed>|null */
	private function accessTokenClaims(string $token): ?array {
		$parts = explode('.', $token);
		if (count($parts) !== 3) {
			return null;
		}
		$header = $this->decodeSegment($parts[0]);
		$payload = $this->decodeSegment($parts[1]);
		if ($header === null || $payload === null || ($header['typ'] ?? null) !== 'at+jwt') {
			return null;
		}

		return $payload;
	}

	/**
	 * @param array<string, mixed> $claims
	 */
	private function boundClientId(array $claims): ?string {
		$clientId = $claims['client_id'] ?? $claims['azp'] ?? null;
		if (!is_string($clientId) || !in_array($clientId, $this->settings->allowedClients(), true)) {
			return null;
		}

		$audience = $claims['aud'] ?? null;
		$audience = is_string($audience) ? [$audience] : (is_array($audience) ? $audience : []);
		if (!in_array($this->settings->resourceUrl(), $audience, true)) {
			return null;
		}

		if (!is_int($claims['exp'] ?? null) || $claims['exp'] <= $this->time->getTime()) {
			return null;
		}

		$scopes = is_string($claims['scope'] ?? null) ? explode(' ', $claims['scope']) : [];
		if (!in_array('openid', $scopes, true)) {
			return null;
		}

		return $clientId;
	}

	/**
	 * @return array<string, mixed>|null
	 */
	private function decodeSegment(string $segment): ?array {
		$json = base64_decode(strtr($segment, '-_', '+/'), true);
		if ($json === false) {
			return null;
		}
		try {
			$data = json_decode($json, true, 16, JSON_THROW_ON_ERROR);
		} catch (\JsonException) {
			return null;
		}

		return is_array($data) ? $data : null;
	}

	private function challenge(?string $error): string {
		$parts = ['resource_metadata="' . $this->protectedResourceMetadataUrl() . '"', 'scope="' . self::SCOPES . '"'];
		if ($error !== null) {
			$parts[] = 'error="' . $error . '"';
		}

		return 'Bearer ' . implode(', ', $parts);
	}
}
