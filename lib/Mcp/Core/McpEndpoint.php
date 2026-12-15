<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

use OCP\AppFramework\Http;
use Psr\Log\LoggerInterface;

/** Ablauf hinter `POST /mcp`; der App-Controller braucht #[PublicPage], #[NoCSRFRequired] und #[AnonRateLimit]. */
class McpEndpoint {

	public function __construct(
		private McpSettings $settings,
		private McpApp $app,
		private BearerAuthenticator $authenticator,
		private JsonRpcDispatcher $dispatcher,
		private RequestBody $body,
		private LoggerInterface $logger,
	) {
	}

	/**
	 * @param array{protocolVersion: string, method: string, name: string} $mcpHeaders
	 */
	public function handle(#[\SensitiveParameter] string $authorization, string $origin, array $mcpHeaders): EndpointResponse {
		try {
			return $this->process($authorization, $origin, $mcpHeaders);
		} catch (\Throwable $e) {
			$this->logger->error($this->app->displayName() . ' MCP request failed', ['exception' => $e, 'app' => $this->app->appId()]);

			return EndpointResponse::fromMcp(McpResponse::error(500, null, JsonRpcDispatcher::INTERNAL_ERROR, 'Internal error'));
		}
	}

	/**
	 * @param array{protocolVersion: string, method: string, name: string} $mcpHeaders
	 */
	private function process(#[\SensitiveParameter] string $authorization, string $origin, array $mcpHeaders): EndpointResponse {
		if (!$this->settings->isEnabled()) {
			return new EndpointResponse(Http::STATUS_NOT_FOUND, []);
		}
		if (!$this->settings->originAllowed($origin)) {
			return $this->error(Http::STATUS_FORBIDDEN, 'Origin not allowed');
		}

		try {
			$caller = $this->authenticator->authenticate($authorization);
		} catch (McpAuthException $e) {
			return new EndpointResponse($e->status, [], $e->challenge === null ? [] : ['WWW-Authenticate' => $e->challenge]);
		}
		// Nach der Anmeldung, damit Unangemeldete nichts über die Lizenz erfahren und Claude den Grund anzeigt.
		if (!$this->app->licensed()) {
			return $this->error(Http::STATUS_FORBIDDEN, $this->app->licenseMessage());
		}

		$body = $this->body->declaredTooLarge() ? null : $this->body->read();
		if ($body === null) {
			return $this->error(Http::STATUS_REQUEST_ENTITY_TOO_LARGE, 'Request body too large');
		}

		return EndpointResponse::fromMcp($this->dispatcher->dispatch($body, $mcpHeaders, $caller));
	}

	/** GET und DELETE gehören zu älteren Revisionen (SSE-Strom, Sitzungsende) und gibt es hier nicht. */
	public function methodNotAllowed(): EndpointResponse {
		if (!$this->settings->isEnabled()) {
			return new EndpointResponse(Http::STATUS_NOT_FOUND, []);
		}

		return new EndpointResponse(Http::STATUS_METHOD_NOT_ALLOWED, [], ['Allow' => 'POST']);
	}

	private function error(int $status, string $message): EndpointResponse {
		return EndpointResponse::fromMcp(McpResponse::error($status, null, JsonRpcDispatcher::INVALID_REQUEST, $message));
	}
}
