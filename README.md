# Brauerei Gasthaus Rose, Kaufbeuren – Website (GRUND WEB)

Statische One-Page-Website: `index.html`, `style.css`, `script.js` – läuft direkt auf GitHub Pages.

## Vor Veröffentlichung ersetzen (alles mit `PLATZHALTER` im Code markiert)
- **Adresse & Telefon**: von Facebook übernommen (Obstmarkt 2, 87600 Kaufbeuren · 08341 9717469). Noch offen: E-Mail-Adresse, Inhaber, USt-ID
- **Öffnungszeiten**: in `index.html` (Liste) **und** in `script.js` → `OPENING_HOURS` (steuert Live-Status „Jetzt geöffnet“ und die Uhrzeiten im Reservierungsformular). Danach in `script.js` `SHOW_LIVE_STATUS = true` setzen (Live-Status ist bis dahin ausgeblendet)
- **Speisekarte**: Gerichte/Preise in `index.html` (Abschnitt `#karte`)
- **Texte „Das Haus“** + Zahlen (Plätze innen/Freisitz)
- **Reservierungsformular**: in `action="https://formsubmit.co/RESERVIERUNG@GASTHOF-ROSE.DE"` die echte E-Mail eintragen. Beim ersten Absenden schickt FormSubmit eine Bestätigungsmail. `_next` auf die volle URL setzen, z. B. `https://www.gasthof-rose.de/danke.html`
- **Impressum/Datenschutz**: mit echten Angaben vervollständigen

## Fotos
Aktuell drin: Fassade, Logo und 4 Galerie-Fotos – ausgeschnitten aus dem Facebook-Titelbild (Brauerei Gasthaus Rose, Kaufbeuren).
Weitere Fotos unter `assets/img/` ablegen und im HTML per `data-img` eintragen (ideal: ca. 1600 px breit, als JPG komprimiert).

## Design
Farben und Schriften zentral oben in `style.css` (`:root`). Keine externen Fonts/Tracker → DSGVO-freundlich.

## Updates & Browser-Cache
GitHub Pages lässt Browser Dateien 10 Minuten zwischenspeichern. Nach Änderungen an `style.css` oder `script.js` deshalb in allen HTML-Dateien die Versionsnummer erhöhen (`style.css?v=…`, `script.js?v=…`).
