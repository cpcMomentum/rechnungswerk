# RechnungsWerk: Rechnungs-API für Maschinenklienten

Diese Seite beschreibt, was ein Klient wissen muss, der Rechnungen ohne Oberfläche anlegt. Sie nennt vor allem
die Stellen, an denen die API etwas anderes tut, als ein Feldname vermuten lässt.

## Zugang

- Basis: `https://<instanz>/apps/rechnungswerk/api/v1`
- Anmeldung: `Authorization: Bearer rwrk_…` mit einem API-Schlüssel. API-Schlüssel setzen eine aktive WerkPlus-Lizenz
  voraus.
- Jeder Aufruf braucht zusätzlich den Kopf `OCS-APIRequest: true`. Ohne ihn antwortet Nextcloud mit
  `412 CSRF check failed`, noch bevor die API den Schlüssel prüft.
- Jeder Schlüssel trägt Rechte (Scopes). Fehlt das Recht für einen Aufruf, antwortet die API mit `403` und
  `SCOPE_MISSING`.

| Aufruf | Zweck | Scope |
|---|---|---|
| `GET /invoices` | Rechnungen auflisten | `invoices:read` |
| `GET /invoices/{id}` | eine Rechnung lesen | `invoices:read` |
| `POST /invoices` | Entwurf anlegen | `invoices:create` |
| `DELETE /invoices/{id}` | eigenen Entwurf löschen | `invoices:delete` |
| `POST /invoices/{id}/commit` | festschreiben | `invoices:commit` |
| `GET /invoices/{id}/pdf` | festgeschriebenen Beleg abholen | `invoices:pdf` |
| `POST /invoices/{id}/send` | an den Kunden versenden | `invoices:send` |
| `POST /invoices/{id}/datev` | Beleg an DATEV nachsenden | `invoices:send` |
| `POST /invoices/{id}/pay` | Zahlungseingang melden | `invoices:pay` |
| `POST /invoices/{id}/cancel` | stornieren | `invoices:cancel` |

Ändern (`PATCH`), Duplizieren und „unbezahlt“ sind der Oberfläche vorbehalten.

## Beträge kommen als deutscher Text

`items[].unitPriceInput` und `items[].quantity` werden so gelesen, wie ein Mensch sie in das Feld tippt:
**Das Komma trennt die Nachkommastellen, der Punkt gruppiert Tausender in Dreiergruppen.**

| Gesendet | Ergebnis |
|---|---|
| `"149,00"` | 149,00 € |
| `"149"` | 149,00 € |
| `"1.234,56"` | 1.234,56 € |
| `"149.00"` | `400` mit `NUMBER_FORMAT_INVALID`: `00` ist keine Dreiergruppe |
| `"1.200"` | **1.200,00 €**, nicht 1,20 € |

Die letzte Zeile ist die teure: Ein `number_format()` mit Punkt als Dezimaltrenner macht die Rechnung um den
Faktor 1000 falsch. Ist sie festgeschrieben und versendet, hilft nur noch ein Storno. Beträge deshalb immer mit
Komma formatieren. Erlaubt sind bis zu 4 Nachkommastellen beim Preis und 3 bei der Menge.

## Kleinunternehmer: der Steuersatz wird überschrieben

Ist die Instanz als Kleinunternehmer (§ 19 UStG) eingerichtet, setzt die API den Steuersatz jeder Position auf 0,
gleich welcher `items[].taxRateBp` gesendet wurde. Die Rechnung entsteht dann ohne Umsatzsteuer.

Die Antwort auf `POST /invoices` meldet das im Feld `warnings`:

```json
{ "id": 42, "totalCents": 14900, "warnings": ["TAX_RATE_OVERRIDDEN_SMALL_BUSINESS"] }
```

`warnings` ist beim Anlegen immer vorhanden und ohne Hinweis leer. Mögliche Werte:
`TAX_RATE_OVERRIDDEN_SMALL_BUSINESS` und `IDEMPOTENT_REPLAY` (siehe unten). Ein Klient, der Umsatzsteuer erwartet, sollte
bei diesem Hinweis abbrechen, statt festzuschreiben.

## Rechnungen suchen

`GET /invoices` liefert ohne Parameter den ganzen Bestand, neueste zuerst. Eingrenzen lässt er sich so:

| Parameter | Bedeutung |
|---|---|
| `referenceNumber` | Suche nach der Referenz des Verkäufers (BT-14), etwa der eigenen Vorgangsnummer, ganzer Wert |
| `orderNumber` | Suche nach der Bestellreferenz des Käufers (BT-13), ganzer Wert |
| `status` | `draft`, `committed` oder `cancelled` |
| `from`, `to` | Rechnungsdatum von/bis, `JJJJ-MM-TT`, jeweils einschließlich |
| `limit`, `offset` | Ausschnitt; `limit` ab 1, `offset` ab 0. Mehr als 500 je Aufruf gibt es nicht: ein größeres `limit` wird ohne Fehler auf 500 gekürzt |

- Kein Treffer ergibt eine leere Liste, kein `404`.
- Unbekannte Parameter werden ignoriert.
- Ein unlesbarer Wert eines bekannten Parameters ergibt `400` mit `VALIDATION_FAILED`.
- Entwürfe haben noch kein Rechnungsdatum und fallen bei `from`/`to` heraus.
- Ob Groß- und Kleinschreibung bei `referenceNumber` und `orderNumber` zählt, hängt von der Datenbank ab (MySQL unterscheidet meist nicht).
- Mehrere Parameter gelten zusammen: `?referenceNumber=A&orderNumber=B` findet nur Rechnungen, die beides tragen.

## Doppeltes Anlegen vermeiden

Geht die Antwort auf `POST /invoices` in einer Zeitüberschreitung verloren, weiß der Klient nicht, ob die
Rechnung entstanden ist. Dafür gibt es den Kopf `Idempotency-Key`:

```
POST /invoices
Idempotency-Key: bestellung-4711
```

- Kommt derselbe Schlüssel erneut, legt die API nichts an und antwortet mit der schon angelegten Rechnung:
  gleicher Status `201`, gleiche `id`. Die Wiederholung ist an `"warnings": ["IDEMPOTENT_REPLAY"]` zu erkennen.
- Der Schlüssel ist frei wählbar (höchstens 255 Zeichen), etwa die eigene Vorgangsnummer.
- Er gilt je API-Schlüssel. Zwei Klienten mit demselben Wert treffen nie dieselbe Rechnung.
- Die Antwort zeigt den **aktuellen** Stand der Rechnung, samt späterer Änderungen in der Oberfläche. Wurde sie
  inzwischen festgeschrieben oder storniert, ist sie es auch in der Antwort. Der mitgeschickte Inhalt wird beim
  Wiederholen nicht mit dem ursprünglichen verglichen.
- Ein Schlüssel verfällt nicht. Wer eine stornierte Rechnung neu ausstellen will, braucht einen neuen Schlüssel.
  Die bloße Bestellnummer taugt deshalb nur, solange es je Bestellung genau eine Rechnung gibt; sonst einen Zähler
  anhängen (`bestellung-4711-2`).
- Auch eine Wiederholung muss gültig sein: ein unlesbarer Betrag ergibt `400`, nicht die alte Rechnung.
- Wurde der Entwurf inzwischen gelöscht, ist der Schlüssel wieder frei.
- Ohne den Kopf legt jeder Aufruf eine neue Rechnung an.

Wer keinen Schlüssel mitschickt, sucht nach einer Zeitüberschreitung zuerst mit `?referenceNumber=…` und legt nur
dann erneut an, wenn die Liste leer ist.

## Versand an den Kunden

`POST /invoices/{id}/send` hängt neben dem festgeschriebenen Beleg alle Anhänge an, die in RechnungsWerk an dem
Beleg hinterlegt sind (höchstens 10, zusammen höchstens 20 MB; verwaltet wird die Ablage in der Oberfläche unter
„Anhänge für den Kundenversand"). Das gilt für jeden Versand, auch mit API-Schlüssel.

Die Antwort nennt die Namen der mitgesendeten Anhänge (alphabetisch sortiert; der Beleg selbst steht nicht in der
Liste):

```json
{ "sent": true, "attachments": ["Leistungsnachweis.pdf"] }
```

Heißt ein Anhang wie der Beleg selbst, steht er in der Liste mit dem Präfix `Anlage-` drin; ohne Anhänge ist sie
leer. Anhänge lassen sich in der Oberfläche anlegen und löschen, über MCP (`docs/mcp.md`) bei Rechnungen anlegen,
auflisten und entfernen, mit API-Schlüssel weder lesen noch schreiben. `POST /invoices/{id}/datev` sendet nie
Anhänge, nur den Beleg.

Ist ein hinterlegter Anhang nicht lesbar, wird nichts versendet: `500` mit `MAIL_SEND_FAILED` und dem Text
„Ein Anhang konnte nicht gelesen werden. Es wurde nichts versendet."

## DATEV-Übergabe

Festgeschriebene Belege gehen optional per Upload-Mail an DATEV (Schalter und Adresse in der Verwaltung).
Der Beleg trägt den Status `datevStatus`:

| Wert | Bedeutung |
|---|---|
| `null` | noch nicht übergeben |
| `pending` | Upload-Mail raus, Antwort von DATEV steht aus |
| `confirmed` | DATEV hat den Beleg bestätigt |
| `failed` | DATEV hat den Beleg abgelehnt |
| `unknown` | Rückmeldung von DATEV eingetroffen, aber nicht eindeutig bestätigend |
| `send_failed` | Upload-Mail selbst ist fehlgeschlagen, Nachversand möglich |
| `sending` | Versand begonnen, Upload-Mail nicht als verschickt bestätigt |

`POST /invoices/{id}/datev` (Scope `invoices:send`) sendet einen Beleg mit Status `null`, `send_failed`
oder `unknown` erneut an DATEV. `pending` und `confirmed` werden mit `409` und `INVOICE_STATE_INVALID`
abgewiesen, damit der Beleg nicht doppelt ankommt. `sending` gilt 20 Minuten lang als laufender Versand und wird
ebenso abgewiesen; danach ist der Versand abgebrochen und der Beleg lässt sich erneut senden. Ohne hinterlegte Upload-Adresse gibt es `400` mit
`VALIDATION_FAILED`.

## Handy-App: Zugang mit App-Passwort

Die Handy-App meldet sich per Nextcloud Login Flow v2 an und ruft die Schnittstelle mit einem App-Passwort auf
(`Authorization: Basic …`, ohne API-Schlüssel und ohne WerkPlus-Lizenz). Es gelten dieselben Berechtigungen wie in
der Oberfläche: `hasAccess` zum Lesen, `canEdit` zum Ändern (`GET /permission-info` nennt beides). Auch hier ist der
Kopf `OCS-APIRequest: true` Pflicht, sonst antwortet Nextcloud mit `412`. Die Scopes der API-Schlüssel gelten nur für
Bearer-Zugriffe.

Anfragen mit Körper verpacken ihre Felder wie die Oberfläche: `POST /invoices` und `POST /customers` erwarten
`{ "data": { … } }`.

### Funktionen erkennen: Capabilities

`GET /ocs/v2.php/cloud/capabilities` (mit `OCS-APIRequest: true`, Format `?format=json`) nennt unter
`ocs.data.capabilities.rechnungswerk` die App-Version und die Liste `features`. Ein Klient prüft den Schlüssel statt
Versionen zu vergleichen. Fehlt `rechnungswerk` ganz, ist die App zu alt oder nicht aktiv; ein unbekannter Schlüssel
darf ignoriert werden.

| Schlüssel | Bedeutung |
|---|---|
| `invoice_search` | `GET /invoices?search=` |
| `invoice_payment_filter` | `GET /invoices?paymentStatus=` |
| `invoice_customer_filter` | `GET /invoices?customerId=` |
| `open_summary` | `GET /invoices/open-summary` |
| `list_paging` | `limit`/`offset` und `X-Total-Count` bei Rechnungen, Angeboten und Kunden |

Die Liste enthält keine Lizenz- und keine Firmendaten.

### Listen: Suche, Filter, Ausschnitte

`GET /invoices` nimmt zusätzlich zu den oben genannten Parametern:

| Parameter | Bedeutung |
|---|---|
| `search` | Teiltext, Groß-/Kleinschreibung egal in Nummer, Empfängername, Kundennummer des Empfängers, Referenz und Bestellreferenz. Höchstens 100 Zeichen, längere werden gekürzt. `%` und `_` zählen als gewöhnliche Zeichen |
| `customerId` | nur Rechnungen dieses Kunden, ganze Zahl ab 1 |
| `paymentStatus` | `paid`, `unpaid` oder `overdue`: nur festgeschriebene Rechnungen. `unpaid` ist offen und noch nicht fällig (ohne Fälligkeit zählt als nicht fällig), `overdue` offen und Fälligkeit vor dem heutigen Firmentag |

`GET /invoices`, `GET /quotes` und `GET /customers` nehmen `limit` (ab 1, höchstens 500; größere Werte werden ohne Fehler gekürzt) und `offset` (ab 0). Ohne beide
kommt der ganze Bestand. Die Antwort bleibt eine Liste; die Gesamtzahl ohne `limit`/`offset` steht im Kopf
`X-Total-Count`. `GET /customers` nimmt außerdem `search` (Name, Kundennummer, Ort, E-Mail). Ein unlesbarer Wert
ergibt `400`.

### Offene und überfällige Posten

`GET /invoices/open-summary` (optional `?customerId=`) liefert die Kennzahlen für die Übersicht:

```json
{ "openCount": 3, "openTotalCents": 714000, "overdueCount": 2, "overdueTotalCents": 476000, "asOf": "2026-12-15", "currency": "EUR" }
```

`open…` ist alles Unbezahlte, `overdue…` davon das Überfällige. Gezählt werden nur festgeschriebene, nicht stornierte
Rechnungen, keine Stornobelege. `asOf` ist der Firmentag, auf den gerechnet wurde.

### Beträge sind Zahlen

Beträge in Antworten sind ganze Zahlen in Cent (`totalCents`, `subtotalCents`, `roundingAdjustmentCents`,
`taxBreakdown[].netCents/taxCents`, `items[].lineTotalCents`); Einzelpreise als `unitPriceE4` in Zehntausendstel Euro
(14900000 = 1.490,00 €), Steuersätze als `taxRateBp` in Basispunkten (1900 = 19 %). Nur `items[].quantity` ist ein
Dezimalstring mit Punkt (`"2"`, `"1.5"`). Der deutsche Text mit Komma gilt ausschließlich für Eingaben (siehe oben).

### Routen der Handy-App

| Aufruf | Zweck |
|---|---|
| `GET /permission-info` | Rechte des angemeldeten Nutzers |
| `GET /invoices`, `GET /invoices/{id}` | Liste und Detail; `paymentStatus` ist abgeleitet |
| `GET /invoices/open-summary` | Kennzahlen offen/überfällig |
| `GET /invoices/{id}/pdf` | festgeschriebenen Beleg als PDF |
| `POST /invoices/{id}/pay` | als bezahlt markieren, optional `date` (`JJJJ-MM-TT`, sonst heute) |
| `POST /invoices/{id}/unpay` | Zahlung zurücknehmen |
| `GET /quotes`, `GET /quotes/{id}`, `GET /quotes/{id}/pdf` | Angebote; `quoteStatus` ist abgeleitet (`draft`, `open`, `expired`, `accepted`, `rejected`, `converted`, `superseded`); ein Klient behandelt unbekannte Werte als undurchsichtig |
| `POST /quotes/{id}/accept` | Angebot annehmen |
| `GET /customers`, `GET /customers/{id}` | Kundenliste und Detail |

Fehler von Angeboten und Kunden tragen nur `error` (Text), mit einer Ausnahme: ein unlesbarer Wert in den Listen
(`400`) trägt zusätzlich `VALIDATION_FAILED`. Bei der Suche ohne Groß-/Kleinschreibung faltet SQLite nur ASCII
(MySQL und PostgreSQL auch Umlaute).

## Fehler

Jeder Fehler der Rechnungs-API trägt neben dem Text einen Code:

```json
{ "error": "Nur festgeschriebene Rechnungen können als PDF heruntergeladen werden.", "code": "INVOICE_NOT_COMMITTED" }
```

Ohne `code` antwortet nur Nextcloud selbst, bevor die API erreicht ist (etwa `412` ohne `OCS-APIRequest`, `404`
bei unbekanntem Pfad), und ein unerwarteter Serverfehler (`500`).

**Verzweigen und protokollieren nur über `code`.** Der Text ist für Menschen, kann sich jederzeit ändern und kann
Kundendaten enthalten.

| Code | Status | Anlass |
|---|---|---|
| `NOT_AUTHENTICATED` | 401 | weder Sitzung noch Schlüssel |
| `API_KEY_INVALID` | 401 | Schlüssel unbekannt oder widerrufen |
| `KEY_GATE_CLOSED` | 403 | keine aktive WerkPlus-Lizenz |
| `API_KEY_FORBIDDEN` | 403 | Besitzer des Schlüssels darf die App nicht nutzen |
| `SCOPE_MISSING` | 403 | dem Schlüssel fehlt das Recht für diesen Aufruf |
| `FORBIDDEN` | 403 | angemeldeter Nutzer ohne Berechtigung |
| `RATE_LIMITED` | 429 | zu viele Aufrufe, Wartezeit im Kopf `Retry-After` |
| `INVOICE_NOT_FOUND` | 404 | unbekannte ID; ebenso ein Angebot oder, beim Löschen, ein Entwurf, den der Schlüssel nicht selbst angelegt hat |
| `QUOTE_NOT_FOUND` | 404 | unbekanntes Angebot (Angebots-Routen) |
| `CUSTOMER_NOT_FOUND` | 404 | unbekannter Kunde (Kunden-Routen) |
| `INVOICE_NOT_COMMITTED` | 409 | Vorgang verlangt eine festgeschriebene Rechnung |
| `INVOICE_ALREADY_COMMITTED` | 409 | Vorgang verlangt einen Entwurf |
| `INVOICE_CANCELLED` | 409 | Vorgang auf einem stornierten Beleg |
| `INVOICE_STATE_INVALID` | 409 | Vorgang passt aus anderem Grund nicht zum Beleg |
| `QUOTE_STATE_INVALID` | 409 | Vorgang passt nicht zum Zustand des Angebots, z. B. Annehmen eines Entwurfs (Annehmen eines angenommenen Angebots antwortet 200) |
| `VALIDATION_FAILED` | 400 | Pflichtangabe fehlt oder ist unplausibel |
| `NUMBER_FORMAT_INVALID` | 400 | Betrag oder Menge nicht lesbar |
| `PDF_GENERATION_FAILED` | 500 | Beleg ließ sich nicht erzeugen |
| `MAIL_SEND_FAILED` | 500 | Versand gescheitert; auch wenn ein hinterlegter Anhang nicht lesbar war (dann wurde nichts versendet) |

Wiederholen lohnt bei Verbindungsfehlern, `429` und `5xx`. Bei `400`, `404` und `409` ändert eine Wiederholung
nichts. Ein `MAIL_SEND_FAILED` wegen eines unlesbaren Anhangs behebt keine Wiederholung; die Anhänge sind in der
Oberfläche zu prüfen.
