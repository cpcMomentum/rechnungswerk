# RechnungsWerk

Schlanke Nextcloud-App zum Erstellen von Rechnungen und **E-Rechnungen** (ZUGFeRD/EN16931)
für deutsche Unternehmen — mit frei wählbarem Empfänger pro Rechnung und automatischer
Übergabe an DATEV.

## Features (MVP)

- Aufgeräumter Rechnungs-Editor (Positionen, Maßeinheit, USt pro Zeile, Live-Summen)
- ZUGFeRD-Erzeugung (PDF/A-3 + eingebettetes EN16931-CII-XML)
- GoBD-konforme Festschreibung (Entwurf → festgeschrieben → Storno/Gutschrift)
- Automatische DATEV-Übergabe per Upload Mail beim Festschreiben
- Kundenversand: PDF-Download und In-App-Versand (Empfänger aus Nextcloud-Kontakten), auf Wunsch mit weiteren Anhängen je Beleg
- E-Rechnungen prüfen: erhaltene ZUGFeRD-, Factur-X- und XRechnung-Dateien lesen und auf Fehler prüfen (Vorprüfung)
- Aufträge mit Abschlags- und Schlussrechnungen (WerkPlus)
- Serienrechnungen (WerkPlus) nach Zeitplan: Entwurf, festgeschrieben oder gleich versendet
- SEPA-Lastschriften (WerkPlus) als Sammeldatei für die Bank
- Produktkatalog für wiederkehrende Leistungen
- Umsatzbericht für Jahr, Quartal, Monat oder Woche — nach Rechnungsdatum oder Zahlungseingang, mit Export als CSV und PDF
- Stammdaten/Einstellungen (Nummernformat, Firmendaten, Logo, Standardtexte, §19)

## Entwicklung

```bash
npm install
npm run dev      # Vite Dev-Server
npm run build    # Produktions-Build nach js/ + css/
```

## Lizenz

AGPL-3.0-or-later

RechnungsWerk ist kostenlos und Open Source. Wer die Weiterentwicklung
unterstützen möchte, findet mit WerkPlus optionale Zusatzfunktionen für alle
Werk-Apps. Welche es für RechnungsWerk gibt, steht auf
https://werkwolke.de/funktionen#rechnungswerk
