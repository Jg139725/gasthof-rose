# Brauerei Gasthaus Rose, Kaufbeuren – Website (GRUND WEB)

Statische One-Page-Website: `index.html`, `style.css`, `script.js` – läuft auf GitHub Pages
(https://jg139725.github.io/gasthof-rose/).

## Stand (Termin mit Inhaber, Dez. 2026)
- Öffnungszeiten: Mo–Sa 11–20 Uhr, warme Küche durchgehend 11:30–20 Uhr, Sonntag Ruhetag
- Telefon: 08341 97 17 469 · Kartenzahlung möglich · 100 Plätze innen, 100 außen
- Reservierung per WhatsApp (öffnet WhatsApp mit vorbereiteter Nachricht)
- Inhaber: Antonio Ringo Pisanu · Steuernummer 125/258/60920

## Noch offen
- **E-Mail-Adresse** fürs Impressum (Pflichtangabe)
- **WhatsApp-Nummer** bestätigen – aktuell `4983419717469` (= 08341 97 17 469) in `script.js` → `WHATSAPP_NUMBER`
- **Speisekarte**: Gerichte/Preise in `index.html` (Abschnitt `#karte`) sind noch Beispiele

## Öffnungszeiten ändern
In `index.html` (Liste `#hoursList`) **und** in `script.js` (`OPENING_HOURS`, `KITCHEN`) anpassen.
`KITCHEN` steuert die Uhrzeiten im Reservierungsformular, `OPENING_HOURS` den Live-Status „Jetzt geöffnet“.

## Fotos
Aktuell: Fassade, Logo und Galerie-Fotos – ausgeschnitten aus dem Facebook-Titelbild.
Weitere Fotos unter `assets/img/` ablegen und im HTML per `data-img` eintragen (ideal: ca. 1600 px breit, JPG).

## Design
Farben und Schriften zentral oben in `style.css` (`:root`). Keine externen Fonts/Tracker → DSGVO-freundlich.

## Updates & Browser-Cache
GitHub Pages lässt Browser Dateien 10 Minuten zwischenspeichern. Nach Änderungen an `style.css` oder `script.js`
in allen HTML-Dateien die Versionsnummer erhöhen (`style.css?v=…`, `script.js?v=…`).
