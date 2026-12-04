# Jagdschule Nordoberpfalz – Website

Website der Jagdschule Nordoberpfalz (Tobias Gleißner, Leuchtenberg).

## Aufbau

- `shell.html` – Seitengerüst (Quelle). `index.html` und die Ordner pro Seite werden daraus mit `python3 tools/prerender.py .` erzeugt – nach jeder Änderung an `shell.html` oder `app.js` neu bauen.
- `index.html`, `<seite>/index.html` – fertig gerenderte Seiten mit echtem Text für Google und KI-Crawler (Navigation über `#`-Adressen, z. B. `#jagdschule`, `#hundemeute`)
- `app.js` – gesamte Logik als eigene Datei, damit die Content-Security-Policy keine Inline-Skripte erlauben muss
- `img/` – alle Fotos als WebP
- `fonts/` – Schriftart Carlito, lokal eingebunden (keine Google Fonts)
- `.htaccess` – Sicherheits-Header (CSP u. a.), HTTPS-Weiterleitung, Caching
- `robots.txt`, `sitemap.xml`, `llms.txt` – Suchmaschinen und KI-Crawler
- `img/og.jpg` – Vorschaubild beim Teilen von Links

## Vor dem Livegang offen

- Anfrageformular an einen Versanddienst anbinden (aktuell wird nichts versendet)
- Datenschutzerklärung: Hosting-Anbieter eintragen
- Impressum: USt-ID prüfen
- Meta-Pixel nur mit Einwilligung (Cookie-Banner)
- Einwilligung der abgebildeten Personen für alle Fotos einholen
