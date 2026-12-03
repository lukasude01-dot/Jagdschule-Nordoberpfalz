# Jagdschule Nordoberpfalz – Website

Website der Jagdschule Nordoberpfalz (Tobias Gleißner, Leuchtenberg).

## Aufbau

- `index.html` – Seitengerüst (Navigation über `#`-Adressen, z. B. `#jagdschule`, `#hundemeute`)
- `app.js` – gesamte Logik als eigene Datei, damit die Content-Security-Policy keine Inline-Skripte erlauben muss
- `img/` – alle Fotos als WebP
- `fonts/` – Schriftart Carlito, lokal eingebunden (keine Google Fonts)
- `.htaccess` – Sicherheits-Header (CSP u. a.), HTTPS-Weiterleitung, Caching
- `robots.txt`

## Vor dem Livegang offen

- Anfrageformular an einen Versanddienst anbinden (aktuell wird nichts versendet)
- Datenschutzerklärung: Hosting-Anbieter eintragen
- Impressum: USt-ID prüfen
- Meta-Pixel nur mit Einwilligung (Cookie-Banner)
- Einwilligung der abgebildeten Personen für alle Fotos einholen
