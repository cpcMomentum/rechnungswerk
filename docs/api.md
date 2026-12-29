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
| `GET /invoices/open-summary` | offene und überfällige Posten | `invoices:read` |
| `GET /invoices/{id}` | eine Rechnung lesen | `invoices:read` |
| `POST /invoices` | Entwurf anlegen | `invoices:create` |
| `POST /invoices` mit `paymentMethod: sepa_dd` oder `mandateId` | Lastschrift-Entwurf anlegen | `invoices:create` und `mandates:read` |
| `DELETE /invoices/{id}` | eigenen Entwurf löschen | `invoices:delete` |
| `POST /invoices/{id}/commit` | festschreiben | `invoices:commit` |
| `GET /invoices/{id}/pdf` | festgeschriebenen Beleg abholen | `invoices:pdf` |
| `POST /invoices/{id}/send` | an den Kunden versenden | `invoices:send` |
| `POST /invoices/{id}/datev` | Beleg an DATEV nachsenden | `invoices:send` |
| `POST /invoices/{id}/pay` | Zahlungseingang melden | `invoices:pay` |
| `POST /invoices/{id}/cancel` | stornieren | `invoices:cancel` |
| `GET /recurring` | Serienrechnungen auflisten | `recurring:read` |
| `GET /recurring/{id}` | eine Serie und ihre Vorlage lesen | `recurring:read` |
| `POST /recurring` | Serie und Vorlage anlegen | `recurring:write`; bei `fromInvoiceId` zusätzlich `invoices:read` |
| `PATCH /recurring/{id}` | Serie, Zeitplan oder Vorlage ändern | `recurring:write` |
| `DELETE /recurring/{id}` | Serie ohne Läufe löschen | `recurring:write` |
| `POST /recurring/{id}/pause` | Serie anhalten | `recurring:write` |
| `POST /recurring/{id}/resume` | Serie fortsetzen, optional mit `catchUp` | `recurring:write` |
| `POST /recurring/{id}/end` | Serie beenden | `recurring:write` |
| `GET /recurring/{id}/preview` | nächste drei Termine mit Leistungszeitraum lesen | `recurring:read` |
| `GET /recurring/{id}/runs` | erzeugte Läufe einer Serie lesen | `recurring:read` |
| `POST /mandates` | SEPA-Mandat anlegen | `mandates:create` |
| `GET /mandates` | Mandate auflisten (Filter `reference`, `customerId`, `withoutCustomer`, `status`, Suche `q`, Ausschnitt `limit`, `offset`) | `mandates:read` |
| `GET /mandates/{id}` | ein Mandat lesen | `mandates:read` |
| `POST /mandates/{id}/revoke` | selbst angelegtes Mandat widerrufen | `mandates:revoke` |

Aufträge und das Anlegen von Abschlags- und Schlussrechnungen gibt es nur in der Oberfläche. Die Rechnungen selbst erscheinen
unter `/invoices`: Bei einem Abschlag ist `billingKind` dort `partial`, `orderId` und `orderTitle` nennen den Auftrag, `receivedCents` den
erhaltenen Betrag, falls er unter dem Rechnungsbetrag liegt. Eine Schlussrechnung trägt `billingKind` `final`. Ihre
Abzugszeilen haben die Menge `-1` und nennen in `advanceInvoiceId` den abgezogenen Abschlag. Solange sie festgeschrieben
ist, führen Storno, `pay` und `unpay` eines abgezogenen Abschlags zu 409.

Ändern (`PATCH`), Duplizieren und „unbezahlt“ sind bei Rechnungen der Oberfläche vorbehalten. Serienrechnungen haben eigene Endpunkte unter `/recurring`.

Rechte werden beim Anlegen eines Schlüssels fest vergeben. Ein unbekanntes Recht lehnt das Anlegen mit `400` ab,
statt es still wegzulassen. Ein bereits ausgegebener Schlüssel bekommt nie nachträglich weitere Rechte; wer zum
Beispiel Mandate anlegen will, stellt einen neuen Schlüssel aus und widerruft den alten.

Ein Lastschrift-Entwurf verknüpft ein Mandat, und die Antwort zeigt dessen Referenz und gekürzte IBAN. Ein Schlüssel
braucht dafür zusätzlich `mandates:read`; sonst antwortet `POST /invoices` mit `403` und `SCOPE_MISSING`.

Reichweite der Mandatsrechte: `mandates:read` liest **alle** Mandate der Instanz, nicht nur die selbst angelegten.
RechnungsWerk führt die Daten einer Firma, Mandate gehören wie Kunden der Firma. `mandates:revoke` dagegen widerruft
nur Mandate, die derselbe Schlüssel angelegt hat, wie `invoices:delete` nur eigene Entwürfe löscht. In der Oberfläche
widerrufen angemeldete Nutzer jedes Mandat der Firma.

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
`TAX_RATE_OVERRIDDEN_SMALL_BUSINESS`, `IDEMPOTENT_REPLAY` (siehe unten) und `PAYMENT_TERM_BELOW_PRENOTICE` (siehe Zahlungsart). Ein Klient, der Umsatzsteuer erwartet, sollte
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

## SEPA-Mandate

**SEPA-Mandate gehören zu WerkPlus.** Alle vier Mandats-Aufrufe setzen die WerkPlus-Freischaltung `sepa_export`
voraus, zusätzlich zur Freischaltung für API-Schlüssel. Fehlt sie, antwortet die API nach der Prüfung von Schlüssel und
Recht mit `403` und `KEY_GATE_CLOSED` sowie `"feature": "sepa_export"`, auch für angemeldete Nutzer; die Oberfläche
zeigt dann nichts von SEPA. Einen
Schlüssel mit Mandatsrechten anzulegen geht ebenfalls nur mit Freischaltung. Bereits ausgegebene Schlüssel behalten ihre
Rechte, gespeicherte Mandate bleiben erhalten und sind mit der Freischaltung wieder erreichbar. Wird ein Kunde gelöscht,
werden seine aktiven Mandate auch ohne Freischaltung widerrufen.

Ein Klient, der das Mandat in seinem eigenen Formular erhebt, übergibt es einmal und merkt sich nur die `id`.
Die IBAN braucht er danach nicht mehr zu speichern; keine Antwort enthält sie vollständig.

```json
POST /mandates
{
  "data": {
    "reference": "M-2026-0001",
    "signedAt": "2026-12-01",
    "scheme": "CORE",
    "recurring": true,
    "accountHolder": "Erika Mustermann",
    "iban": "DE89 3704 0044 0532 0130 00",
    "bic": "COBADEFFXXX",
    "customerId": 7,
    "debtorAddress": { "street": "Hauptstr. 1", "postalCode": "12345", "city": "Berlin", "country": "DE" }
  }
}
```

| Feld | Regel |
|---|---|
| `reference` | Pflicht, bis 35 Zeichen aus `A-Z a-z 0-9 + ? / - : ( ) . , '`, nicht mit `/` beginnend, kein `//`. In der Instanz eindeutig |
| `signedAt` | Pflicht, `JJJJ-MM-TT`, nicht in der Zukunft |
| `scheme` | Pflicht, `CORE` (Basislastschrift) oder `B2B` (Firmenlastschrift) |
| `recurring` | optional, `true` (Standard) oder `false` für ein einmaliges Mandat |
| `accountHolder` | Pflicht, bis 70 Zeichen |
| `iban` | Pflicht, Prüfziffer muss stimmen, Land im SEPA-Raum; Leerzeichen sind erlaubt |
| `bic` | optional, 8 oder 11 Zeichen |
| `customerId` | optional, Verweis auf einen Kunden in RechnungsWerk |
| `debtorAddress` | optional; Land als zweistelliger Code |

Antwort `201`:

```json
{ "id": 11, "reference": "M-2026-0001", "scheme": "CORE", "recurring": true, "signedAt": "2026-12-01",
  "accountHolder": "Erika Mustermann", "ibanMasked": "DE89 •••• 3000", "bic": "COBADEFFXXX", "customerId": 7,
  "status": "active", "sequenceType": "RCUR", "revokedAt": null, "createdAt": 1781600000 }
```

**Die Referenz ist der Wiederholungsschutz.** Kommt dieselbe Referenz mit denselben Daten noch einmal und ist das
Mandat noch nicht widerrufen, antwortet die API mit `200` und dem schon gespeicherten Mandat. Mit abweichenden Daten
antwortet sie `409` und `MANDATE_REFERENCE_CONFLICT`; ein Mandat wird nie überschrieben. Dasselbe `409` kommt, wenn das
Mandat zu dieser Referenz widerrufen ist, auch bei gleichen Daten: Ein `200` könnte sonst als „Mandat gilt“ gelesen
werden. Für ein neues Mandat ist eine neue Referenz nötig, ebenso für einen Kontowechsel.

Gibt `customerId` einen Kunden an, den es nicht gibt, antwortet die API mit `400`. Damit erfährt ein Schlüssel mit
`mandates:create`, ob eine Kunden-ID existiert, aber keine Kundendaten; im Firmenmodell einer RechnungsWerk-Instanz
ist das so gewollt.

Die IBAN erscheint nur maskiert (`ibanMasked`): die ersten vier Zeichen (Land und Prüfziffer) und die letzten vier.
Bei sehr kurzen IBANs bleibt dadurch weniger verborgen.

**Auflisten.** `GET /mandates` liefert neueste zuerst, höchstens 100 je Aufruf, wenn `limit` fehlt. `limit` ist ab 1
erlaubt, mehr als 500 wird ohne Fehler auf 500 gekürzt; `offset` ab 0 blättert weiter. Ein unlesbarer Wert für
`limit`, `offset`, `customerId` oder ein `reference`, das kein einzelner Text ist, ergibt `400` mit
`VALIDATION_FAILED`.

Weitere Filter: `withoutCustomer=1` liefert nur Mandate ohne Kunde (nicht zusammen mit `customerId`). `status` filtert
nach dem gespeicherten Stand `active`, `revoked` oder `completed` (verbraucht nach letztmaligem oder einmaligem Einzug); ein verfallenes Mandat ist gespeichert noch `active` und erst in
der Antwort `expired`. `q` sucht ohne Rücksicht auf Groß- und Kleinschreibung in Referenz und Kontoinhaber, höchstens
70 Zeichen. Andere Werte ergeben `400` mit `VALIDATION_FAILED`.

`status` ist `active`, `revoked` oder `expired`. `expired` heißt: 36 Monate ohne Einzug seit der Unterschrift bzw. dem
letzten Einzug.

**Widerrufen.** `POST /mandates/{id}/revoke` lässt sich nicht rückgängig machen; ein zweiter Aufruf ändert nichts. Die
Antwort enthält nur `{"id": 11, "status": "revoked", "revokedAt": 1781700000}`, keine Mandatsdaten: Das Recht zum
Widerrufen liest nichts. Ein Schlüssel widerruft nur Mandate, die er selbst angelegt hat; für jedes andere Mandat
antwortet die API mit `404` und `MANDATE_NOT_FOUND`, ob es existiert oder nicht. Ein erneuerter Schlüssel ist ein
anderer Schlüssel; Mandate seines Vorgängers widerruft ein Nutzer in der Oberfläche beim Kunden. Gelöscht wird ein
Mandat nie.

**Kunde gelöscht.** Wird ein Kunde gelöscht, werden seine aktiven Mandate widerrufen. Die Datensätze bleiben für die
Nachweispflichten erhalten und lassen sich über `customerId` weiter finden, dann mit `status` `revoked`.

## Zahlungsart und SEPA-Lastschrift an der Rechnung

`POST /invoices` und `PATCH /invoices/{id}` nehmen `paymentMethod` und bei Lastschrift `mandateId`:

| `paymentMethod` | Bedeutung | E-Rechnung (BT-81) |
|---|---|---|
| `transfer` (Standard) | Überweisung auf das Firmenkonto, mit Girocode, wenn eingeschaltet | 58 |
| `cash` | Barzahlung, ohne Konto und Girocode | 10 |
| `sepa_dd` | SEPA-Lastschrift über ein Mandat (`mandateId`), ohne Girocode | 59 |

```json
POST /invoices
{ "data": { "recipientName": "Erika Mustermann", "paymentMethod": "sepa_dd", "mandateId": 11, "items": [ … ] } }
```

- `sepa_dd` setzt die WerkPlus-Freischaltung `sepa_export` voraus. Fehlt sie, antworten Anlegen, Ändern und
  Festschreiben mit `403`, `KEY_GATE_CLOSED` und `"feature": "sepa_export"`. Überweisung und Bargeld gehen immer.
- Das Mandat muss aktiv und nicht verfallen sein und zum Empfänger passen: Ein Mandat mit Kunde gilt nur für
  Rechnungen an genau diesen Kunden, eine Rechnung ohne Kunde (freie Anschrift) nimmt nur Mandate ohne Kunde. Ein
  Mandat ohne Kunde passt zu jeder Rechnung. Sonst `400` mit `VALIDATION_FAILED`. Das gilt auch, wenn bei einer
  Lastschrift-Rechnung nur der Kunde wechselt.
- Lastschrift und Skonto schließen sich aus: Eingezogen wird der volle Betrag am Fälligkeitstag, ein Abzug ist nicht
  vorgesehen. Ein Lastschrift-Entwurf mit `discountTerms` ergibt `400` mit `VALIDATION_FAILED`, beim Festschreiben
  `409` mit `DIRECT_DEBIT_NOT_READY`.
- Ohne `paymentTermDays` bekommt eine Lastschrift-Rechnung die Vorabankündigungsfrist der Einstellungen als
  Zahlungsziel (Standard 14 Tage). Die Fälligkeit ist zugleich das Einzugsdatum. Ein kürzeres Zahlungsziel wird
  gespeichert, die Antwort meldet dann `"warnings": ["PAYMENT_TERM_BELOW_PRENOTICE"]`.
- Duplizieren (Oberfläche) übernimmt die Lastschrift nur, solange das Mandat noch verwendbar ist, zum Empfänger passt
  und die Freischaltung besteht. Sonst wird die Kopie eine Überweisung und die Antwort meldet
  `"warnings": ["DIRECT_DEBIT_RESET_TO_TRANSFER"]`.
- **Festschreiben** einer Lastschrift-Rechnung verlangt eine gültige Gläubiger-ID in den Einstellungen, ein noch
  verwendbares Mandat und eine Fälligkeit mindestens so viele Kalendertage nach dem Rechnungsdatum, wie die
  Vorabankündigung vorgibt. Sonst `409` mit `DIRECT_DEBIT_NOT_READY` und einer Meldung, was fehlt.
- Die Antwort enthält bei Lastschrift `directDebit` mit Mandatsreferenz, gekürzter IBAN (`DE89 •••• 3000`),
  Gläubiger-ID und Lastschriftart. `GET /invoices` und `GET /invoices/{id}` zeigen dieses Objekt mit `invoices:read`
  auch ohne `mandates:read`. Das ist gewollt: Sichtbar sind nur die Angaben der Mandate, die an einer Rechnung hängen. Beim Festschreiben werden diese Angaben eingefroren; ein späterer Widerruf des
  Mandats ändert den Beleg nicht.
- Der Beleg trägt die Vorabankündigung (Betrag, Einzugsdatum, gekürzte IBAN, Mandatsreferenz, Gläubiger-ID). Die
  E-Rechnung (ZUGFeRD EN16931) enthält Code 59, Mandatsreferenz (BT-89), Gläubiger-ID (BT-90) und die IBAN des
  Zahlers (BT-91) gekürzt mit gleicher Länge (`DE89XXXXXXXXXXXXXX3000`). Für ZUGFeRD genügt das; eine XRechnung
  verlangt die volle IBAN, erzeugt RechnungsWerk aber nicht.

## SEPA-Sammeldateien (nur Oberfläche)

Die Sammeldatei (pain.008.001.08 nach DK-Anlage 3, Schema GBIC_5) entsteht nur in der Oberfläche. Die Aufrufe
verlangen eine Nextcloud-Sitzung; ein API-Schlüssel erreicht sie nicht, es gibt kein Recht dafür. Die
WerkPlus-Freischaltung `sepa_export` brauchen nur `GET /direct-debits/due` und `POST /sepa-batches`. Auflisten,
Herunterladen, Einreichen und Verwerfen gehen auch nach dem Lizenzende, damit eine offene Datei abgeschlossen und ihre
Rechnungen wieder storniert werden können. Lesen dürfen Nutzer mit Zugriff auf die App, Erzeugen, Einreichen und Verwerfen nur
Nutzer, die Rechnungen bearbeiten dürfen.

| Aufruf | Zweck |
|---|---|
| `GET /direct-debits/due?until=JJJJ-MM-TT` | fällige Lastschrift-Rechnungen mit Einzugsdatum und Problemen |
| `POST /sepa-batches` | Sammeldatei erzeugen: `{ "data": { "invoiceIds": [1, 2], "scheme": "CORE" } }` |
| `GET /sepa-batches`, `GET /sepa-batches/{id}` | Dateien auflisten, eine Datei mit ihren Positionen |
| `GET /sepa-batches/{id}/xml` | die eingefrorene Datei herunterladen |
| `POST /sepa-batches/{id}/submit` | als bei der Bank eingereicht markieren |
| `POST /sepa-batches/{id}/discard` | verwerfen, die Rechnungen werden wieder fällig |
| `POST /invoices/{id}/debit-return` | Rücklastschrift erfassen: `{ "data": { "reason": "AC04" } }`, Grund optional |

- **Fällig** sind festgeschriebene, unbezahlte Lastschrift-Rechnungen mit positivem Betrag, die in keiner offenen
  oder eingereichten Datei stecken, mit Fälligkeit bis `until` (Standard heute plus 14 Tage, weil eine Lastschrift
  nicht früher eingereicht werden darf).
- **Einzugsdatum** ist die Fälligkeit, frühestens heute plus Einreichungsvorlauf in TARGET-Bankarbeitstagen;
  fällt es auf einen Tag, an dem TARGET geschlossen hat, gilt der nächste Bankarbeitstag. Liegt das Einzugsdatum mehr
  als 14 Tage in der Zukunft, ist die Rechnung noch zu früh (`TOO_EARLY`). Ob ein Mandat nach 36 Monaten verfallen
  ist, zählt bis zum Einzugsdatum.
- **Eine Datei je Lastschriftart:** Basis- (`CORE`) und Firmenlastschrift (`B2B`) kommen nie in dieselbe Datei.
  Innerhalb der Datei gibt es einen Block je Sequenz (`RCUR`, `OOFF`, `FNAL`) und Einzugsdatum.
- **Beim Erzeugen** prüft der Server jede Rechnung und jedes Mandat neu. Was nicht passt, landet in `skipped` mit
  Code und Grund: `NOT_FOUND`, `NOT_COLLECTABLE`, `ALREADY_SCHEDULED`, `TOO_EARLY`, `SCHEME_MISMATCH`,
  `MANDATE_MISSING`, `MANDATE_REVOKED`, `MANDATE_COMPLETED`, `MANDATE_EXPIRED`, `MANDATE_FOREIGN`, `MANDATE_IN_OPEN_BATCH` (einmaliges
  oder letztmaliges Mandat schon eingeplant), `ADDRESS_REQUIRED` (Konto außerhalb des EWR ohne Ort und Land des
  Zahlers), `IBAN_NOT_SEPA`. Bleibt nichts übrig, antwortet der Server mit `400` und legt keine Datei an.
- **Eingefroren:** Die Datei wird einmal erzeugt und gespeichert; jeder Download liefert dieselben Bytes. Sie enthält
  die vollen IBANs der Zahler und bleibt deshalb im App-Speicher, nicht in den Dateien des Nutzers. Stimmt die
  gespeicherte Datei nicht mehr mit ihrer Prüfsumme überein, wird sie nicht ausgeliefert (`500`,
  `SEPA_FILE_INTEGRITY`). Jeder Download wird im Admin-Audit protokolliert (nur Datei und Nutzer).
- **Anschrift des Zahlers:** Sie steht nur in der Datei, wenn das Mandat Ort und Land kennt; eine Teilanschrift wäre
  nach GBIC_5 ungültig und wird weggelassen.
- **Einreichen** setzt die Rechnungen auf `submitted`, zählt den Einzug am Mandat (erster und letzter Einzug) und
  beendet einmalige und letztmalige Mandate: Sie stehen danach auf `completed` („Beendet“), nicht auf widerrufen.
  Danach lässt sich die Datei nicht mehr verwerfen.
- **Verwerfen** gibt die Rechnungen frei und löscht die gespeicherte Datei; der Datensatz bleibt als Nachweis. Ein
  Download danach ergibt `409` mit `SEPA_BATCH_STATE_INVALID`. Sind Mandate seit dem
  Erzeugen widerrufen worden, meldet die Antwort sie unter `warnings.revokedMandates`.
- **Storno und Zahlungseingang:** Eine Rechnung in einer offenen Datei lässt sich weder stornieren noch als bezahlt
  markieren (`409`, `DIRECT_DEBIT_SCHEDULED`), bis die Datei eingereicht oder verworfen ist. Nach dem Einreichen ist Storno wie sonst möglich.
- **Rücklastschrift:** Kommt eine eingereichte Lastschrift zurück, wird sie von Hand erfasst (Grund optional, höchstens
  140 Zeichen, etwa der Rückgabecode der Bank). Die Rechnung steht dann auf `returned` und ist wieder fällig; die
  nächste Sammeldatei zieht sie erneut ein. Ein erfasster Zahlungseingang wird zurückgenommen (Protokoll: „Als
  unbezahlt markiert“ und „Rücklastschrift erfasst“). Das Mandat wird nicht verändert, widerrufen kann nur der Zahler;
  der zurückgegebene Einzug zählt für den 36-Monats-Verfall weiter als vorgelegt. Erfassen lässt sich das nur für eine
  Lastschrift in einer eingereichten Datei, die noch nicht zurückgekommen ist, sonst `409` mit
  `DIRECT_DEBIT_NOT_SUBMITTED`; eine unbekannte ID, ein Stornobeleg oder ein Angebot ergeben `404` mit
  `INVOICE_NOT_FOUND`. Leerraum wie Tabulator oder Zeilenumbruch im Grund wird zu einem Leerzeichen zusammengefasst;
  andere Steuer- oder Formatzeichen (Unicode-Klassen Cc und Cf, etwa NUL oder Richtungsumkehr) und ungültiges UTF-8
  ergeben `400`. Wie das Einreichen braucht es
  keine WerkPlus-Freischaltung.
  Antwort: `{ "invoiceId": 7, "number": "RE-2026-0007", "debitStatus": "returned", "paymentCleared": true,
  "cancelled": false }`. `paymentCleared` sagt, ob ein Zahlungseingang zurückgenommen wurde.
- **Stornierte Rechnung:** Eine Rücklastschrift lässt sich auch dann erfassen; der Zahlungseingang bleibt aber stehen,
  weil die Rückzahlung über den Storno läuft, und die Rechnung wird nicht wieder fällig (`cancelled: true`).
- **Einmaliges oder letztmaliges Mandat:** Nach dem Einreichen ist es beendet. Kommt dieser Einzug zurück, kann er nicht
  erneut eingezogen werden; die Rechnung erscheint unter den Problemen (`MANDATE_COMPLETED`), es bleiben eine
  Überweisung durch den Kunden oder der Storno.
- **Zahlungseingang:** In einer offenen Datei gesperrt (siehe oben). Nach dem Einreichen und nach einer Rücklastschrift
  lässt sich eine Rechnung wie jede andere als bezahlt markieren, etwa wenn der Kunde stattdessen überweist.
- Die Rechnung zeigt den Stand unter `directDebit.status`: `scheduled`, `submitted`, `returned` oder `null`.

## Serienrechnungen

Serien und ihre Vorlagen werden über `/recurring` verwaltet. Die Oberfläche und Maschinenklienten verwenden dieselben
Endpunkte und dieselbe Servicelogik. Fällige aktive Serien erzeugen im Hintergrund genau eine Rechnung je Termin. Was dann
mit ihr geschieht, legt `mode` fest:

| `mode` | Zum Termin | Zusätzliche Scopes |
|---|---|---|
| `draft` (Vorgabe) | Entwurf, den eine Person prüft und festschreibt | keine |
| `commit` | Rechnung wird festgeschrieben, samt DATEV-Übergabe und Ablage wie von Hand | `invoices:commit` |
| `commit_send` | dazu geht sie per E-Mail an `recipientEmail` der Rechnung; bei verknüpftem Kunden ist das die Adresse aus dem Kundenstamm am Termin | `invoices:commit` und `invoices:send` |

Fehlt ein Scope, antwortet die API mit `403 SCOPE_MISSING`. `commit_send` verlangt beim Speichern eine gültige
`recipientEmail` in der Vorlage, sonst `400 VALIDATION_FAILED`. Eine Änderung von `mode` gilt ab dem nächsten Termin.

Festgeschrieben wird nur am Tag des Termins. Nachgeholte Termine bleiben in jedem Modus Entwürfe. Jeder Schritt wird
genau einmal versucht: Scheitert das Festschreiben, bleibt der Entwurf; scheitert der Versand, bleibt die Rechnung
festgeschrieben. In beiden Fällen bekommt die zuständige Person eine Nextcloud-Meldung und schließt von Hand ab.

`mailSubject` (höchstens 255 Zeichen) und `mailBody` gelten je Serie und kennen neben den Platzhaltern unten auch
`{rechnungsnummer}`. Ohne eigene Angabe lautet der Betreff „Rechnung {rechnungsnummer}“, der Text besteht wie im
Versanddialog aus Anrede und Schlusstext der Rechnung.

Anhänge, die in der Oberfläche an der Serie hinterlegt sind, übernimmt jede erzeugte Rechnung. Mit API-Schlüssel sind sie
weder lesbar noch änderbar; wer sie in der Oberfläche ändert, löst die Serie von ihrem Schlüssel.

`paymentMethod: "sepa_dd"` mit `mandateId` macht aus der Serie eine Lastschrift-Serie. Es gelten die Regeln von
`POST /invoices`: Der Schlüssel braucht zusätzlich `mandates:read` (sonst `403 SCOPE_MISSING`), auch wenn das Mandat über
`fromInvoiceId` hereinkommt, und ohne `sepa_export` antwortet die API mit `403 KEY_GATE_CLOSED` und
`"feature": "sepa_export"`. Die Antwort nach dem Speichern nennt Hinweise wie `PAYMENT_TERM_BELOW_PRENOTICE` unter
`warnings`. Eine Serie braucht ein Mandat für wiederkehrende Zahlungen; ein Einmal-Mandat ergibt `400 VALIDATION_FAILED`. `mandateId`
und `directDebit` der Vorlage sieht ein Schlüssel nur mit `mandates:read`. Ist das Mandat zum Termin nicht mehr verwendbar oder fehlt die Freischaltung, entsteht in jedem Modus ein
Entwurf mit Zahlungsart Überweisung, und die zuständige Person wird benachrichtigt.

| Aufruf | Body / Parameter | Verhalten |
|---|---|---|
| `GET /recurring` | `status`, `customerId`, `limit`, `offset` | Liste mit Vorlagen und nächstem Termin; `limit` höchstens 500 |
| `GET /recurring/{id}` | — | Serie einschließlich Zeitplan und vollständiger Vorlage |
| `POST /recurring` | Serienfelder plus Rechnungsvorlage oder `fromInvoiceId` | Legt Vorlage und Serie an; optionaler Kopf `Idempotency-Key` |
| `PATCH /recurring/{id}` | partielle Serien- und Vorlagendaten | Ändert Serie und Vorlage; beendete Serien sind unveränderbar |
| `DELETE /recurring/{id}` | — | Löscht nur eine Serie ohne bereits erzeugte Läufe |
| `POST /recurring/{id}/pause` | — | Hält eine aktive Serie an |
| `POST /recurring/{id}/resume` | `{ "data": { "catchUp": true } }` | Setzt eine angehaltene Serie fort |
| `POST /recurring/{id}/end` | — | Beendet die Serie endgültig |
| `GET /recurring/{id}/preview` | — | Liefert `dates` und `periods` mit den nächsten drei Terminen und ihren Leistungszeiträumen |
| `GET /recurring/{id}/runs` | `limit`, `offset` | Liest erzeugte Läufe, neueste zuerst; `limit` Standard 100, höchstens 500 |

Der Zeitplan enthält `intervalMonths` (`1`, `3`, `6` oder `12`), `anchorDay` (`1` bis `31`), `startDate`,
`billingMode` (`advance` oder `arrears`), `periodType` (`calendar` oder `from_run`), `endType` (`none`, `count` oder
`date`) sowie die zugehörigen Endwerte. Datumswerte müssen im Format `JJJJ-MM-TT` und zwischen 2000 und 2100 liegen;
höchstens 1000 Termine und 10000 Zeichen Mailtext sind erlaubt.

Der Leistungszeitraum richtet sich nach `periodType` und `billingMode`: `calendar` rechnet in vollen Kalendermonaten,
`from_run` von Termin zu Termin: im Voraus vom Termin bis zum Tag vor dem nächsten, im Nachhinein vom vorigen Termin bis
zum Tag vor diesem. Die Vorschau nennt je Termin `date`, `start` und `end`. In Positionsname, Beschreibung, Anrede
und Schlusstext können die Platzhalter `{leistungsmonat}`, `{quartal}`, `{jahr}`, `{zeitraum_von}` und
`{zeitraum_bis}` stehen. Unbekannte Platzhalter bleiben im Text stehen; `GET /recurring/{id}` und die Antwort nach dem
Speichern nennen sie unter `unknownPlaceholders`, sofern sie nur aus Kleinbuchstaben und Unterstrichen bestehen.

Liegt der erste Termin in der Vergangenheit, wird standardmäßig der nächste künftige Termin verwendet. Mit
`catchUp: true` entstehen für die verpassten Termine nachträglich Entwürfe. Die Oberfläche fragt diese Entscheidung
ausdrücklich ab. War nur der Hintergrunddienst des Servers aus, werden verpasste Termine immer nachgeholt. Nach dem ersten Lauf sind nur Intervall, Ankertag und erster Termin gesperrt; Ende,
Abrechnung und Leistungszeitraum bleiben änderbar.

`GET /recurring/{id}/runs` liefert je Lauf `id`, `recurringId`, `runDate`, `occurrenceIndex`, `catchUp`, `invoiceId`, `status`,
`statusAt`, `errorCode`, `openFailure` und `invoice` mit `id`, `number`, `status`
und `totalCents`. `invoice` ist `null`, wenn der Entwurf gelöscht wurde. Erzeugte Rechnungen tragen die Serie im Feld
`recurringId`, die Rechnungsliste lässt sich mit dem gleichnamigen Filter darauf eingrenzen.
Stornobelege tragen das Feld nicht.

| `status` | Bedeutung |
|---|---|
| `created` | Entwurf angelegt |
| `committing`, `sending` | Festschreiben oder Versand läuft gerade |
| `committed` | festgeschrieben |
| `sent` | festgeschrieben und an den Kunden gesendet |
| `commit_failed` | Festschreiben gescheitert, Grund in `errorCode` |
| `send_failed` | Versand gescheitert; bei `errorCode: "RECURRING_SEND_UNCLEAR"` ist offen, ob die E-Mail hinausging |

Der Status hält fest, was der Lauf getan hat, und ändert sich durch spätere Handarbeit nicht. `openFailure`
nennt, was eine Person noch tun muss: `commit_failed` (festschreiben), `send_failed` (senden) oder `null`. Wird in einer
Serie mit `commit_send` ein gescheiterter Entwurf von Hand festgeschrieben, bleibt der Versand als `send_failed` offen. `GET /recurring` nennt je Serie unter
`openFailure` den jüngsten offenen Fehler (`commit_failed`, `send_failed` oder `null`). Bricht ein Lauf ab, wird er nach
20 Minuten vermerkt (`RECURRING_INTERRUPTED` oder `RECURRING_SEND_UNCLEAR`), der zuständigen Person gemeldet und nicht
wiederholt. Ohne `rw_recurring` geschieht das erst, wenn das Flag zurück ist.

Lässt sich schon der Entwurf nicht anlegen, steht `lastErrorCode: "RECURRING_RUN_FAILED"` an der Serie und der Server versucht es stündlich
erneut. Hat die zuständige Person keinen Zugriff mehr, hält die Serie mit `pauseReason: "owner_no_access"` an; wer sie
fortsetzt, übernimmt sie.

`Idempotency-Key` wird wie bei `POST /invoices` je Besitzer und Schlüssel gehasht. Eine Wiederholung liefert die
bereits angelegte Serie mit Status `200`, statt eine zweite Serie zu erzeugen. Vorlagen sind über kein
`/invoices/*`-Endpunkt erreichbar und liefern dort `404 INVOICE_NOT_FOUND`.

Die Scopes `recurring:read` und `recurring:write` sind in der API-Schlüssel-Verwaltung sichtbar und bleiben auch ohne
`rw_recurring` gültig. Lesen, Pausieren und Löschen funktionieren dann weiter. Anlegen, Bearbeiten, Beenden und Fortsetzen
antworten ohne das Flag mit `403 RECURRING_FEATURE_LOCKED`, `feature: "rw_recurring"` und dem WerkPlus-Hinweis.
Für jeden Aufruf mit API-Schlüssel bleibt zusätzlich die Freischaltung `api_keys` erforderlich. `recurring:write`
führt im Modus `draft` zu Entwürfen auch ohne `invoices:create`. Ein Schlüssel kann nur Serien bearbeiten, pausieren, fortsetzen, beenden
oder löschen, die er selbst angelegt hat; bei einer fremden Serie antwortet die API mit `404 RECURRING_NOT_FOUND`.
Wird eine Serie durch eine Nextcloud-Sitzung bearbeitet oder angehalten, wird ihre bisherige Schlüsselzuordnung entfernt. Bei einer
gleichzeitigen Vorlagenänderung gilt das auch für die Vorlage. Wird ein Schlüssel widerrufen, laufen die mit ihm
angelegten Serien weiter, erzeugen aber in jedem Modus nur noch Entwürfe; die zuständige Person wird benachrichtigt. Endet
nur die Freischaltung `api_keys`, laufen sie unverändert weiter. Wer
die Serie in der Oberfläche speichert, löst sie vom Schlüssel und schaltet das automatische Festschreiben wieder ein. Wird die Serie auf einen anderen Kunden gelegt, fallen nicht mitgesendete Empfängerfelder weg.
Ohne das Flag entstehen keine Rechnungen. Kommt es zurück, geht es mit dem nächsten Termin weiter; Termine aus der Zeit
ohne Flag werden nicht nachgeholt.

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
| `recurringId` | nur Rechnungen aus dieser Serie, ohne deren Stornobelege, ganze Zahl ab 1 |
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
| `POST /invoices/{id}/pay` | als bezahlt markieren, optional `date` (`JJJJ-MM-TT`, sonst heute); bei Abschlagsrechnungen zusätzlich `received`, der erhaltene Betrag in Euro als Text (`2.380,00`), ohne Angabe gilt der volle Betrag. Ist schon eine Zahlung erfasst, führt ein abweichender Betrag zu 409; dann zuerst `unpay` |
| `POST /invoices/{id}/unpay` | Zahlung zurücknehmen |
| `GET /quotes`, `GET /quotes/{id}`, `GET /quotes/{id}/pdf` | Angebote; `quoteStatus` ist abgeleitet (`draft`, `open`, `expired`, `accepted`, `rejected`, `converted`, `superseded`); ein Klient behandelt unbekannte Werte als undurchsichtig |
| `POST /quotes/{id}/accept` | Angebot annehmen |
| `GET /customers`, `GET /customers/{id}` | Kundenliste und Detail |

Fehler von Angeboten und Kunden tragen wie die der Rechnungen neben `error` einen `code` (siehe unten).
Bei der Suche ohne Groß-/Kleinschreibung faltet SQLite nur ASCII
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
| `KEY_GATE_CLOSED` | 403 | keine aktive WerkPlus-Lizenz; bei Mandaten fehlt die Freischaltung `sepa_export` |
| `API_KEY_FORBIDDEN` | 403 | Besitzer des Schlüssels darf die App nicht nutzen |
| `SCOPE_MISSING` | 403 | dem Schlüssel fehlt das Recht für diesen Aufruf |
| `FORBIDDEN` | 403 | angemeldeter Nutzer ohne Berechtigung |
| `RATE_LIMITED` | 429 | zu viele Aufrufe, Wartezeit im Kopf `Retry-After` |
| `MANDATE_NOT_FOUND` | 404 | unbekannte Mandats-ID; beim Widerruf per Schlüssel auch ein Mandat, das ein anderer Schlüssel angelegt hat |
| `MANDATE_REFERENCE_CONFLICT` | 409 | Mandatsreferenz schon mit anderen Daten vergeben oder ihr Mandat widerrufen |
| `INVOICE_NOT_FOUND` | 404 | unbekannte ID; ebenso ein Angebot oder, beim Löschen, ein Entwurf, den der Schlüssel nicht selbst angelegt hat |
| `QUOTE_NOT_FOUND` | 404 | unbekanntes Angebot (Angebots-Routen) |
| `CUSTOMER_NOT_FOUND` | 404 | unbekannter Kunde (Kunden-Routen) |
| `CUSTOMER_NUMBER_EXISTS` | 400 | Kundennummer ist schon vergeben, Groß-/Kleinschreibung zählt nicht |
| `INVOICE_NOT_COMMITTED` | 409 | Vorgang verlangt eine festgeschriebene Rechnung |
| `INVOICE_ALREADY_COMMITTED` | 409 | Vorgang verlangt einen Entwurf |
| `INVOICE_CANCELLED` | 409 | Vorgang auf einem stornierten Beleg |
| `INVOICE_STATE_INVALID` | 409 | Vorgang passt aus anderem Grund nicht zum Beleg |
| `RECURRING_NOT_FOUND` | 404 | unbekannte Serien-ID |
| `RECURRING_STATE_INVALID` | 409 | Serie ist beendet, hat bereits Läufe oder der Zeitplan ist nach Läufen nicht mehr änderbar |
| `ORDER_FEATURE_LOCKED` | 403 | Abschlagsrechnungen gehören zu WerkPlus; ohne `rw_progress_invoices` lässt sich ein Abschlag nicht festschreiben |
| `ORDER_STATE_INVALID` | 409 | Der Stand des Auftrags lässt die Änderung nicht zu, etwa bei einem offenen Abschlag oder nach der Schlussrechnung |
| `RECURRING_FEATURE_LOCKED` | 403 | Serienrechnungen gehören zu WerkPlus; ohne `rw_recurring` sind Anlegen, Bearbeiten, Beenden und Fortsetzen gesperrt |
| `DIRECT_DEBIT_NOT_READY` | 409 | Lastschrift-Rechnung ohne gültige Gläubiger-ID, ohne verwendbares Mandat oder mit zu kurzer Vorabankündigung |
| `DIRECT_DEBIT_SCHEDULED` | 409 | Storno oder Zahlungseingang einer Rechnung, die in einer offenen Sammeldatei steckt |
| `DIRECT_DEBIT_NOT_SUBMITTED` | 409 | Rücklastschrift für eine Lastschrift, die nicht eingereicht oder schon zurückgekommen ist |
| `SEPA_BATCH_NOT_FOUND` | 404 | unbekannte Sammeldatei |
| `SEPA_BATCH_STATE_INVALID` | 409 | Sammeldatei ist schon eingereicht oder verworfen; auch der Download einer verworfenen Datei |
| `SEPA_FILE_INTEGRITY` | 500 | gespeicherte Sammeldatei passt nicht mehr zu ihrer Prüfsumme |
| `QUOTE_STATE_INVALID` | 409 | Vorgang passt nicht zum Zustand des Angebots, z. B. Annehmen eines Entwurfs (Annehmen eines angenommenen Angebots antwortet 200) |
| `VALIDATION_FAILED` | 400 | Pflichtangabe fehlt oder ist unplausibel |
| `NUMBER_FORMAT_INVALID` | 400 | Betrag oder Menge nicht lesbar |
| `PDF_GENERATION_FAILED` | 500 | Beleg ließ sich nicht erzeugen |
| `MAIL_SEND_FAILED` | 500 | Versand gescheitert; auch wenn ein hinterlegter Anhang nicht lesbar war (dann wurde nichts versendet) |

Wiederholen lohnt bei Verbindungsfehlern, `429` und `5xx`. Bei `400`, `404` und `409` ändert eine Wiederholung
nichts. Ein `MAIL_SEND_FAILED` wegen eines unlesbaren Anhangs behebt keine Wiederholung; die Anhänge sind in der
Oberfläche zu prüfen.
