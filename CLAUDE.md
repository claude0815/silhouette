# Vom Pixel zum Schnitt

Lern-Web-App für Oberstufe und Studierende: Ein Pixelbild wird Schritt für Schritt in Schnittpfade (SVG) umgewandelt und an einen Silhouette-Schneideplotter geschickt. Jeder Verarbeitungsschritt ist sichtbar.

Die vollständigen Anforderungen stehen in `docs/ANFORDERUNGEN.md`. Lies sie vor jeder größeren Aufgabe und halte dich an die Ausbaustufen dort.

## Feste Vorgaben

- Reine statische Browser-App: kein Server, kein Tracking, keine externen Ressourcen zur Laufzeit.
- Deployment auf GitHub Pages per GitHub Actions. Pfade bleiben relativ (`base: './'`), damit die App unter ihrer eigenen Subdomain und unter jeder anderen Adresse läuft. Service Worker und Manifest ebenso.
- Keine Abhängigkeiten, die eigene HTTP-Header brauchen (SharedArrayBuffer, WASM-Threads).
- Lizenz GPL-2.0-or-later. Fremdcode nur mit GPL-2.0-kompatibler Lizenz übernehmen und dabei die Copyright-Hinweise behalten. Lizenzen am Original prüfen, nicht am Wrapper-Paket.
- Ziel-Browser: Chrome und Edge auf macOS und Windows. Fehlende Browser-Schnittstellen (WebUSB, Web Bluetooth) erkennen und verständlich erklären.
- Oberfläche auf Deutsch, alle Texte zentral gesammelt.
- Die didaktischen Algorithmen (Schwellwert, Otsu, Marching Squares, Douglas-Peucker, Bézier-Glättung) selbst implementieren, lesbar und auf Deutsch kommentiert. Der Code ist auch Lernmaterial.
- Das SVG-Dokument ist die gemeinsame Grundlage: Simulation, Export und Cutter lesen nur daraus.
- Cutter-Zugriff nur über die gemeinsame Cutter-Schnittstelle (Simulation, WebUSB, Web Bluetooth). Die Übersetzung in GPGL-Befehle ist eine reine Funktion mit Tests.

## Veröffentlichung, Impressum und Datenschutz

Diese Seite läuft unter einer eigenen Subdomain von svscoding.de. Impressum und Datenschutzhinweis liegen zentral im
Repo `startseite`. Bei jeder Änderung gilt:

- Jede HTML-Seite hat im `<head>`: `<meta name="robots" content="noindex, nofollow">`
- `robots.txt` im Wurzelordner der ausgelieferten Seite ist eine Kopie von `src/robots.txt` aus `startseite`:
  Suchmaschinen dürfen abrufen (nur so sehen sie das `noindex`), KI-Trainings-Crawler sind ausgesperrt.
  Nie `Disallow: /` für alle.
- Pfade bleiben relativ, die Seite muss unter jeder Adresse laufen.
- Links „Impressum“ (`https://svscoding.de/impressum/`) und „Datenschutz“ (`https://svscoding.de/datenschutz/`)
  sind von jeder Ansicht aus in höchstens zwei Klicks erreichbar. Kein eigenes Impressum, keine eigene
  Datenschutzseite.
- Keine Anfragen an fremde Server zur Laufzeit: keine CDNs, keine Google Fonts, keine eingebetteten Videos, keine
  Statistik, keine Cookies. Normale Links nach außen sind erlaubt.
- Name, Anschrift und E-Mail-Adresse der verantwortlichen Person stehen nie im Repo, auch nicht in Commits, Issues,
  Pull Requests, Testdaten oder Screenshots.
- Die Adresse der Seite nicht in README, Repo-Beschreibung oder Website-Feld eintragen.
- Speichert die App etwas Neues auf dem Gerät oder nutzt sie neu Kamera, USB, Bluetooth o. Ä., muss der Eintrag
  `datenschutz` in `projekte.json` im Repo `startseite` angepasst werden.
- Die Links stehen in den Fußzeilen von App (`src/app/App.tsx`) und Testseite (`src/cutter-test/CutterTest.tsx`),
  Adressen in `src/umzug.ts`. Der Umzugshinweis dort erscheint nur unter der alten github.io-Adresse und kann
  entfallen, sobald die Subdomain läuft.

## Reihenfolge

1. Stufe 0: Machbarkeitstest Cutter als minimale, eigenständige Testseite.
2. Stufe 1: Kern-Pipeline, verknüpfte SVG-Ansicht, Schnitt-Simulation, Export als SVG und DXF.
3. Danach Stufen 2 bis 4 laut `docs/ANFORDERUNGEN.md`.

## Befehle

- `npm run dev`: Entwicklungsserver (http://localhost:5173, Testseite unter `/cutter-test.html`)
- `npm test`: alle Tests einmal (Vitest), `npm run test:watch` im Beobachtungsmodus
- `npm run test:e2e`: Browsertests (Playwright, `e2e/`) gegen den gebauten Stand; baut vorher. Lokal ist Chromium vorinstalliert, `@playwright/test` ist deshalb auf 1.63.0 festgelegt.
- `npm run typecheck`: nur Typprüfung
- `npm run build`: Typprüfung und Build nach `dist/` (mit `base: './'`)
- `npm run preview`: gebauten Stand lokal ansehen (unter http://localhost:4173/)

## Aufbau

- Preact mit `@preact/signals`, TypeScript, Vite, Vitest.
- `index.html` → `src/app/`: die App (Zustand `zustand.ts`, Worker-Anbindung `rechner.ts`, `Bildansicht.tsx`, Schrittansichten in `schritte/`, Lizenzseite `Ueber.tsx` unter `#ueber`). Neue Bibliotheken dort mit Lizenztext eintragen. `cutter-test.html` → `src/cutter-test/`: Testseite Stufe 0 (Zustand in `zustand.ts`, Bericht in `bericht.ts`).
- `src/i18n/de.ts`: alle Texte der Oberfläche.
- `src/cutter/`: Cutter-Schnittstelle (`types.ts`), Geräteprofile (`profile.ts`), reine GPGL-Übersetzung (`gpgl.ts`), Transportschicht (`transport.ts`), gemeinsamer Treiber `GpglCutter`, Übertragungswege `webusb.ts`, `bluetooth.ts` und `SimulatedCutter`. Protokoll und Quellen: `docs/protokoll.md`.
- `src/pipeline/`: Bildverarbeitung als reine Funktionen (Graustufen, Schwellwert/Otsu, Entrauschen, Marching Squares, Douglas-Peucker, Bézier-Glättung, SVG erzeugen). Koordinaten in Pixeln, Ursprung oben links.
- `src/pipeline/ablauf.ts`: führt die Schritte aus und rechnet nur ab dem ersten geänderten Schritt neu. `src/worker/`: Rechendienst im Web Worker.
- `src/svg/`: SVG lesen (`dokument.ts`: Elementbaum, Formen als Pfade, Stile; `pfad.ts`: d-Attribut fehlertolerant mit Textpositionen je Zahl, Bögen; `transform.ts`; `bearbeiten.ts`: Punkte ziehen; `groesse.ts`: Größe und Lage über width/height/viewBox; `spiegeln.ts`: Spiegelgruppe für Flexfolie) und in Linienzüge in mm zerlegen. Grundlage für Export, Simulation und Cutter.
- `src/checks/`: Cutter-Checks als reine Funktionen. `src/werkstatt/beispiele.ts`: Prüfungen der Mini-Aufgaben; Texte und Beispiel-SVGs in `src/i18n/beispiele.de.ts` (jede Aufgabe mit Musterlösung).
- `src/app/dokument.ts`: zentrales SVG-Dokument (folgt dem Nachzeichnen bis zur ersten eigenen Änderung). `src/app/werkstatt/`: SVG-Werkstatt (CodeMirror-Editor, Vorschau, Erklärer, Checks, Beispiele), wird erst bei Bedarf geladen.
- `src/app/schneiden/`: Bereich „Schneiden“ (Verbindung, Status, Voreinstellungen, Mattenvorschau, Senden, Abbrechen). Material-Ausgangswerte in `src/cutter/voreinstellungen.ts` (Schätzwerte bis zum Machbarkeitstest).
- `src/simulation/`: Schnittreihenfolge (`reihenfolge.ts`) und Fahrten aus GPGL-Befehlen mit Kennzahlen und Zeitplan (`fahrten.ts`). Die Simulation liest dieselben Befehle wie der Cutter.
- `src/export/`: DXF-Export (`dxf.ts`, Format R12, mm, y gespiegelt) und Testformen.
- Tests liegen neben dem Code als `*.test.ts`; Browsertests in `e2e/*.spec.ts` (laufen auch in GitHub Actions vor dem Deployment).
- `src/offline/`: Service Worker (Dateiliste schreibt `offline-plugin.ts` beim Bauen) und Anmeldung; neue Versionen erst nach Bestätigung aktiv.
- `src/programm/`: „SVG per Programm“ (Zeichen-API, Worker mit Zeitlimit); Vorlagen in `src/i18n/programme.de.ts`. `src/werkzeuge/bruecken.ts`: automatische Brücken; `src/werkzeuge/versatz.ts`: Konturen versetzen über eine Abstandskarte (Reiter „Werkzeuge“ der Werkstatt).
- `.github/workflows/deploy.yml`: Tests, Build und Browsertests bei jedem Push, Deployment auf GitHub Pages nur von `main`.
- Unterlagen für den Machbarkeitstest: `docs/machbarkeitstest/` (Ablauf, Windows/WinUSB).
- Plan und Entscheidungen: `docs/PLAN.md`.
