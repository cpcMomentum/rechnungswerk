# Changelog

Alle nennenswerten Änderungen an RechnungsWerk werden hier dokumentiert.

Format orientiert sich an [Keep a Changelog](https://keepachangelog.com/de/1.0.0/),
Versionierung nach [Semantic Versioning](https://semver.org/lang/de/).

## [Unreleased]

### Added

- **Versand an Kunden (#566):** Beim Senden einer Rechnung oder eines Angebots lässt sich der Mailtext aus einem
  Textbaustein übernehmen. Ohne Auswahl bleibt es beim bisherigen Text aus dem Beleg
- **Mehrere Firmen (#271, #445, WerkPlus):** Unter „Verwaltung“ lassen sich weitere Firmen anlegen, jede mit eigenen Stammdaten,
  Logo, Bankverbindung, Nummernkreisen, Mail- und DATEV-Einstellungen. Ein Umschalter in der Navigation wählt die Firma für
  Belege, Serien, Lastschriften, Auswertung und Protokoll. Kunden, Produkte und Textbausteine gelten für alle Firmen. Wer nur
  eine Firma hat, arbeitet weiter wie bisher
- **API:** Beim Anlegen von Belegen lässt sich mit `companyId` die Firma angeben. Ohne Angabe gilt die erste Firma

## [0.12.0] - 2026-12-29

### Added

- **Aufträge, Abschlags- und Schlussrechnungen (#264, WerkPlus):** Ein Auftrag entsteht aus einem Angebot oder von Hand und wird in
  Abschlägen abgerechnet, nach Betrag oder Prozent der Auftragssumme. Der Auftrag zeigt, was berechnet, erhalten und noch
  offen ist. Beim Zahlungseingang eines Abschlags lässt sich ein niedrigerer Betrag erfassen.
  Die Schlussrechnung übernimmt die Leistungen aus dem Auftrag, zieht die erhaltenen Abschläge ab und weist Umsatzsteuer
  nur noch auf den Rest aus. Sie lässt sich festschreiben, sobald jeder Abschlag bezahlt oder storniert ist. Angefangene
  Aufträge lassen sich auch ohne WerkPlus abschließen
- **Auswertung:** Abschläge zählen in beiden Sichten am Zahlungstag mit dem erhaltenen Betrag. Die Belegliste kennzeichnet
  Abschläge und Schlussrechnungen

### Changed

- **Rechnungen:** Positionen mit einem Steuersatz unter 0 % oder über 99,9 % werden abgelehnt
- **KI-Zugriff über MCP:** Eine Sperre gilt jetzt für die ganze Person, mit allen ihren Schlüsseln und
  verbundenen Werkzeugen, auch für später angelegte; ein Widerruf hebt sie nicht auf. Für Schlüssel gibt es keine
  Fehlversuchsbremse mehr.
- **KI-Zugriff über MCP:** Wer den Zugriff auf RechnungsWerk verloren hat, kann die eigenen Schlüssel weiter sehen und
  widerrufen, und zwar auf der Seite „Kein Zugriff“. Neue Schlüssel gibt es weiter nur mit Zugriff.

### Fixed

- **Update:** Dateien aus einer Vorversion werden nur noch entfernt, wenn die Signatur zur installierten Version gehört.
  Bisher konnten bei einer Installation aus dem Repository benötigte Dateien verloren gehen; Installationen aus dem
  App Store waren nicht betroffen (#548)
- **Auswertung und Lastschriften:** Auf schmalen Bildschirmen ragen Werkzeugleiste und Umschalter nicht mehr über den
  Rand hinaus, sie brechen jetzt um
- **Rechnungen:** Festgeschriebene Belege zeigen im Editor weiter ihre eigene Umsatzsteuer, auch wenn die Firma später auf
  Kleinunternehmer oder zurück wechselt. An gespeicherten Beträgen und PDFs ändert sich nichts
- **Rechnungen:** Die Summenvorschau rundet negative Beträge wie der Server. Bisher konnte sie um einen Cent abweichen

### Security

- **Bibliotheken:** Die Pakete für die PDF-Erzeugung (masterminds/html5 2.15.1) und den Mailversand (PHPMailer 7.5.3) sind
  aktualisiert. Für die bisherigen Versionen sind Sicherheitslücken gemeldet, die RechnungsWerk nach unserer Prüfung nicht betreffen

## [0.11.0] - 2026-12-23

### Added

- **Serienrechnungen (#20):** Serien und Rechnungsvorlagen lassen sich in der Oberfläche und über die
  REST-Endpunkte `/recurring` mit Zeitplan, Leistungszeitraum, Vorschau, Pause, Fortsetzen, Beenden und `catchUp`
  verwalten. Fällige Termine erzeugen im Hintergrund je nach Serie einen Entwurf, eine festgeschriebene Rechnung oder eine
  festgeschriebene Rechnung, die gleich per E-Mail an den Kunden geht, mit eigenem Betreff und Text samt Platzhaltern.
  Nachgeholte Termine bleiben Entwürfe; Fehler und Ergebnisse meldet Nextcloud der zuständigen Person. Anhänge der Serie
  gehen auf jede Rechnung über. SEPA-Lastschrift ist mit Mandat und `sepa_export` möglich; ohne verwendbares Mandat
  entsteht ein Entwurf mit Überweisung. Die Läufe
  sind über `/recurring/{id}/runs` einsehbar. API-Schlüssel erhalten die Scopes `recurring:read` und `recurring:write`.
  Die Funktion ist an `rw_recurring` gebunden: Ohne Flag bleiben Serien lesbar, pausierbar und löschbar; Anlegen,
  Bearbeiten, Beenden und Fortsetzen sind gesperrt.
- **E-Rechnungen prüfen:** Erhaltene E-Rechnungen (ZUGFeRD/Factur-X als PDF, XRechnung als CII oder UBL) lassen sich
  hochladen, lesen und auf Fehler gegen EN 16931 und XRechnung prüfen. Eigene festgeschriebene Rechnungen lassen sich
  direkt aus dem Editor prüfen. Dateien bis 10 MB, sie werden nicht gespeichert. Es ist eine Vorprüfung ohne amtliches Prüfwerkzeug (#306)
- **Rücklastschriften:** Eine zurückgekommene Lastschrift lässt sich an der Rechnung oder in der Sammeldatei
  erfassen, mit optionalem Grund, auch ohne WerkPlus-Freischaltung. Die Rechnung wird wieder fällig, ein erfasster
  Zahlungseingang wird zurückgenommen (bei stornierten Rechnungen nicht), das Mandat wird nicht verändert. Nach einem
  einmaligen oder letztmaligen Einzug ist kein erneuter Einzug möglich.
- **Ansicht „Lastschriften“ (WerkPlus):** Probleme mit Grund und Link zur Rechnung, die Positionen jeder Sammeldatei
  und wann und von wem sie eingereicht oder verworfen wurde; die Rechnungsliste zeigt den Einzugsstand (#334)
- **Schnittstelle für die Handy-App:** Capabilities (`ICapability`), Rechnungsliste mit `search`, `customerId` und
  `paymentStatus`, `GET /api/v1/invoices/open-summary` für offene und überfällige Posten, `limit`/`offset` mit
  `X-Total-Count` bei Rechnungen, Angeboten und Kunden, Kundensuche; Routen und Beträge sind in `docs/api.md`
  beschrieben
- **Fehlercodes für Angebote und Kunden:** Fehlerantworten der Angebots- und Kunden-Routen tragen wie die der
  Rechnungen ein stabiles `code` neben `error` (`QUOTE_NOT_FOUND`, `CUSTOMER_NOT_FOUND`, `QUOTE_STATE_INVALID`, dazu die
  bestehenden `VALIDATION_FAILED`, `NOT_AUTHENTICATED`, `FORBIDDEN`, `PDF_GENERATION_FAILED`, `MAIL_SEND_FAILED`,
  `NUMBER_FORMAT_INVALID`, `CUSTOMER_NUMBER_EXISTS`);
  `error` bleibt unverändert
- **Kundenversand:** Anhänge je Beleg mitversenden — bis zu 10 Dateien pro Rechnung, Storno oder
  Angebot (je maximal 10 MB, zusammen maximal 20 MB; PDF, Bilder, Office- und OpenDocument-Formate
  ohne Makros sowie ZIP), bei jedem Versand automatisch dabei, nie an DATEV (#489)
- **KI-Zugriff über MCP:** Kunden können mit `create_customer` angelegt werden, mit denselben Prüfungen wie in der
  Oberfläche. Die Kundennummer wird ohne Beachtung von Groß- und Kleinschreibung geprüft; Bankdaten bleiben gesperrt (#521)
- **KI-Zugriff über MCP:** Anhänge an Rechnungen hochladen (`upload_invoice_attachment`) und auflisten
  (`list_invoice_attachments`), mit denselben Grenzen wie in der Oberfläche, also bis 10 MB je Datei.
  Angebote bleiben außen vor. Die Antwort von `send_invoice` nennt jetzt die mitgesendeten Anhänge (#490, #502)
- **KI-Zugriff über MCP:** Anhänge einer Rechnung entfernen (`remove_invoice_attachment`), damit sich
  zum Beispiel ein doppelter Dateiname auflösen lässt (#500)
- **KI-Zugriff über MCP:** Eine Datei aus den eigenen Nextcloud-Dateien per Pfad an eine Rechnung hängen
  (`attach_invoice_attachment_from_files`), ohne sie als Base64 mitzuschicken. Die Datei in Nextcloud bleibt
  unverändert; Freigaben anderer Personen sind ausgenommen (#505)
- **SEPA-Mandate (WerkPlus):** Klienten übergeben Lastschriftmandate per API-Schlüssel (`POST /api/v1/mandates`) mit
  eigenen Rechten `mandates:create`, `mandates:read` und `mandates:revoke`. Die IBAN wird verschlüsselt
  gespeichert und nur maskiert ausgegeben. Beim Kunden sind die Mandate zu sehen und lassen sich widerrufen.
  Mandate und Oberfläche setzen die WerkPlus-Freischaltung `sepa_export` voraus (#334)
- **Zahlungsart an der Rechnung:** Überweisung, Bargeld oder SEPA-Lastschrift (WerkPlus) mit Mandat. Eine
  Lastschrift-Rechnung kündigt den Einzug an (Betrag, Einzugsdatum, gekürzte IBAN, Mandatsreferenz, Gläubiger-ID)
  und lässt sich nur mit aktivem Mandat, Gläubiger-ID und eingehaltener Vorabankündigung festschreiben. Die
  E-Rechnung trägt Zahlungsart 59 bzw. 10; auf Lastschrift- und Bar-Rechnungen entfällt der Girocode. Lastschrift
  und Skonto schließen sich aus; Mandate mit Kunde gelten nur für Rechnungen an diesen Kunden. Gläubiger-ID,
  Vorabankündigungsfrist und Einreichungsvorlauf stehen in den Einstellungen unter Bank (#334)
- **SEPA-Sammeldateien (WerkPlus):** Neue Ansicht „Lastschriften“. Fällige Lastschrift-Rechnungen auswählen und eine
  Sammeldatei im Format pain.008.001.08 (DK-Schema GBIC_5) erzeugen, je Basis- und Firmenlastschrift getrennt.
  Einzugsdaten richten sich nach dem TARGET-Bankkalender und dem Einreichungsvorlauf. Jede Rechnung und jedes
  Mandat wird beim Erzeugen neu geprüft; die Datei wird eingefroren und liefert bei jedem Download dieselben Bytes.
  „Als eingereicht markieren“ zählt den Einzug am Mandat und beendet einmalige und letztmalige Mandate, „Verwerfen“
  gibt die Rechnungen wieder frei. Eine Rechnung in einer offenen Datei lässt sich weder stornieren noch als bezahlt
  markieren. Offene Dateien lassen sich auch nach dem Ende der WerkPlus-Lizenz abschließen (#334)
- **Quellcode-Link:** In der Navigation führt „Quellcode (AGPL)“ zum Quellcode der installierten Version (#532)
- **Bankverbindung:** Ein abweichender Kontoinhaber lässt sich angeben und steht auf der Rechnung, in der E-Rechnung und
  im Girocode (#526)

### Changed

- **Kundenversand:** Der vorgeschlagene Mailtext beginnt mit „Guten Tag,“, wenn der Beleg keine eigene Anrede hat, auch
  beim automatischen Versand aus einer Serie
- **Kundenstamm:** Kundennummern werden auch in der Oberfläche und der REST-API beim Anlegen und Ändern
  ohne Beachtung von Groß- und Kleinschreibung auf Dubletten geprüft (#521)
- Neue Abhängigkeit `digitick/sepa-xml` 3.2.0 (LGPL-3.0-or-later) für die SEPA-Sammeldateien (#334)
- **Abhängigkeiten:** `axios` auf 1.22.0 aktualisiert; schließt die Sicherheitslücke GHSA-6746-99mh-37fc
- **API-Schlüssel:** Ein unbekanntes Recht beim Anlegen eines Schlüssels wird mit einer Fehlermeldung
  abgelehnt, statt still weggelassen zu werden. Bestehende Schlüssel sind nicht betroffen (#334)
- **KI-Zugriff über MCP:** Fachliche Fehler der Werkzeuge nennen zusätzlich den Fehlercode der
  REST-Schnittstelle, etwa `(error code: ATTACHMENT_EXISTS)` (#500)
- **KI-Zugriff über MCP:** Eine Anfrage darf jetzt bis 16 MiB groß sein (bisher 1 MiB), damit Anhänge
  bis 10 MB hineinpassen. Webserver und PHP müssen Anfragen dieser Größe zulassen (#502)

### Fixed

- **Handy-Ansicht:** Das Menüsymbol verdeckt die Seitenüberschrift nicht mehr, „Neuer Kunde“ ist nicht mehr abgeschnitten
- **Hintergrundjobs:** DATEV-Bestätigung, Nachziehen der Belege und Lizenzabgleich halten jetzt ihren Abstand ein. Bisher
  setzte jeder Seitenaufruf sie zurück, sodass sie bei jedem Cron-Lauf starteten
- **API-Schlüssel:** Die Tabelle passt wieder in ihre Karte und zeigt alle Rechte ungekürzt, „Widerrufen“ ist
  erreichbar. Auf dem Handy wird die Karte nicht mehr breiter als der Bildschirm (#517)
- **Rechnungseditor:** Das Summenfeld steht in „Steuer & Summen“ wieder oben rechts neben den Feldern (#528)
- **Rechnungs-PDF:** Eine lange Absenderzeile über der Empfängeradresse wird umbrochen statt abgeschnitten.
  Firmenadresse und Fußtext verlieren keine Buchstaben wie „ą“ oder „Å“ mehr (#525)
- **Textbausteine:** Eine Rechnung aus einem Angebot übernimmt die Standard-Textbausteine für Rechnungen, wenn im
  Angebot kein eigener Text steht. „Vorlage einfügen“ ist auch bei nur einem Baustein sichtbar (#522)

## [0.10.0] - 2026-12-14

Eigene Steuersätze und steuerfreie Inlandsumsätze, KI-Zugriff über MCP,
DATEV-Nachversand, ein neues Beleg-Layout und weitere Angaben auf Beleg und
E-Rechnung.

### Added
- **Konfigurierbare Steuersätze.** Die Steuersatz-Liste lässt sich in den
  Einstellungen pflegen (Prozent mit einer Nachkommastelle, z. B. 7,8 % für den
  Durchschnittssatz nach § 24 UStG), je Satz mit optionaler Beschriftung für
  die Steuerzeile in Beleg und E-Rechnung. Entwürfe folgen dem Stand;
  festgeschriebene Rechnungen und ihre Storno/Gutschrift behalten die eigene
  Aufschlüsselung (#379)
- **Steuerfrei (Inland).** Neuer Steuerfall für steuerfreie Inlandsumsätze
  (z. B. Vermietung/Verpachtung nach § 4 Nr. 12 UStG) mit Befreiungsgrund als
  Pflichtangabe. Der Beleg weist ihn in der E-Rechnung als Kategorie E mit
  Grund aus; 0 % bleibt der Nullsteuersatz und wird im Editor so benannt (#380)
- **Pflichtangaben der Firma.** Registergericht, Sitz, Geschäftsführung oder
  Vorstand und Webseite lassen sich in den Firmendaten pflegen. Sie stehen im
  Fuß des Belegs und in der E-Rechnung (BT-33) (#125, #307)
- **Beleg anpassen.** Position des Logos (links, mittig, rechts), Auswahl der
  Angaben im Infoblock und ein zusätzlicher Text im Fuß. Die USt-IdNr. des
  Kunden erscheint automatisch, wo sie Pflicht ist (#125)
- **Lieferantennummer je Kunde.** Am Kunden lässt sich die Nummer hinterlegen,
  unter der er uns als Lieferanten führt. Sie wird in Rechnung und Angebot
  übernommen, steht im Beleg und in der E-Rechnung (BT-29) (#329)
- **Kundennummer auf dem Beleg.** Unsere Kundennummer wird beim Auswählen des
  Kunden in Rechnung und Angebot übernommen und steht im Beleg und in der
  E-Rechnung (BT-46) (#465)
- **Rundungsausgleich für feste Endbeträge.** Rechnungen und Angebote lassen
  sich um wenige Cent nachjustieren, damit der Endbetrag exakt auf einen
  festen Bruttopreis fällt. Der Ausgleich wird gespeichert, im Beleg und in
  der E-Rechnung ausgewiesen (BT-114) und beim Stornieren vorzeichenverkehrt
  übernommen (#371)
- **KI-Zugriff über MCP (WerkPlus).** KI-Werkzeuge wie Claude, Cursor oder
  VS Code können Rechnungen, offene Posten, Kunden und Produkte lesen sowie
  Entwürfe anlegen und ändern, festschreiben, stornieren, per E-Mail versenden
  und als bezahlt markieren, jeweils mit den Rechten der angemeldeten Person.
  Anmeldung mit persönlichem Schlüssel oder per OAuth, jede Änderung steht im
  Audit-Log. Einrichtung in docs/mcp.md (#447)
- **DATEV-Versandstatus und Nachversand.** Scheitert die automatische Übergabe
  an DATEV beim Festschreiben oder Stornieren, trägt der Beleg den Status
  „Nicht an DATEV gesendet" statt ohne Status zu bleiben. Im Editor lässt sich
  die Rechnung oder der Stornobeleg per Knopfdruck erneut an DATEV senden, der
  Status wird danach aktualisiert. Bricht ein Versand mittendrin ab, zeigt der
  Beleg „Versand unklar“ und lässt sich nach 20 Minuten erneut senden (#25)

### Changed
- Wartung: nc-app-tooling 1.31.0. Das Release baut `vendor/` selbst aus `composer.lock` und prüft die Pakete vorher auf bekannte Sicherheitslücken; ein veralteter Arbeitsordner hält das Release nicht mehr auf.
- **Neues Standardlayout für Rechnung und Angebot.** Anschriftfeld und Falzmarken
  nach DIN 5008 Form B, Infoblock rechts neben der Anschrift, Zahlungssatz mit
  Verwendungszweck und Girocode neben dem Schlusstext. Firma, Kontakt,
  Bankverbindung, Steuernummern und Pflichtangaben stehen in fortlaufenden Zeilen
  im Fuß jeder Seite; leere Angaben fallen weg. Bereits festgeschriebene Belege
  behalten ihr PDF (#125)
- **Kontakt im App Store.** Die Kontaktadresse auf der App-Store-Seite ist
  jetzt support@werkwolke.de (#449)

### Fixed
- **Kein fremder Beleg nach Datenbank-Rücksicherung.** Wurde die Datenbank
  ohne die Nextcloud-Daten zurückgespielt, konnte eine neue Rechnung beim
  Festschreiben den abgelegten Beleg einer früheren Rechnung mit derselben ID
  übernehmen. Jetzt müssen Nummer, Datum, Betrag und Empfänger in der Datei zur
  Rechnung passen. Eine fremde Datei wird unverändert nach `documents/fremd`
  im App-Speicher verschoben, und die Rechnung bekommt ihren eigenen Beleg (#469)
- **Keine Ende-Meldung bei freier Lizenz.** Läuft eine von Hand ausgestellte
  freie Lizenz ab, auch nach einer Umstellung desselben Schlüssels von WerkPlus
  auf frei, kommt keine Benachrichtigung „WerkPlus ist nicht mehr aktiv“ mehr (#460)
- **Alte DATEV-Antwort ändert den Status nicht mehr.** Nach einem erneuten
  Versand an DATEV wird eine Antwort auf den früheren Versand ignoriert. Die
  Rechnung wartet weiter auf die Antwort zum neuen Versand (#478)

### Security
- **Abhängigkeiten aktualisiert.** smalot/pdfparser 2.15.0, masterminds/html5
  2.13.0 (GHSA-pj59-fvjc-74pp, GHSA-6c7p-58mg-f5jv) und phpmailer/phpmailer
  auf den aktuellen Stand gebracht (#480, #485)

## [0.9.3] - 2026-12-06

Auswertung des Umsatzes, mehr Klarheit rund um WerkPlus und Erweiterungen der
Rechnungs-API.

### Added
- **Auswertung.** Neuer Menüpunkt „Auswertung“ mit dem Umsatz für Jahr,
  Quartal, Monat, Kalenderwoche oder einen frei gewählten Zeitraum. Grundlage
  ist wahlweise das Rechnungsdatum (Soll-Versteuerung) oder der Zahlungseingang
  (Ist-Versteuerung, EÜR). Die Auswertung zeigt Netto, Umsatzsteuer und Brutto,
  aufgeteilt nach Steuersatz und Steuerfall (Kleinunternehmer, Reverse Charge,
  innergemeinschaftliche Lieferung, Ausfuhr), bei längeren Zeiträumen zusätzlich
  je Monat, darunter die einzelnen Belege. Export als CSV (für Excel und den
  Steuerberater) und als PDF. Stornos zählen mit ihrem eigenen Datum und
  negativem Betrag; Entwürfe und Angebote bleiben außen vor. Beigetragen von
  UteHaus (#362)
- **Ende von WerkPlus melden.** Endet WerkPlus für eine Nextcloud (Laufzeit
  abgelaufen, gekündigt oder gesperrt), bekommen die Nextcloud-Admins einmal eine
  Benachrichtigung, welche Funktionen von RechnungsWerk jetzt aus sind, mit Link
  zum Verlängern. Gespeicherte Daten bleiben erhalten (#456)
- **WerkPlus kaufen und Laufzeit sehen.** Unter Verwaltung › WerkPlus stehen
  je nach Stand „30 Tage testen“, „WerkPlus kaufen“, das Ende des
  Testzeitraums oder die gekaufte Laufzeit. Die Nextcloud-Admins bekommen 7 Tage
  und 1 Tag vor dem Testende sowie danach eine Erinnerung (#419)
- **Rechnungs-API: Filter.** `GET /api/v1/invoices` lässt sich nach
  Klientenreferenz, Status, Rechnungsdatum und Ausschnitt eingrenzen (#331)
- **Rechnungs-API: Idempotenzschlüssel.** `POST /api/v1/invoices` nimmt den Kopf
  `Idempotency-Key` an; eine Wiederholung legt keine zweite Rechnung an (#330)
- **Rechnungs-API: Fehlercodes.** Jede Fehlerantwort trägt neben dem Text ein
  festes Feld `code` (#332)

### Changed
- **API-Dokumentation.** Die Zahlenschreibweise ist dokumentiert; überschreibt
  RechnungsWerk einen Steuersatz, meldet die Antwort das unter `warnings` (#333)
- Abhängigkeiten aktualisiert

### Fixed
- **Überholte Erinnerungen verschwinden.** Erinnerungen zum Testzeitraum, die
  durch Kauf oder Verlängerung überholt sind, verschwinden aus der Glocke (#436)
- Der WerkPlus-Absatz der App-Beschreibung nennt die abgeleitete Kennung und
  die Werk-App-Versionen richtig (#433)

## [0.9.2] - 2026-11-17

Neuerungen jederzeit nachlesen, aufgeräumte Navigation und ein Sicherheitsfix
für das Nextcloud-Log.

### Added
- **Neuerungen nachlesen.** Der neue Punkt „Neuerungen“ unten im Menü zeigt
  alle bisherigen Neuerungen, die neueste Version zuerst (#425)

### Changed
- **Navigation wie in den anderen Werk-Apps.** Unten im Menü stehen jetzt
  Protokoll, Neuerungen, Einstellungen und Verwaltung. „Einstellungen“ enthält
  die persönlichen Angaben (Ansprechpartner), die App-weiten Einstellungen für
  Admins heißen jetzt „Verwaltung“ (#425)

### Security
- **Keine Schlüssel im Log.** Bei Fehlern in der Lizenzprüfung konnten der
  WerkPlus-Schlüssel und das Lizenz-Token über Fehlerprotokolle ins
  Nextcloud-Log gelangen, wenn PHP die Aufrufargumente mitprotokolliert. Das
  ist behoben (#429)

## [0.9.1] - 2026-11-16

Eine WerkPlus-Lizenz für alle Werk-Apps einer Nextcloud.

### Changed
- **Eine Lizenz je Nextcloud.** Der WerkPlus-Schlüssel liegt jetzt in einer
  gemeinsamen Ablage, die alle Werk-Apps dieser Nextcloud nutzen. Ein bereits
  hinterlegter Schlüssel wird einmalig übernommen. Die Kennung der Nextcloud
  wird aus der Instanz-ID abgeleitet und nicht mehr gespeichert (#421)
- **Nur Nextcloud-Admins ändern die Lizenz.** Schlüssel eintragen, Testzeitraum
  starten und Schlüssel entfernen dürfen nur noch Nextcloud-Admins, weil die
  Lizenz für alle Werk-Apps gilt. App-Admins sehen den Status und können
  „Jetzt prüfen“ nutzen (#421)

### Fixed
- **Lizenz-Erneuerung.** Ein vertippter neuer Schlüssel verzögert die
  Erneuerung des gültigen nicht mehr, die Wartezeit nach einem Fehlversuch
  liegt unter dem Takt des Hintergrundjobs, und der Lizenzzustand wird bei
  jeder Abfrage neu berechnet statt in langlaufenden Prozessen festzuhängen (#420)

## [0.9.0] - 2026-11-13

Richtiges Belegdatum auch kurz nach Mitternacht, WerkPlus ohne Größenklasse
und ein deutscher Betreff für die Kundenmail.

### Added
- **Zeitzone der Firma.** Neues Feld unter Einstellungen › Firma. Ohne Eintrag
  gilt die Zeitzone der Instanz, sonst Europe/Berlin. Die Auswahl zeigt die
  Zonen, die der Server kennt (#405)
- **Lizenzierte Mitarbeitende.** Ist die WerkPlus-Lizenz auf eine Zahl von
  Mitarbeitenden ausgestellt, zeigt Einstellungen › WerkPlus sie an (#412)

### Changed
- **WerkPlus ohne Größenklasse.** Aktivierung, Testzeitraum und Erneuerung
  fragen nicht mehr nach der Zahl der Mitarbeitenden. Die Auswahl
  „Mitarbeitende" entfällt, der gespeicherte Wert wird bei der nächsten
  Prüfung gelöscht (#412)
- **Betreff der Kundenmail.** Der vorgeschlagene Betreff ist fest deutsch
  („Rechnung RE-…", „Angebot …", „Stornorechnung …"), passend zu Mailtext und
  PDF. Bisher folgte er der Sprache der Oberfläche (#402)

### Fixed
- **Belegdatum nach Mitternacht.** Zwischen Mitternacht und 1 bzw. 2 Uhr
  deutscher Zeit bekamen Rechnungen, Stornos und Angebote das Datum des Vortags,
  am Jahreswechsel auch die Nummer aus dem alten Jahr. Datum, Nummernjahr,
  Fälligkeit und die Anzeige „überfällig" richten sich jetzt nach der Zeitzone
  der Firma (#405)
- **Storno eines Stornos.** Ein Stornobeleg lässt sich nicht mehr erneut
  stornieren, weder im Editor noch über die API. Bisher entstand dabei ein
  weiterer Beleg mit eigener Nummer. Bereits vorhandene bleiben unverändert (#408)

## [0.8.0] - 2026-11-11

Protokoll über alle Vorgänge an Rechnungen und Angeboten, Standard-Textbausteine
ab Werk, Anrede nach Kontosprache und Löschrecht für API-Schlüssel.

**Hinweis zum Update:** Instanzen ohne Textbausteine bekommen mit diesem Update
vier Standard-Bausteine. Neue Belege tragen dann Einleitung und Schluss, auch
im PDF. Das gilt auch dort, wo zuvor alle Bausteine bewusst gelöscht wurden.
Unter Textbausteine lassen sie sich ändern oder löschen.

### Added
- **Protokoll.** Ein neuer Bereich zeigt, wer was an Rechnungen und Angeboten
  getan hat: anlegen, ändern, löschen, festschreiben, versenden, bezahlt
  markieren, stornieren, annehmen, ablehnen und übernehmen, auch über
  API-Schlüssel. Der Editor zeigt die Einträge des jeweiligen Belegs. Vorgänge
  vor diesem Update sind nicht erfasst (#392)
- **DATEV im Protokoll.** Versand an DATEV, fehlgeschlagener Versand und die
  Rückmeldung von DATEV stehen als eigene Einträge im Protokoll (#395)
- **Standard-Textbausteine ab Werk.** Ist der Katalog leer, legt das Update
  einmalig vier deutsche Bausteine an: Einleitung und Schluss für Rechnungen
  und für Angebote. Bestehende Bausteine bleiben unberührt, gelöschte
  Standard-Bausteine kommen nicht wieder (#398)
- **Anrede nach Kontosprache.** „Deutsch (Persönlich)" duzt, „Deutsch
  (Förmlich)" siezt. „English (UK)" wird erkannt und folgt nicht mehr der
  Browsersprache (#397)
- **API-Schlüssel löschen eigene Entwürfe.** Neues Recht `invoices:delete`:
  Ein Schlüssel kann Entwürfe löschen, die er selbst angelegt hat. Fremde
  Belege antworten mit 404; bearbeitet eine Person den Entwurf, verliert der
  Schlüssel den Zugriff. Setzt WerkPlus voraus (#393)

### Changed
- Der Name eines API-Schlüssels ist im Protokoll für alle App-Nutzer sichtbar;
  die Einstellungen weisen beim Anlegen darauf hin (#393)

### Fixed
- **DATEV-Übergabe.** Eine bereits rausgegangene DATEV-Mail wird auch dann als
  gesendet gemeldet, wenn nur der Status nicht gespeichert werden konnte.
  Bisher stand dort „Versand fehlgeschlagen", was ein erneutes Senden und damit
  einen doppelten Upload bei DATEV nahelegte (#395)

## [0.7.0] - 2026-11-10

Registernummer für E-Rechnungen ohne USt-IdNr., gültige innergemeinschaftliche
Lieferungen, Rückfrage vor verlorenen Eingaben und die optionale
WerkPlus-Lizenz mit API-Schlüsseln.

### Added
- **Registernummer.** Neues Feld in Einstellungen › Firma (z. B. „HRB 12345,
  Amtsgericht Stuttgart"). Sie geht als Verkäuferkennung (BT-30) in die
  E-Rechnung und steht in der Fußzeile des Belegs. Solange weder USt-IdNr.
  noch Registernummer hinterlegt ist, weisen die Einstellungen und der
  Festschreiben-Dialog darauf hin: Steuerlich ist das unschädlich (BMF-Schreiben
  vom 15.10.2025, Rn. 35a), Prüfprogramme beim Empfänger melden aber einen
  Fehler (BR-CO-26). Keine Sperre (#386)
- **WerkPlus-Lizenz (optional).** Unter Einstellungen › WerkPlus lässt sich ein
  Schlüssel eintragen oder ein 30-tägiger Testzeitraum starten. Die Instanz holt
  sich damit bei api.werkwolke.de ein signiertes Token und prüft es danach
  lokal; erneuert wird in der Regel einmal pro Woche. Ohne Schlüssel nimmt
  RechnungsWerk erst Kontakt auf, wenn der Testzeitraum gestartet wird.
  Übertragen werden nur eine zufällige Kennung der Installation, die
  App-Version und eine Größenklasse, mit Schlüssel zusätzlich der Schlüssel,
  keine Belegdaten, Personendaten, Benutzer oder Dateien. Alle bisherigen
  Funktionen sind ohne Lizenz nutzbar (#335, #336)
- **API-Schlüssel für den Maschinenzugang.** Bearer-Schlüssel (`rwrk_…`) für
  die Rechnungs-API mit Rechten je Aktion und einstellbarem Ratenlimit; in der
  Datenbank liegt nur der Hash. Erste Funktion, die WerkPlus voraussetzt
  (#326, #361)
- **Musterrechnungen in der CI.** Jede Änderung erzeugt zwölf echte
  ZUGFeRD-PDFs (alle Steuerfälle, Storno, Sonderfälle) und prüft sie mit
  Mustang gegen EN 16931 und PDF/A-3 (#21)

### Changed
- **Einstellungen mit Bereichsauswahl.** Statt vierzehn Abschnitten
  untereinander steht links eine Auswahl in fünf Gruppen, rechts der gewählte
  Bereich. Angefangene Eingaben bleiben beim Wechsel erhalten (#350)
- **Festschreiben-Dialog kürzer.** Ein Satz statt vier; „Weitere Felder" im
  Editor ist geöffnet, sobald dort etwas eingetragen ist (#365)
- **Listen-Layout wie in WorkTime.** Lange Empfängernamen brechen um, statt die
  Aktionen aus dem Bild zu schieben (#364)
- AGPL-3.0-Lizenztext liegt als `LICENSE` bei

### Fixed
- **Innergemeinschaftliche Lieferungen waren nie gültige E-Rechnungen.** Es
  fehlten Lieferland, Leistungsdatum und USt-IdNr. (BR-IC-02/11/12). Die
  Lieferanschrift ist jetzt die Kundenanschrift, Festschreiben verlangt eigene
  und Kunden-USt-IdNr. sowie Leistungsdatum oder -zeitraum, und ein Storno
  übernimmt Datum bzw. Zeitraum des Originals (#21)
- **Ungespeicherte Eingaben gingen beim Wegnavigieren verloren.** Der Editor
  fragt jetzt „Weiter bearbeiten / Verwerfen", auch beim Neuladen der Seite
  (#349)
- **Produktauswahl.** Ein Klick ins Feld zeigt alle Produkte statt einer leeren
  Liste, ohne Produkte führt ein Hinweis zum Produktbereich, und ein
  eingefügtes Produkt füllt die leere Startzeile, statt eine zweite anzuhängen
  (#305, #346, #347)

### Security
- Abhängigkeiten aktualisiert, darunter symfony/validator und symfony/yaml
  (GHSA-4qpf-57w4-m3wc, GHSA-hwfg-qwvh-2wfx) sowie dompurify (#388)

## [0.6.0] - 2026-09-27

### Changed
- **Unterstützt werden jetzt Nextcloud 32 bis 35.** Nextcloud 35 ist geprüft
  und freigegeben: die Unit-Suite läuft grün gegen dessen OCP-Schnittstellen,
  keine der genutzten APIs wurde entfernt oder geändert (#309). Nextcloud 31
  fällt dafür weg — die Zeilensperre bei der Nummernvergabe gibt es dort nicht,
  Festschreiben, Stornieren und das Festschreiben von Angeboten liefen seit
  Juni 2026 in einen Fehler. Das ist jetzt ehrlich ausgewiesen, statt eine
  Kompatibilität zu versprechen, die es nicht gab (#319). Die PHP-Untergrenze
  der App bleibt bei 8.2; Nextcloud 35 selbst verlangt mindestens PHP 8.3

### Fixed
- **Festschreiben ohne Firmenname.** Waren die Grundeinstellungen noch leer,
  liess sich eine Rechnung festschreiben, aber es entstand kein Beleg: Die
  Nummer war vergeben, die Rechnung nach § 14 UStG unveränderlich, und der
  Download meldete nur „Die PDF-Erzeugung ist fehlgeschlagen." RechnungsWerk
  weist jetzt vor dem Festschreiben und vor dem Stornieren darauf hin, dass
  der Firmenname fehlt, und verbraucht dabei keine Nummer. Bereits entstandene
  Fälle holt der Nachzieh-Auftrag von selbst nach, sobald der Name hinterlegt
  ist (#313)
- **Festschreiben auf SQLite-Instanzen.** Auf Nextcloud-Installationen mit
  SQLite ließ sich keine Rechnung festschreiben, nicht stornieren und kein
  Angebot festschreiben — die Oberfläche meldete nur „Request failed with
  status code 500". Ursache war eine Zeilensperre bei der Nummernvergabe, die
  SQLite nicht kennt. Auf SQLite entfällt sie jetzt; doppelte Rechnungsnummern
  kann das nicht auslösen, weil SQLite ohnehin nur einen Schreiber zulässt
  (#319)
- **Adresszusatz und Ansprechpartner doppelten sich im Beleg.** Wer beim Kunden
  einen Ansprechpartner *und* einen Adresszusatz pflegte, bekam zwei fast gleiche
  Zeilen untereinander („z. Hd. Frau Meyer"), weil der Adressblock die Zeile
  zusätzlich aus dem Ansprechpartner ableitete — und der Platzhalter am
  Adresszusatz ausdrücklich dazu einlud, dasselbe noch einmal einzutragen. Der
  Ansprechpartner ist Kontakt, nicht Anschrift: Er steht jetzt nur noch in der
  E-Rechnung (BT-56), wo er immer hingehörte. Was in der Anschrift erscheint,
  entscheidet allein der Adresszusatz — auch ein „z. Hd. …" gehört dorthin, und
  ein Hinweis an beiden Pflegestellen sagt das. Künftige Belege sehen dadurch
  anders aus, wenn bisher nur der Ansprechpartner gepflegt war (#328)
- **Wartung:** Der wöchentliche Kompatibilitäts-Wächter und die Unit-Test-Läufe
  scheiterten an einem neuen Nextcloud-Major, sobald dieses die PHP-Untergrenze
  anhob — und zwar bevor ein einziger Test lief. Gemeldet wurde es trotzdem als
  „API-Änderung". Die Test-Läufe wählen die geprüften Nextcloud-Versionen jetzt
  passend zur PHP-Version des Laufs aus, und der Wächter benennt die beiden
  Ursachen getrennt. Zusätzlich wird gegen PHP 8.5 getestet (#309)

## [0.5.3] - 2026-09-21

Ein neues Fenster meldet Neuerungen direkt in der App, eine zusätzliche
Adresszeile für Kunden, und eine Sicherheitslücke im Protokoll geschlossen.

### Added
- **„Was ist neu?"-Fenster.** Nach einem Update zeigt RechnungsWerk einmal je
  Version kurz, was sich geändert hat, in Nutzersprache, mit einem Symbol je
  Eintrag und dem Hinweis, wo die Neuerung zu finden ist. Wegklickbar, kehrt
  nicht zurück, und bei einer frischen Installation erscheint es gar nicht
  erst. Die Inhalte liegen als Datei im App-Paket, es wird nichts von fremden
  Servern nachgeladen (#308)
- **Adresszusatz beim Kunden.** Eine freie Zeile zwischen Firmenname und
  Straße, etwa „z. Hd. Frau Meyer", „Gebäude B" oder „c/o …". Sie steht auf der
  Rechnung und wird in der E-Rechnung als eigene Adresszeile übergeben
  (EN16931 BT-50), nicht mit der Straße verklebt. Beim Festschreiben wird der
  Zusatz mit eingefroren, ein Umzug des Kunden ändert also keine alte Rechnung
  (#304)

### Security
- **SMTP- und IMAP-Passwort landeten im Protokoll.** Schlug ein Mailversand
  fehl, schrieb Nextcloud die Ausnahme samt Aufrufargumenten nach
  `nextcloud.log`, und darin stand die Zugangskonfiguration im Klartext,
  Passwort inklusive. Die Zugangsdaten stecken jetzt in einem Objekt mit
  privaten Feldern, im Protokoll erscheint nur noch der Klassenname.

  **Betroffen:** Installationen mit eigenem SMTP-Konto in der App, bei denen
  mindestens ein Versand fehlschlug. Wer dazugehört, sollte das Mail-Passwort
  wechseln und alte Protokolle prüfen. Ohne eigenes SMTP-Konto läuft der
  Versand über den Nextcloud-Systemmailer, dort gehen keine Zugangsdaten durch
  diesen Code (#314)

### Fixed
- **Der Ablageordner bleibt nach dem Speichern stehen.** In den
  Grundeinstellungen wirkte das Feld nach dem Speichern leer, obwohl der Ordner
  gesetzt war. Der Ordner war die ganze Zeit korrekt hinterlegt, nur die
  Anzeige fiel weg (#301)

### Changed
- Französische Übersetzung der Oberfläche (#299)

## [0.5.2] - 2026-08-27

Zwei Verbesserungen aus Anwender-Feedback: der saubere Einstieg in eine bereits
laufende Rechnungsnummern-Folge und ein leichter auffindbarer Weg, hinterlegte
Produkte in eine Rechnung zu übernehmen.

### Added
- **Die nächste Rechnungsnummer lässt sich setzen.** In den Einstellungen kann
  der Startwert der laufenden Nummer vorgegeben werden, um an eine bestehende
  Nummernfolge anzuknüpfen (z. B. bei „RE-2026-0143" einsteigen). Nummern lassen
  sich nur vorwärts setzen, nie unter eine bereits vergebene — die gesetzliche
  Einmaligkeit nach §14 UStG bleibt gewahrt (#270)

### Changed
- **Produkte lassen sich bei der Rechnungserstellung direkt suchen und
  einfügen.** An die Stelle des unauffälligen „Aus Produkt"-Menüs tritt ein
  Suchfeld „Produkt suchen und einfügen …" in der Positions-Leiste: Tippen
  schlägt passende Produkte mit Preis und Einheit vor, die Auswahl fügt die
  Position ein. Frei getippte Positionen bleiben unverändert möglich (#273)

## [0.5.1] - 2026-08-19

Drei Verbesserungen aus der praktischen Nutzung: ein häufig gewünschter kleiner
Komfort beim Bezahlt-Markieren, ein Anzeigefehler bei der DATEV-Spalte und — am
wichtigsten — eine Speicher-Falle in den Einstellungen, die beim Einrichten wie
Datenverlust wirken konnte.

### Added
- **Das Zahldatum lässt sich nachträglich anpassen.** Der Klick auf die
  Bezahlt-Checkbox setzt weiterhin sofort das heutige Datum. Neu: Die Anzeige
  „bezahlt am {Datum}" in der Rechnungsliste ist jetzt anklickbar und öffnet ein
  kleines Datumsfeld, vorbelegt mit dem gesetzten Datum — so lässt sich eine
  Zahlung, die an einem anderen Tag einging, ohne Umweg korrigieren (#257)

### Fixed
- **Die DATEV-Spalte erscheint jetzt sofort beim Öffnen der Rechnungsliste.**
  Bisher war sie an die asynchron nachgeladenen Einstellungen gebunden und
  fehlte beim Kaltstart, bis dieser Fetch durch war. Jetzt hängt die Anzeige an
  den mit der Liste gelieferten DATEV-Status, sodass die Icons zeitgleich mit
  den Rechnungen erscheinen (#237)
- **Speicherfehler in den Einstellungen sind nicht mehr unsichtbar.** Der Server
  lehnt beim Speichern die gesamte Anfrage ab, wenn ein einziges Feld ungültig
  ist (z. B. eine unvollständige E-Mail-Adresse). Die Fehlermeldung stand oben,
  der Speichern-Button unten — wer unten klickte, sah nichts und hielt das
  Speichern für erfolgt. Jetzt scrollt jede Fehlermeldung in den sichtbaren
  Bereich, und die drei E-Mail-Felder werden schon vor dem Absenden geprüft und
  namentlich benannt (#265)

## [0.5.0] - 2026-08-14

Ein Release für alle, die die App auf Englisch bedienen: Fehlermeldungen kamen
bisher auf Deutsch zurück, und fünf Texte blieben trotz vorhandener Übersetzung
deutsch. Dazu zwei Anzeigefehler, die von außen gemeldet wurden, und eine
Integritätsmeldung, die seit der ersten PDF-Erzeugung auftrat.

### Added
- **Fehlermeldungen aus dem Backend sind übersetzbar.** `IL10N` wurde bisher an
  genau einer Stelle benutzt, die übrigen 48 benutzersichtbaren Meldungen waren
  hart deutsch. Die Zahlenprüfung (`NumberInput`) wirft dafür jetzt prosafrei:
  die Ausnahme trägt nur den Sachverhalt, den Satz formuliert eine eigene
  Klasse mit `IL10N`. Damit bleibt die Klasse statisch und deckungsgleich mit
  ihrem Frontend-Zwilling (#235)

### Fixed
- **Das freie Einheitenfeld war neben der Einheitenauswahl nur noch als Strich
  zu sehen.** Beide Elemente stehen mit voller Zellenbreite in einer Zelle, die
  nicht umbrechen kann — welches von beiden zusammenfällt, entschied der
  Browser. Das freie Feld sitzt jetzt in der zweiten Zeile neben der
  Beschreibung, wo der Platz ohnehin vorhanden ist; Spaltenbreiten und
  Zeilenhöhe bleiben unverändert. In der schreibgeschützten Ansicht erscheinen
  beide Felder nur noch, wenn sie einen Wert tragen. Gemeldet von @myssv (#238)
- **Die Integritätsprüfung meldete nach jeder PDF-Erzeugung zwei zusätzliche
  Dateien.** dompdf legte seinen Font-Cache innerhalb des eigenen Pakets ab,
  also in einem signierten Verzeichnis. Der Cache liegt jetzt unter dem
  Nextcloud-Temp-Pfad; ist der gemeinsame Ordner nicht benutzbar, wird auf
  einen Ordner je Aufruf ausgewichen statt zurück in die Auslieferung (#241)
- **Fünf Texte erschienen in der englischen Oberfläche auf Deutsch**, obwohl die
  Übersetzung vorhanden war: vor den Auslassungspunkten steht im Quellcode ein
  geschütztes Leerzeichen, in den Übersetzungsdateien ein normales. Beim
  Draufschauen sind beide Zeichenketten identisch, deshalb prüft das jetzt eine
  Maschine. Acht fehlende DATEV-Texte ergänzt, fünfzehn Altlasten entfernt
  (#234)
- **Ordner- und Logoauswahl in den Einstellungen** liefen über `OC.dialogs`,
  das seit Nextcloud 30 veraltet ist und beim Klicken gebrochen wäre, nicht beim
  Bauen. Ersetzt durch den FilePicker aus `@nextcloud/dialogs`; ein Abbruch
  erzeugt keine Fehlermeldung mehr (#221)

### Changed
- **Das JavaScript-Bundle wird als ES-Modul ausgeliefert** statt als iife. Der
  FilePicker lädt seine Komponente per dynamischem Import, was Code-Splitting
  erzwingt — das iife-Format kann das nicht. Das alte Bundle wird beim Update
  entfernt (#221)

## [0.4.1] - 2026-08-11

Mengen und Preise blieben beim Speichern nicht zuverlässig stehen. Gemeldet von
@yummiweb (#223), und beim Prüfen kam ein zweiter Fall derselben Ursache heraus,
der Beträge schon beim ersten Speichern verfälschte.

### Fixed
- **Mengen und Preise bleiben über Speichern und Wiederöffnen unverändert.** Die
  Menge steht mit drei Nachkommastellen in der Datenbank, wird also als „1.000"
  geliefert, wobei der Punkt ein Dezimaltrennzeichen ist. Dieser Wert lief
  unverändert ins Eingabefeld, wo er seit 0.3.1 regelkonform als deutsche
  Tausendertrennung gelesen wurde: aus der Menge 1 wurde beim nächsten Speichern
  1000, aus 10,00 € Zeilensumme 10.000,00 €. Gespeicherte Werte werden jetzt in
  die Schreibweise des Feldes gewandelt, statt ungewandelt hineinzulaufen.
  Nebenbei verschwindet damit die alte Anzeige-Merkwürdigkeit, dass die Menge 1
  als „1.000" dastand (#223)
- **Preise mit drei Nachkommastellen wurden beim ersten Speichern um den Faktor
  1000 verfälscht.** Das Preisfeld war ein Zahlenfeld des Browsers und lieferte
  deshalb immer Maschinenformat mit Punkt: 1,234 € kam als „1.234" an und wurde
  serverseitig deutsch als 1.234,00 € gelesen. Preis und Menge sind jetzt beide
  Textfelder in deutscher Schreibweise und werden von derselben Regel
  ausgewertet. Wer die Regelung mit vier Nachkommastellen nutzt, sollte seine
  Standardpreise und offenen Entwürfe prüfen (#223)
- Die Beschriftung des aktiven Filters über der Rechnungs- und Angebotsliste war
  praktisch unsichtbar: heller Text auf hellem Grund, gemessener Kontrast 1,00.
  Ursache war die Nextcloud-Variable `--color-primary-element-text-dark`, die
  nicht „dunkler Text" bedeutet, sondern „Text für das dunkle Primärelement", und
  auf Nextcloud 34 zu fast Weiß auflöst. Jetzt 13,63 (#217)

### Changed
- Zahleneingaben werden nur noch in deutscher Schreibweise gelesen: das Komma
  trennt die Nachkommastellen, der Punkt die Tausender. Englische und gemischte
  Schreibweisen wie „12.5" oder „1,234.5" werden jetzt mit einer erklärenden
  Meldung abgelehnt, statt anhand des letzten Trennzeichens gedeutet zu werden.
  Diese Deutung war die Ursache des Fehlers oben, denn sie lässt „1.234" zwischen
  1234 und 1,234 offen. Im Preisfeld sind dadurch die Pfeiltasten des Browsers
  entfallen; ein negativer Preis wird weiterhin abgelehnt (#223)
- Der Entwicklungs-Build verlangt jetzt Node `^22.14 || ^24 || >=26`. Das betrifft
  nur, wer die App selbst baut; für den Betrieb ändert sich nichts. Nachtrag zu
  0.4.0, wo die Anforderung mit angehoben wurde, ohne hier zu stehen

## [0.4.0] - 2026-08-08

Festgeschriebene Rechnungen sind jetzt wirklich unveränderlich. Bisher entstand
jedes PDF bei jedem Zugriff neu, aus den zu diesem Zeitpunkt gültigen
Einstellungen. Eine bereits ausgestellte E-Rechnung konnte sich dadurch
nachträglich ändern und ungültig werden.

### Changed
- **Der Beleg einer festgeschriebenen Rechnung wird beim Festschreiben abgelegt
  und ab dann ausgeliefert**, statt bei jedem Zugriff neu zu entstehen. Damit
  bekommen Download, Kundenversand, DATEV-Übergabe und die Ablage in Nextcloud
  Files garantiert dieselbe Datei; vorher konnten zu einer Rechnung drei
  verschiedene Dokumente existieren. Der Beleg ist nur einmal beschreibbar, seine
  Prüfsumme steht am Datensatz, und der Dateiname ist mit eingefroren. Die Ablage
  liegt im app-eigenen Speicher und damit in jeder Instanz-Sicherung, nicht im
  Dateibaum des Nutzers, wo sie versehentlich zu ändern wäre (#181)
- Der Kleinunternehmer-Fall steht jetzt an der Rechnung statt in den
  Einstellungen. Ein Wechsel zwischen Kleinunternehmerregelung und
  Regelbesteuerung ist ein völlig normaler, einmaliger Vorgang. Er machte vorher
  aus jeder älteren 19-%-Rechnung rückwirkend eine steuerfreie: das eingebettete XML
  wies `CategoryCode E` und 0,00 % aus, bei weiterhin ausgewiesenen 19,00 € Steuer.
  Ein solches Dokument widerspricht sich selbst und verletzt EN 16931 (#181)
- Bestandsrechnungen werden im Hintergrund nachgezogen, in Häppchen und ohne
  Wartungsmodus. Nachträglich erzeugte Belege sind als solche gekennzeichnet und
  im Rechnungseditor ausgewiesen: sie stimmen inhaltlich, entsprechen im Aussehen
  aber dem heutigen Stand und nicht dem, was der Kunde damals bekommen hat. Für
  Bestandsrechnungen ist das Original-Aussehen nicht wiederherstellbar (#181)

### Fixed
- Einzelpreise werden serverseitig aus der Eingabe berechnet und geprüft. Bisher
  rechnete allein der Browser und schickte die fertige Zahl. Dem Server war nicht
  anzusehen, ob `95` als 0,0095 € oder als 95 € gemeint war. Betrifft
  Rechnungspositionen und den Standardpreis im Produktkatalog (#180)
- Ein Storno übernimmt den Steuerfall der Original-Rechnung statt der aktuellen
  Einstellungen. Sonst hätte die Gutschrift zu einer 19-%-Rechnung nach einem
  Wechsel der Besteuerungsform 0 % ausgewiesen (#181)

### Abhängigkeiten und Infrastruktur
- phpmailer auf 7.1.1 angehoben. Der Mailversand wurde damit real geprüft, der
  Anhang bleibt der eingefrorene Beleg
- Frontend-Werkzeuge und Bibliotheken aktualisiert: vite 8, @nextcloud/l10n 3,
  vue-router 5, pinia 4, @nextcloud/vue 9.9. Der Sprung auf vue-router 5 war ohne
  pinia 4 nicht möglich und beseitigt zugleich eine doppelte Router-Version im
  Abhängigkeitsbaum
- GitHub-Actions auf checkout 7, setup-node 7 und github-script 9
- Dependabot zielt jetzt auf `develop` und gruppiert Minor- und Patch-Updates
- Der Workflow, der Issues beim Merge nach `develop` schließt, wertet Code in
  PR-Texten nicht mehr als Anweisung

## [0.3.1] - 2026-08-07

Fehlerbehebungen aus Rückmeldungen von Nutzern. Zwei der Fehler erzeugten
stillschweigend falsche Werte auf Rechnungen, die an Kunden gehen.

### Fixed
- Kontakte aus dem Nextcloud-Adressbuch lassen sich wieder übernehmen. Das
  vCard-Feld für das Land enthält laut Standard einen frei geschriebenen Namen,
  iOS und Outlook tragen dort „Deutschland" oder „Germany" ein. Der Wert lief
  ungeprüft in eine Spalte für den zweistelligen Ländercode, wodurch das
  Speichern des Entwurfs mit einem Fehler 500 abbrach und keine Vorschau mehr
  erzeugt werden konnte. Ländernamen werden jetzt in beiden Sprachen erkannt
  und umgesetzt, inklusive Schreibvarianten wie „Oesterreich" (#167)
- Mengen und Einzelpreise in deutscher Schreibweise werden korrekt gelesen.
  Bisher brach eine achtstellige Menge wie `99.999.999` mit einem Fehler 500 ab,
  und eine Eingabe von `1.000` wurde ohne jeden Hinweis als 1 gespeichert, was
  die Rechnung um den Faktor 1000 verfälschte. Dasselbe traf den Einzelpreis,
  dort ohne Fehlermeldung als Warnsignal. Nicht lesbare Eingaben werden jetzt
  mit einer verständlichen Meldung abgelehnt statt geraten (#157)
- Die Spaltenbreiten der Positionstabelle passen wieder zum Inhalt. Seit 0.3.0
  waren alle Spalten gleich breit, wodurch die Bezeichnung viel zu früh umbrach,
  während die USt-Spalte Platz verschwendete (#157)
- Die Kopfzeile der Positionstabelle bleibt bei jeder Akzentfarbe lesbar. Die
  Schrift war fest weiß und verschwand auf hellen Firmenfarben; sie wechselt
  jetzt auf Schwarz, wenn Weiß nicht mehr trägt. Die gewählte Farbe selbst
  bleibt unverändert (#171)
- Das Auswahlfeld für die Akzentfarbe öffnet nicht mehr den Farbdialog des
  Betriebssystems, der sich unter macOS nicht wieder schließen ließ (#171)
- Das ausgelieferte JavaScript enthält keinen Entwicklungscode mehr. Das
  Bundle ist dadurch rund 100 KB kleiner und die Konsole bleibt frei von
  Hydrations- und Prop-Warnungen (#168)

### Added
- Ein Musterstreifen in den Einstellungen zeigt beim Wählen der Akzentfarbe,
  wie die Kopfzeile der Positionstabelle auf der Rechnung aussehen wird,
  inklusive der daraus folgenden Schriftfarbe (#171)
- Die Spalte für die Bezeichnung heißt im PDF jetzt wie im Editor
  „Bezeichnung" statt „Beschreibung" (#157)

### Security
- dompdf auf 3.1.6 angehoben. Die Version schließt laut Release Notes gemeldete
  Sicherheitslücken; dompdf erzeugt das Rechnungs-PDF

### Changed
- Weitere Abhängigkeiten aktualisiert: dompurify, fast-xml-parser, immutable,
  postcss, fast-uri, brace-expansion, js-yaml

## [0.3.0] - 2026-07-23

### Added
- Textbausteine: eine verwaltete Bibliothek wiederverwendbarer Anrede-/
  Einleitungs- und Schlusstexte, getrennt für Rechnungen und Angebote. Je
  Dokumenttyp und Textbereich gibt es genau einen Standard-Baustein, der neue
  Dokumente vorbefüllt; weitere Bausteine lassen sich im Editor per Klick
  einfügen. Neuer Menüpunkt „Textbausteine" (#126, #141)
- Kleinunternehmer-Hinweis (§ 19 UStG): der Hinweistext auf der Rechnung ist
  jetzt frei konfigurierbar (#141)
- Datums-Variablen `{MM}` (Monat) und `{DD}` (Tag) für die Rechnungs- und
  Angebotsnummer, zusätzlich zu `{YYYY}`/`{YY}`/`{####}` (#143)
- Weitere Einheiten zur Auswahl: kWh, Liter, Meter, Kilometer, m², Gramm, Tonne
  (gültige UN/ECE-Codes, E-Rechnung bleibt valide) (#146)
- Einzelpreise mit bis zu 4 Nachkommastellen (z. B. Energie 0,3456 €/kWh); die
  Rundung auf ganze Cent erfolgt einmal beim Zeilenbetrag, Summen bleiben
  zweistellig (#147)
- Freitext-Einheiten: frei benannte Einheiten (z. B. „Personen", „Sitzung") für
  Editor und PDF; die eingebettete E-Rechnung nutzt weiterhin einen gültigen
  generischen Einheitencode (#153)

### Changed
- Kleinunternehmer (§ 19 UStG): Rechnungen und Angebote zeigen keine „0 %"-USt-
  Spalte und keine „Steuerfrei 0,00 €"-Zeile mehr; da netto = brutto erscheint
  nur der Gesamtbetrag mit dem § 19-Hinweis. Die eingebettete XML bleibt
  unverändert korrekt (Kategorie „E") (#144)
- Bei einem Angebot ist der Leistungszeitraum nicht mehr als § 14-UStG-
  Pflichtangabe ausgewiesen, sondern als optionaler „Geplanter Leistungszeitraum"
- Einheitliche Bedienung der Verwaltungslisten (Textbausteine, Kunden, Produkte):
  Zeile anklickbar zum Bearbeiten, direkte Icon-Aktionen statt „…"-Menü

### Fixed
- Lange Produktnamen und Beschreibungen sprengen die Positionstabelle im PDF
  nicht mehr; die Spalten bleiben stabil und die Einheit bricht nicht mehr in
  eine neue Zeile um (#145)

## [0.2.0] - 2026-07-18

### Added
- Angebote: Angebote mit eigenem Nummernkreis erstellen, festschreiben und
  als PDF versenden. Ein eigener Menüpunkt „Angebote" führt zu einer eigenen
  Liste mit Status (Offen, Abgelaufen, Angenommen, Abgelehnt, Übernommen,
  Revidiert). Angebote haben ein „Gültig bis"-Datum (§ 148 BGB) und eine
  optionale Freibleibend-Kennzeichnung (§ 145 BGB), die als Hinweis auf dem
  PDF erscheint. Der Angebots-Nummernkreis (Standard `AN-{YYYY}-{####}`) ist
  in den Einstellungen unabhängig von den Rechnungen konfigurierbar (#111)
- In Rechnung übernehmen: ein festgeschriebenes Angebot lässt sich per
  Knopfdruck in einen neuen Rechnungs-Entwurf überführen – Positionen und
  Empfänger werden übernommen, die Rechnung referenziert die Angebotsnummer,
  das Angebot wird als „übernommen" markiert (#111)
- Angebot revidieren: aus einem festgeschriebenen Angebot lässt sich eine
  überarbeitbare Revision erstellen. Sie erhält beim Festschreiben eine
  Revisionsnummer (`AN-…-1`, `-2`, …), das Ursprungsangebot wird als
  „revidiert" markiert (#111)

## [0.1.8] - 2026-07-17

### Added
- Zahlungsstatus verfolgen: Rechnungen lassen sich in der Liste als bezahlt
  markieren; der Status (offen, überfällig, bezahlt) ist auf einen Blick
  sichtbar – überfällige Rechnungen sind hervorgehoben, bezahlte gedämpft
  dargestellt. Eine Filterleiste (Alle/Offen/Überfällig/Bezahlt) zeigt zusätzlich
  die Summe der offenen Beträge. Ein Standard-Zahlungsziel in den Einstellungen
  belegt neue Rechnungen vor (#117)

## [0.1.7] - 2026-07-15

### Added
- Rechnung duplizieren: eine bestehende Rechnung lässt sich per Knopfdruck
  in der Rechnungsliste als Vorlage für eine neue, bearbeitbare Rechnung
  übernehmen. Empfänger, Positionen, Referenzen, Notizen und Textbausteine
  werden kopiert; die neue Rechnung startet als Entwurf ohne Nummer.
  Stornobelege sind davon ausgenommen (#124)

### Fixed
- Kunde anlegen: Das Speichern schlug fehl, sobald ein Zahlungsziel
  gesetzt war (#122)
- Das DATEV-„gesendet"-Symbol in der Rechnungsliste wird nur noch
  angezeigt, wenn die DATEV-/IMAP-Anbindung eingerichtet ist. Ohne
  IMAP-Konfiguration lief der automatische Abgleich ohnehin nie, sodass
  der Status sonst dauerhaft ohne Wirkung sichtbar blieb (#127)

## [0.1.6] - 2026-07-13

### Fixed
- App-Installation auf Nextcloud 31 und 32 schlug fehl mit
  „Primary index name on 'oc_rechnungswerk_invoice_item' is too long".
  Die unterstützten Datenbanken (SQLite/MySQL/PostgreSQL) sind jetzt in
  der info.xml deklariert, wodurch Nextclouds Oracle-Namenslimit-Prüfung
  nicht mehr greift (#118)

## [0.1.5] - 2026-07-11

### Added
- Neue Referenzfelder auf der Rechnung: Vertragsnummer (BT-12) und
  Objekt-/Projektkennung (BT-18). Beide stehen strukturiert im
  E-Rechnungs-XML und als Meta-Zeilen im PDF (#41)
- Notizen/Hinweise auf der Rechnung: frei formulierbare Textzeilen,
  sichtbar im PDF und als Notiz (BT-22) im E-Rechnungs-XML (#41)

### Changed
- Anrede/Einleitung und Schlusstext stehen jetzt auch im E-Rechnungs-XML
  (BT-22) und nicht mehr nur im PDF (#41)
- Stornobelege übernehmen die Referenzen der Originalrechnung
  (Bestell-, Referenz-, Vertragsnummer, Leitweg-ID, Objektkennung)
- Generische freie Felder (Key-Value) werden nicht weiterverfolgt;
  bestehende Einträge bleiben als Notizen lesbar (#41)

### Fixed
- Rechnungseditor übernimmt beim Wechsel von einer Rechnung zu
  „Neue Rechnung" keinen alten Formularzustand mehr (#109)
- Esc schließt Modals auch dann, wenn der Fokus in einem Eingabefeld
  liegt (#107)

## [0.1.4] - 2026-07-11

### Added
- Rechnungsvorschau für Entwürfe: Vorschau-Button im Editor zeigt das PDF vor
  dem Festschreiben. Deutlich als ENTWURF gekennzeichnet (Wasserzeichen,
  Banner, ohne E-Rechnungs-XML) (#94)
- Konfigurierbares Dateinamen-Schema für erzeugte PDFs mit Platzhaltern
  {nummer}, {YYYY}/{MM}/{DD}, {kunde}, {typ}. Gilt einheitlich für Download,
  Kundenmail und DATEV-Mail, mit Live-Vorschau in den Einstellungen (#37)
- Automatische Ablage festgeschriebener Rechnungen (inkl. Stornos) in einen
  Nextcloud-Ordner (auch Team-/Gruppenordner), optional mit
  Jahres-Unterordnern; Komfort-Ablage, kein revisionssicheres Archiv (#38)
- Girocode: optionaler EPC-Bezahl-QR-Code (EPC069-12) neben der
  Bankverbindung. Banking-Apps übernehmen Empfänger, Betrag und
  Verwendungszweck automatisch; nie auf Stornos oder Entwurfs-Vorschauen (#79)

### Changed
- Neue Runtime-Abhängigkeit bacon/bacon-qr-code für das QR-Rendering

## [0.1.3] - 2026-07-08

### Added
- Nummernkreis-Modus: fortlaufend über Jahre vs. jährlicher Reset, umschaltbar
  in den Einstellungen (#39)
- Persönlicher Bereich „Mein Kontakt": eigener Verkäufer-Ansprechpartner pro
  Nutzer, füllt neue Rechnungen automatisch vor (#47)
- Einheit „Monat" für Rechnungspositionen (#76)

### Fixed
- Kontakt-E-Mail aus den Einstellungen wird auf Rechnung und E-Rechnung korrekt
  verwendet, statt der Nextcloud-Konto-Mail (#86)
- Rechnungstexte: Einleitung erscheint wieder, Schlusstext steht genau einmal
  unten (keine Dopplung, korrekte Platzierung) (#76)

### Security
- Sicherheitsupdates der Frontend-Abhängigkeiten: dompurify, js-yaml,
  vite/esbuild (Advisories behoben, npm audit clean)

## [0.1.2] - 2026-07-05

### Added
- Nextcloud 34 wird unterstützt (`max-version` auf 34 angehoben)
- Kundenverwaltung: eigene Customer-Entität mit Erfassung, Bearbeitung und Übernahme
  in die Rechnung

### Fixed
- Storno als rechtssichere E-Rechnung: Korrekturrechnung mit typeCode **384**
  und negativen Beträgen (EN16931 / §14c UStG), Referenz auf die stornierte Rechnung
  (BT-25/BT-26); Beleg heißt „Stornorechnung" statt „Gutschrift" (#64, #65)
- Storno-Dialog eindeutig beschriftet, doppeltes „Cancel" behoben (#64)
- DATEV-Rückkanal (IMAP): RFC-2047-Q-Encoding wird versionsstabil dekodiert (PHP 8.2)

### Changed
- DATEV-Rückkanal nutzt einen eigenen schlanken IMAP-Client statt `webklex/php-imap`
  (deutlich kleineres Release, unter dem App-Store-Größenlimit) (#51)
- Anzeigename und Marken-Strings durchgängig auf „RechnungsWerk" vereinheitlicht

## [0.1.1] - 2026-06-26

### Added
- Spendenlink (Ko-fi) in der App-Beschreibung / im App Store

## [0.1.0] - 2026-06-25

Erster öffentlicher Release im Nextcloud App Store. Rechnungen und E-Rechnungen
(ZUGFeRD/EN16931) erstellen, an Kunden versenden und automatisch an DATEV übergeben.

### Added
- E-Rechnung (ZUGFeRD/EN16931): CII-XML + branded PDF/A-3 (`ZugferdService`),
  vollständiger Feldexport — Leistungsdatum/-zeitraum (BT-72/BG-14),
  Bestell-/Referenznummern (BT-13/14), Verkäufer-/Käufer-Ansprechpartner (BG-6/BG-9),
  USt-Sonderfälle (Reverse-Charge, innergemeinschaftlich, Ausfuhr)
- DATEV-Übergabe: automatischer E-Mail-Versand der ZUGFeRD-PDF an die DATEV-Upload-Mail
  beim Festschreiben und beim Stornieren; optionales eigenes SMTP-Konto
- DATEV-Rückkanal (IMAP): Background-Job wertet Empfangsbestätigungen aus
  (In-Reply-To-Matching), Status gesendet → bestätigt; optionaler Papierkorb-Cleanup
  bestätigter Quittungen (Admin-Einstellung, Default aus)
- Verkäufer-Ansprechpartner pro Rechnung (Kaskade Rechnung → NC-Konto → Firmenkontakt)
- Status-Anzeige als flache Icons + Legende in Liste und Editor; Einstellungen
  in der Navigation unten links (NC-Konvention)
- Zahlungsbedingungen (It. 4a): Zahlungsziel (Tage), automatisch berechnetes
  Fälligkeitsdatum beim Festschreiben und Skonto-Hinweis — Migration v0.1.1
  (`payment_term_days`, `due_date`, `discount_terms`) + Editor-Sektion
- Rechnungs-Editor + Liste (It. 3): `InvoicesView` mit Status-Chips und
  `InvoiceEditorView` (Rechnungsdaten · Empfänger · Positionen · Steuer&Summen · Texte)
- Editierbare Positionstabelle mit Live-Summen + USt-Aufschlüsselung (Client-Vorschau,
  Server autoritativ), Produkt-Übernahme aus dem Katalog, §19-konforme 0%-Erzwingung
- Empfänger-Auswahl aus Nextcloud-Kontakten (`ContactController` + `OCP\Contacts\IManager`)
  mit Tipp-Vorschlägen und Auto-Befüllung
- Lifecycle in der UI: Entwurf speichern → Festschreiben (Bestätigung, endgültige Nummer,
  read-only) → Stornieren (Stornobeleg)
- l10n de/en erweitert (120 Keys)

### Added (frühere Iterationen)
- Stammdaten + Produktkatalog (It. 2): `ProductService`/`ProductController`
  (`/api/v1/products` CRUD) und `SettingsController` (`/api/v1/settings`)
- Frontend `ProductsView` (Tabelle + Editor-Modal) und `SettingsView` (gegliedertes
  Formular: Firma/Bank/Branding/Nummernkreis/Steuer/Versand/Standardtexte) mit
  §19-Bestätigungsdialog und Live-Vorschau der Rechnungsnummer
- Pinia-Stores, typisierter API-Client, Geld-Helfer (Cent↔€), l10n de/en
- Unit-Tests für `ProductService`
- _(Logo-Auswahl via NC-Files-Picker bewusst auf It. 4 / PDF-Branding verschoben)_
- Initiale App-Grundstruktur (Vue 3 + Vite + @nextcloud/vue 9, PHP 8.2 OCP)
- App-Navigation mit Platzhalter-Views: Rechnungen, Produkte, Einstellungen
- Datenmodell + Persistenz-Schicht: Entities/Mapper für Invoice, InvoiceItem,
  Product, Settings (Geld in Cents, Steuer in Basispunkten, owner-scoped)
- DB-Migration v0.1.0 (4 Tabellen)
- `InvoiceCalculator` (Zeilensummen, Steueraufschlüsselung pro Satzgruppe,
  Rechnungsnummern-Formatierung) mit Unit-Tests
- `InvoiceService` mit Lifecycle (Entwurf → Festschreiben → Storno) und
  `SettingsService` (per-Owner-Stammdaten, jahresbasierter Nummernkreis)
- REST-API `/api/v1/invoices` (CRUD + `/commit`, `/cancel`)

[Unreleased]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.12.0...HEAD
[0.12.0]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.9.3...v0.10.0
[0.9.3]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.9.2...v0.9.3
[0.9.2]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.9.1...v0.9.2
[0.9.1]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.9.0...v0.9.1
[0.9.0]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.5.3...v0.6.0
[0.5.3]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.5.2...v0.5.3
[0.5.2]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.5.1...v0.5.2
[0.5.1]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.4.1...v0.5.0
[0.4.1]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.3.1...v0.4.0
[0.3.1]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.1.8...v0.2.0
[0.1.8]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.1.7...v0.1.8
[0.1.7]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.1.6...v0.1.7
[0.1.6]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.1.5...v0.1.6
[0.1.5]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.1.4...v0.1.5
[0.1.4]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.1.3...v0.1.4
[0.1.3]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/cpcMomentum/rechnungswerk/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/cpcMomentum/rechnungswerk/releases/tag/v0.1.0
