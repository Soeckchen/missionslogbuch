# Missionslogbuch — PC-Lernplan (Erster Entwurf)

Interaktive Web-App zum 35-Tage-PC-Anfänger-Lernplan. Läuft komplett offline
über den lokalen Speicher des Browsers (`localStorage`) — es gibt keinen
Server, keine Datenbank, keine Internetverbindung nach der Installation nötig.

## Zwei Ansichten

- **Trainee-Modus** 🎮 — Tagesansicht mit Warm-up, Lernimpuls, Mission
  (abhakbare Schritte), Tastaturanteil und Abschluss. Ein Tag wird per
  Klick „zur Bewertung“ eingereicht, sobald alle Punkte erledigt sind.
- **Tutor-/Eltern-Modus** 🧭 — Missionsboard (Fortschrittsübersicht aller
  35 Tage), Session-Vorbereitung (alle Anleitungen + Materialhinweise pro
  Tag) und Badge-Vergabe (Bewertungs-Warteschlange + Badge-Vault mit
  manueller Vergabe/Rücknahme).

Alle Daten bleiben lokal auf dem Gerät (`localStorage`). Es wird nichts
irgendwohin gesendet.

## Als Desktop-App installieren

Damit der Browser den „Installieren“-Button anbietet, muss die App über
`http://` statt `file://` geöffnet werden (Browser-Vorgabe für PWAs).
Zwei einfache Wege:

**Option A — mit Node.js** (falls installiert):
```
node serve.js
```
Dann `http://localhost:8420` im Browser öffnen.

**Option B — mit Python** (falls installiert):
```
python3 -m http.server 8420
```
Dann `http://localhost:8420` im Browser öffnen.

**Installieren:**
In Chrome/Edge erscheint rechts in der Adressleiste ein Installieren-Symbol
(⊕ bzw. Bildschirm-Symbol) — anklicken → „Installieren“. Die App startet
danach wie ein normales Desktop-Programm, mit eigenem Fenster und Icon,
und funktioniert auch offline (Service Worker cached alle Dateien beim
ersten Start).

## Ordnerstruktur

```
pc-lernplan-app/
├── index.html      Grundgerüst / Struktur
├── styles.css       Design-System
├── data.js          Alle 35 Tage, Wochen & Badges (Lehrplan-Inhalte)
├── app.js           App-Logik, Zustand, localStorage
├── manifest.json     PWA-Manifest (Name, Icon, Startmodus)
├── sw.js            Service Worker (Offline-Cache)
├── serve.js         Minimaler lokaler Server (keine Abhängigkeiten)
└── icons/icon.svg   App-Icon
```

## Bekannte Grenzen dieses ersten Entwurfs

- Kein Mehrbenutzer-/Cloud-Sync — der Fortschritt lebt nur im Browser des
  jeweiligen Geräts. Browser-Daten löschen = Fortschritt weg (bewusst
  einfach gehalten für den ersten Entwurf).
  Ein „Zurücksetzen“-Button in der Seitenleiste erlaubt einen bewussten Reset.
- Tastatur-Zeitmessung an Tag 7/14/34 ist ein manuelles Eingabefeld
  (mm:ss) statt eines eingebauten Stoppuhr-/Tippgeschwindigkeits-Tests.
- Icon ist ein einfaches SVG-Platzhalter-Design.

Diese Punkte eignen sich gut fürs Refinement.
