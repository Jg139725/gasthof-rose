# Gasthof Rose – Website (GRUND WEB)

Statische One-Page-Website: `index.html`, `style.css`, `script.js` – läuft direkt auf GitHub Pages.

## Vor Veröffentlichung ersetzen (alles mit `PLATZHALTER` im Code markiert)
- **Adresse, Telefon, E-Mail**: `index.html` (Anfahrt, Reservierung, Footer), `impressum.html`, `datenschutz.html`
- **Öffnungszeiten**: in `index.html` (Liste) **und** in `script.js` → `OPENING_HOURS` (steuert Live-Status „Jetzt geöffnet“ und die Uhrzeiten im Reservierungsformular)
- **Speisekarte**: Gerichte/Preise in `index.html` (Abschnitt `#karte`)
- **Texte „Das Haus“** + Zahlen (Plätze innen/Biergarten)
- **Reservierungsformular**: in `action="https://formsubmit.co/RESERVIERUNG@GASTHOF-ROSE.DE"` die echte E-Mail eintragen. Beim ersten Absenden schickt FormSubmit eine Bestätigungsmail. `_next` auf die volle URL setzen, z. B. `https://www.gasthof-rose.de/danke.html`
- **Google-Maps-Link**: `query=` mit echter Adresse ergänzen
- **Impressum/Datenschutz**: mit echten Angaben vervollständigen

## Fotos
Aktuell drin: Fassade, Logo und 4 Galerie-Fotos – ausgeschnitten aus dem Facebook-Titelbild (Brauerei Gasthaus Rose, Kaufbeuren).
Weitere Fotos unter `assets/img/` ablegen und im HTML per `data-img` eintragen (ideal: ca. 1600 px breit, als JPG komprimiert).

## Design
Farben und Schriften zentral oben in `style.css` (`:root`). Keine externen Fonts/Tracker → DSGVO-freundlich.
