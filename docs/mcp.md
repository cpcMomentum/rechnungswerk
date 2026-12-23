# RechnungsWerk: KI-Zugriff über MCP

KI-Werkzeuge (Claude Code, Cursor, VS Code, claude.ai) können RechnungsWerk als MCP-Server nutzen.
Die Anmeldung läuft entweder mit einem persönlichen Schlüssel oder per OAuth (oidc, nur für
claude.ai nötig), jeweils als die Nextcloud-Person. Die KI sieht und darf genau das, was diese
Person in RechnungsWerk sieht und darf. Der Zugang ist Teil von WerkPlus (Flag `rw_mcp`). Ohne
Lizenz weist der Endpunkt jede Anfrage ab, die Einstellungen bleiben gespeichert.

## Werkzeuge

Lesen:

- `list_invoices`, `get_invoice`, `list_open_items`
- `list_customers`, `get_customer` (ohne Bankdaten)
- `list_products`
- `list_invoice_attachments`: Anhänge einer Rechnung oder Stornorechnung mit Name, Größe und Typ, dazu
  die Grenzen für das Hochladen

Schreiben:

- `create_customer`: einen Kunden mit Name, eigener Kundennummer, Adresse, Land, E-Mail, UStIdNr und
  Zahlungsziel anlegen. Die Kundennummer wird beim Anlegen und Ändern ohne Beachtung von Groß- und
  Kleinschreibung geprüft. Bei einer Dublette nennt der Fehler normalerweise die vorhandene Kunden-ID
  und `CUSTOMER_NUMBER_EXISTS`. Bankdaten,
  Notizen und Standard-Steuersätze können über MCP nicht gesetzt werden. Fehlende E-Mail oder unvollständige
  Anschrift werden als `NO_EMAIL` beziehungsweise `ADDRESS_INCOMPLETE` gemeldet, ohne das Anlegen zu stoppen.
- `create_invoice_draft`, `update_invoice_draft`: Entwürfe anlegen und ändern. Beträge mit Punkt
  als Dezimaltrenner, Steuersatz in Prozent.
- `commit_invoice`: Entwurf festschreiben (endgültige Nummer, danach unveränderbar).
- `cancel_invoice`: festgeschriebene Rechnung stornieren.
- `send_invoice`: Rechnung per E-Mail an die Empfängeradresse versenden, die auf der Rechnung
  steht. Eine andere Adresse kann die KI nicht wählen; dafür gibt es den Versand in RechnungsWerk.
  Die KI muss `confirm_send` ausdrücklich setzen. Auf Entwürfen kann die KI die Empfängeradresse
  setzen; vor dem Festschreiben sollte die Person sie daher prüfen. Alle in RechnungsWerk an dem
  Beleg hinterlegten Anhänge („Anhänge für den Kundenversand") gehen automatisch mit. Ist ein Anhang
  nicht lesbar, wird nichts versendet. Die Antwort nennt die mitgesendeten Anhänge
  (`attachments` mit den Namen, `attachment_count` mit der Anzahl; ohne Anhänge leer bzw. 0).
- `mark_invoice_paid`: Zahlungseingang erfassen.
- `upload_invoice_attachment`: eine Datei als Anhang an eine Rechnung oder Stornorechnung hängen
  (Dateiname und Inhalt als Base64, auch mit Zeilenumbrüchen). Es gelten dieselben Regeln wie in der
  Oberfläche: je Datei höchstens 10 MB (10 485 760 Byte), höchstens 10 Anhänge und 20 MB je Beleg, nur
  die erlaubten Dateitypen, Office-Dateien ohne Makros, kein zweiter Anhang mit gleichem Namen (ohne
  Rücksicht auf Groß- und Kleinschreibung). Die KI soll der Person nach dem Hochladen sagen, dass die
  Datei ab jetzt bei jedem Versand der Rechnung mitgeht.
- `attach_invoice_attachment_from_files`: eine Datei aus den eigenen Nextcloud-Dateien der Person an
  eine Rechnung oder Stornorechnung hängen, per Pfad relativ zu den eigenen Dateien (etwa
  `Dokumente/Leistungsnachweis.pdf`). Für Dateien, die schon in Nextcloud liegen, ist das der bequemere
  Weg: Die KI muss die Datei nicht als Base64 mitschicken. RechnungsWerk legt eine Kopie an, die Datei in
  den Nextcloud-Dateien bleibt unverändert. Es gelten dieselben Regeln wie beim Hochladen (10 MB je Datei,
  10 Anhänge und 20 MB je Beleg, Dateitypen, Makros, Namen). Pfade außerhalb der eigenen Dateien (`..`)
  und Dateien aus Freigaben anderer Personen sind nicht möglich, weil dort Download-Sperren gelten können;
  solche Dateien kopiert die Person vorher in ihre eigenen Dateien. Lässt sich die Datei nicht anhängen
  (sie fehlt, ist gesperrt, liegt in einer fremden Freigabe oder der Pfad ist nicht erlaubt), kommt immer
  dieselbe Meldung mit `SOURCE_FILE_NOT_FOUND`. Die KI soll nur Dateien anhängen, die die Person ausdrücklich
  genannt hat, und danach sagen, dass die Datei bei jedem Versand mitgeht.
- `remove_invoice_attachment`: einen Anhang einer Rechnung oder Stornorechnung entfernen, mit dem
  genauen Namen aus `list_invoice_attachments`. Das Entfernen lässt sich nicht rückgängig machen; die KI
  soll es nur auf Wunsch oder nach Zustimmung der Person tun. Ein unbekannter Name ergibt den Fehler
  `ATTACHMENT_NOT_FOUND`.

Belege löschen, Kunden ändern oder löschen, Produkte anlegen oder ändern, Angebote samt ihren Anhängen,
Einstellungen und Berechtigungen gibt es über MCP nicht. Kunden können mit `create_customer` angelegt werden.

## Fehlercodes

Fehler aus der Fachlogik von RechnungsWerk nennen am Ende der Meldung einen Fehlercode, zum Beispiel:

```text
Ein Anhang mit diesem Namen ist bereits vorhanden. Bitte den vorhandenen zuerst entfernen. (error code: ATTACHMENT_EXISTS)
```

Fehlt der Code an der Fehlerstelle, steht der allgemeine ein: `VALIDATION_FAILED` für ungültige
Eingaben, `INVOICE_STATE_INVALID` für einen unpassenden Belegzustand. Eine bereits vergebene Kundennummer
verwendet `CUSTOMER_NUMBER_EXISTS`. Die Meldung „Not found. The item
does not exist or is not visible to you." bleibt ohne Code und ist für fehlende, fremde und
Angebots-IDs gleich. Hinweise der Werkzeuge selbst (fehlende Bestätigung, ungültige Eingabeform,
Stundengrenze, Nur-Lese-Schlüssel) haben keinen Code. Der Code steht im Text, weil der geteilte MCP-Kern
Fehlern keinen strukturierten Inhalt mitgibt. Die Anhang-Codes (`ATTACHMENT_EXISTS`,
`ATTACHMENT_LIMIT_REACHED`, `ATTACHMENT_TOO_LARGE`, `ATTACHMENT_TYPE_NOT_ALLOWED`, `ATTACHMENT_NOT_FOUND`,
`SOURCE_FILE_NOT_FOUND`) gibt es so nur hier; die REST-Schnittstelle mit API-Schlüssel kennt keine
Anhänge. Die übrigen Codes erklärt `docs/api.md` im Abschnitt „Fehler“. Verzweigen sollte ein Client nur
über den Code; der Text folgt der Sprache und kann sich ändern.

## Einrichten mit Schlüssel

Der einfache Weg für Claude Code, Cursor und VS Code, ohne oidc.

1. Als Admin in RechnungsWerk unter **Verwaltung › KI-Zugriff über MCP** den Endpunkt
   einschalten. Die Endpunkt-URL wird dabei automatisch eingetragen. Dort steht auch, wie viele
   Tage ein Schlüssel gilt (Standard 90) und welche Zugriffe es gibt. Eine Sperre gilt für die ganze
   Person: für alle ihre Schlüssel und verbundenen Werkzeuge, auch für später angelegte.
2. Jede Person mit Zugriff auf RechnungsWerk legt unter **Einstellungen › KI-Zugriff** einen
   Schlüssel an (nur lesend oder mit Schreibrecht, höchstens 5 gültige). Er beginnt mit `rwmcp_`
   und wird nur einmal angezeigt.
3. Das Werkzeug verbinden:

```bash
URL="https://cloud.example.com/apps/rechnungswerk/mcp"   # mit /index.php, falls die Instanz keine Pretty-URLs hat
claude mcp add --transport http rechnungswerk "$URL" --header "Authorization: Bearer rwmcp_…"
```

```json
// Cursor: ~/.cursor/mcp.json
{ "mcpServers": { "rechnungswerk": { "url": "<URL>", "headers": { "Authorization": "Bearer rwmcp_…" } } } }
```

Der Schlüssel handelt mit den Rechten der Person. Wer den Zugriff auf RechnungsWerk verliert, kommt
nicht mehr durch, kann seine Schlüssel aber weiter auf der Seite „Kein Zugriff“ ansehen und widerrufen. Beim Löschen eines Kontos verschwinden seine Schlüssel.
Für Schlüssel gibt es keine Fehlversuchsbremse; ein Widerruf hebt eine Sperre der Person nicht auf.

## Einrichten mit oidc (claude.ai)

Nur nötig, wenn Personen sich aus claude.ai (Web, Desktop, Mobil) verbinden sollen; oidc bleibt
dafür eine Option neben den Schlüsseln. Voraussetzungen: die App **OpenID Connect Provider**
(`oidc`) ab 2.5, ein verteilter Cache (`memcache.distributed`) und für das Protokoll die App
**Auditing / Logging** (`admin_audit`). Die Bearer-Prüfung von `user_oidc`
(`oidc_provider_bearer_validation`) bleibt aus.

```bash
URL="https://cloud.example.com/apps/rechnungswerk/mcp"   # mit /index.php, falls die Instanz keine Pretty-URLs hat
occ config:app:set rechnungswerk mcp_resource_url --value="$URL"
occ config:app:set oidc refresh_expire_time --value=2592000

# claude.ai, Desktop, Mobil
occ oidc:create "Claude RechnungsWerk" https://claude.ai/api/mcp/auth_callback \
  -t confidential --token_type=jwt \
  --allowed_scopes="openid profile offline_access" --resource_url="$URL"
# Claude Code
occ oidc:create "Claude Code RechnungsWerk" "http://localhost:*/callback" "http://127.0.0.1:*/callback" \
  -t public --token_type=jwt \
  --allowed_scopes="openid profile offline_access" --resource_url="$URL"

occ config:app:set rechnungswerk mcp_allowed_clients --value="<client-id-1>,<client-id-2>"
```

Danach in RechnungsWerk unter **Verwaltung › KI-Zugriff über MCP** den Endpunkt einschalten.
Fehlt noch etwas, steht es dort und in den Nextcloud-Verwaltungseinstellungen unter **Übersicht**.

In Claude Code:

```bash
claude mcp add --transport http rechnungswerk "$URL" --client-id <client-id-2>
```

In claude.ai: Einstellungen › Connectors › Custom Connector, URL wie oben, unter „Erweitert“
Client-ID und Client-Secret des ersten Clients.

## Protokoll und Grenzen

Verbinden kann jedes aktive Konto mit Zugriff auf RechnungsWerk. Jede Änderung über MCP steht im
Audit-Log als `RechnungsWerk MCP: <werkzeug> by <konto> on invoice|customer <id> via client <client-id>`,
ohne Inhalte. In der Belegchronik von RechnungsWerk erscheint die Person, nicht der Schlüssel.

Grenzen je Person und Stunde: 1200 Lesezugriffe, 60 Änderungen an Kunden, Entwürfen, Zahlungen und Anhängen
(hochladen, aus den Dateien anhängen und entfernen), 20 Festschreibungen oder Stornos, 20 E-Mail-Versände.

Eine einzelne MCP-Anfrage darf höchstens 16 MiB groß sein, damit ein Anhang von 10 MB auch als
umgebrochenes Base64 hineinpasst. Größere Anfragen weist der Endpunkt mit `413` ab. Davor begrenzen
Webserver und PHP die Anfragegröße; damit Anhänge bis 10 MB über MCP ankommen, müssen `post_max_size`,
`client_max_body_size` (nginx), `LimitRequestBody` (Apache) und ein vorgeschalteter Proxy mindestens
16 MiB zulassen. Ein `413` des Webservers kommt beim Client ohne JSON-RPC-Fehler an. Eine Anfrage dieser
Größe belegt auf dem Server kurz grob 70 bis 80 MB Arbeitsspeicher.

## Für Entwickler

Der MCP-Kern unter `lib/Mcp/Core/` kommt aus
[nc-app-tooling](https://github.com/cpcMomentum/nc-app-tooling) und wird nur mit
`npm run mcp:sync` erneuert; die CI prüft das mit `npm run mcp:check`.
