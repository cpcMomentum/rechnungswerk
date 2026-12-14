<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * MCP-Kit aus nc-app-tooling: nur per nc-mcp-sync ändern, --check meldet jede Abweichung.
 */

namespace OCA\Rechnungswerk\Mcp\Core;

use OCP\App\IAppManager;

/** Zustandslos, nur JSON; bedient die Fassung 2026-07-28 und ältere Clients mit `initialize`-Handshake zugleich. */
class JsonRpcDispatcher {

	public const MODERN = '2026-07-28';
	public const LEGACY = ['2025-11-25', '2025-06-18'];

	public const PARSE_ERROR = -32700;
	public const INVALID_REQUEST = -32600;
	public const METHOD_NOT_FOUND = -32601;
	public const INVALID_PARAMS = -32602;
	public const INTERNAL_ERROR = -32603;
	public const RATE_LIMITED = -32000;
	public const HEADER_MISMATCH = -32020;
	public const UNSUPPORTED_VERSION = -32022;

	private const META_VERSION = 'io.modelcontextprotocol/protocolVersion';
	private const CACHEABLE = ['server/discover', 'tools/list'];

	public function __construct(
		private ToolRegistry $tools,
		private SchemaValidator $validator,
		private McpRateLimiter $rateLimiter,
		private IAppManager $appManager,
		private McpApp $app,
	) {
	}

	/**
	 * @param array{protocolVersion: string, method: string, name: string} $headers
	 *                                                                     die gespiegelten MCP-Header, leer wenn nicht gesendet
	 */
	public function dispatch(string $body, array $headers, AuthenticatedCaller $caller): McpResponse {
		try {
			$message = json_decode($body, true, 64, JSON_THROW_ON_ERROR);
		} catch (\JsonException) {
			return McpResponse::error(400, null, self::PARSE_ERROR, 'Parse error');
		}

		if (!is_array($message) || ($message !== [] && array_is_list($message))) {
			return McpResponse::error(400, null, self::INVALID_REQUEST, 'Invalid request: send exactly one JSON-RPC object, batches are not supported.');
		}
		$id = $message['id'] ?? null;
		$isNotification = !array_key_exists('id', $message);
		if (($message['jsonrpc'] ?? null) !== '2.0' || !is_string($message['method'] ?? null)
			|| (!$isNotification && !is_string($id) && !is_int($id))) {
			return McpResponse::error(400, is_string($id) || is_int($id) ? $id : null, self::INVALID_REQUEST, 'Invalid request');
		}
		$method = $message['method'];
		$params = $message['params'] ?? [];
		if (!is_array($params)) {
			return McpResponse::error(400, $id, self::INVALID_REQUEST, 'Invalid request: params must be an object.');
		}

		if ($isNotification) {
			// Benachrichtigungen (etwa notifications/initialized) werden angenommen und ignoriert.
			return new McpResponse(202, null);
		}

		if ($method === 'initialize') {
			return $this->initialize($id, $params);
		}

		$version = $headers['protocolVersion'];
		if (!in_array($version, $this->supportedVersions(), true)) {
			return McpResponse::error(400, $id, self::UNSUPPORTED_VERSION, 'Unsupported protocol version', [
				'supported' => $this->supportedVersions(),
				'requested' => $version === '' ? null : $version,
			]);
		}

		$modern = $version === self::MODERN;
		if ($modern) {
			$mismatch = $this->headerMismatch($method, $params, $headers);
			if ($mismatch !== null) {
				return McpResponse::error(400, $id, self::HEADER_MISMATCH, 'Header mismatch: ' . $mismatch);
			}
		}

		$response = match ($method) {
			'server/discover' => McpResponse::result($id, $this->discover()),
			'ping' => McpResponse::result($id, []),
			'tools/list' => McpResponse::result($id, ['tools' => $this->toolList($caller)]),
			'tools/call' => $this->callTool($id, $params, $caller),
			default => McpResponse::error($modern ? 404 : 200, $id, self::METHOD_NOT_FOUND, 'Method not found: ' . $method),
		};

		if ($modern && $response->status === 200 && isset($response->body['result'])) {
			$result = ['resultType' => 'complete'] + (array)$response->body['result'];
			if (in_array($method, self::CACHEABLE, true)) {
				// Antworten hängen von Konto und Admin-Schalter ab, darum nie über Konten hinweg cachen.
				$result += ['ttlMs' => 0, 'cacheScope' => 'private'];
			}

			return McpResponse::result($id, $result);
		}

		return $response;
	}

	/**
	 * @return list<string>
	 */
	public function supportedVersions(): array {
		return [self::MODERN, ...self::LEGACY];
	}

	/**
	 * @param array<mixed> $params
	 */
	private function initialize(mixed $id, array $params): McpResponse {
		$requested = $params['protocolVersion'] ?? null;
		$version = in_array($requested, self::LEGACY, true) ? $requested : self::LEGACY[0];

		return McpResponse::result($id, [
			'protocolVersion' => $version,
			'capabilities' => ['tools' => ['listChanged' => false]],
			'serverInfo' => $this->serverInfo(),
			'instructions' => $this->app->instructions(),
		]);
	}

	/**
	 * @return array<string, mixed>
	 */
	private function discover(): array {
		return [
			'supportedVersions' => $this->supportedVersions(),
			'capabilities' => ['tools' => ['listChanged' => false]],
			'_meta' => ['io.modelcontextprotocol/serverInfo' => $this->serverInfo()],
			'instructions' => $this->app->instructions(),
		];
	}

	/**
	 * @param array<mixed> $params
	 * @param array{protocolVersion: string, method: string, name: string} $headers
	 */
	private function headerMismatch(string $method, array $params, array $headers): ?string {
		$meta = is_array($params['_meta'] ?? null) ? $params['_meta'] : [];
		if (($meta[self::META_VERSION] ?? null) !== $headers['protocolVersion']) {
			return 'MCP-Protocol-Version header does not match params._meta["' . self::META_VERSION . '"].';
		}
		if ($headers['method'] !== $method) {
			return 'Mcp-Method header is missing or does not match the body method.';
		}
		if ($method === 'tools/call' && $this->decodeHeaderValue($headers['name']) !== ($params['name'] ?? null)) {
			return 'Mcp-Name header is missing or does not match params.name.';
		}

		return null;
	}

	/**
	 * Header-Werte außerhalb von ASCII kommen als `=?base64?…?=`.
	 */
	private function decodeHeaderValue(string $value): ?string {
		if (preg_match('/^=\?base64\?(.*)\?=$/', $value, $match)) {
			$decoded = base64_decode($match[1], true);

			return $decoded === false ? null : $decoded;
		}

		return $value === '' ? null : $value;
	}

	/**
	 * @return list<array<string, mixed>>
	 */
	private function toolList(AuthenticatedCaller $caller): array {
		$tools = array_values(array_filter(
			$this->tools->all(),
			static fn (Tool $tool): bool => !$caller->readOnly || self::isReadOnly($tool),
		));

		return array_map(static fn (Tool $tool): array => [
			'name' => $tool->name(),
			'title' => $tool->title(),
			'description' => $tool->description(),
			'inputSchema' => self::schemaForWire($tool->inputSchema()),
			'annotations' => $tool->annotations() + ['title' => $tool->title()],
		], $tools);
	}

	private static function isReadOnly(Tool $tool): bool {
		return ($tool->annotations()['readOnlyHint'] ?? false) === true;
	}

	/**
	 * @param array<mixed> $params
	 */
	private function callTool(mixed $id, array $params, AuthenticatedCaller $caller): McpResponse {
		$tool = is_string($params['name'] ?? null) ? $this->tools->get($params['name']) : null;
		if ($tool === null) {
			return McpResponse::error(200, $id, self::INVALID_PARAMS, 'Unknown tool: ' . (is_string($params['name'] ?? null) ? $params['name'] : ''));
		}
		$arguments = $params['arguments'] ?? [];
		if (!is_array($arguments) || ($arguments !== [] && array_is_list($arguments))) {
			return McpResponse::error(200, $id, self::INVALID_PARAMS, 'params.arguments must be an object.');
		}

		if ($caller->readOnly && !self::isReadOnly($tool)) {
			return McpResponse::result($id, ToolResult::error('This key is read-only. Ask the user to create a key with write access in the app settings.')->toArray());
		}

		if (!$this->rateLimiter->allowRead($caller)) {
			return McpResponse::error(429, $id, self::RATE_LIMITED, 'Rate limit exceeded. Try again later.');
		}

		$errors = $this->validator->validate($tool->inputSchema(), $arguments);
		$result = $errors !== []
			? ToolResult::error('Invalid arguments: ' . implode(' ', $errors))
			: $tool->call($caller, $arguments);

		return McpResponse::result($id, $result->toArray());
	}

	/**
	 * Leere `properties` müssen als JSON-Objekt hinaus, nicht als Liste, auch in `items`.
	 *
	 * @param array<string, mixed> $schema
	 * @return array<string, mixed>
	 */
	private static function schemaForWire(array $schema): array {
		if (isset($schema['properties'])) {
			$schema['properties'] = (object)array_map(
				static fn (array $property): array => self::schemaForWire($property),
				$schema['properties'],
			);
		}
		if (isset($schema['items']) && is_array($schema['items'])) {
			$schema['items'] = self::schemaForWire($schema['items']);
		}

		return $schema;
	}

	/**
	 * @return array{name: string, title: string, version: string}
	 */
	private function serverInfo(): array {
		return [
			'name' => $this->app->appId(),
			'title' => $this->app->displayName(),
			'version' => $this->appManager->getAppVersion($this->app->appId()),
		];
	}

}
