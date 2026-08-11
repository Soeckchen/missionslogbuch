/* ============================================================
   PC-Anfänger-Lernplan — Curriculum-Daten (35 Tage / 5 Wochen)
   ============================================================ */

const WEEKS = [
  { id: 1, title: "Ich beherrsche den PC", level: 1, levelName: "PC Rookie", icon: "🖥️" },
  { id: 2, title: "Ich beherrsche meine Dateien", level: 2, levelName: "File Explorer", icon: "📁" },
  { id: 3, title: "Ich finde mich im Internet zurecht", level: 3, levelName: "Web Scout", icon: "🌐" },
  { id: 4, title: "Ich kann digitale Dokumente erstellen", level: 4, levelName: "Office Creator", icon: "📝" },
  { id: 5, title: "Ich werde Digital Pro", level: 6, levelName: "Digital Pro", icon: "🏆" },
];

// Alle vergebbaren Badges, in Vergabe-Reihenfolge
const BADGES = [
  { id: "windows-rookie",  emoji: "🖥️", name: "Windows Rookie",  day: 7,  condition: "Woche-1-Challenge vollständig ohne Hilfe geschafft." },
  { id: "file-detective",  emoji: "📁", name: "File Detective",  day: 14, condition: "Eigene Ordnerstruktur mit ≥ 3 sinnvollen Unterordnern eigenständig erstellt." },
  { id: "web-scout",       emoji: "🌐", name: "Web Scout",       day: 21, condition: "Vollständige eigene Recherche inkl. Quellenvergleich & sicherem Download." },
  { id: "office-creator",  emoji: "📝", name: "Office Creator",  day: 28, condition: "Inhalte erfolgreich zwischen ≥ 2 Office-Programmen übertragen." },
  { id: "security-scout",  emoji: "🛡️", name: "Security Scout",  day: 31, condition: "Passwortsicherheit, Datenschutz & Updates mit eigenen Worten erklärt." },
  { id: "troubleshooter",  emoji: "🔧", name: "Troubleshooter",  day: 33, condition: "5-Schritte-Troubleshooting-Prozess selbstständig durchlaufen." },
  { id: "keyboard-master", emoji: "⌨️", name: "Keyboard Master", day: 34, condition: "Messbare Verbesserung gegenüber dem Startwert (Tag 7) bei Zeit/Fehlerzahl." },
  { id: "digital-pro",     emoji: "🏆", name: "Digital Pro",     day: 35, condition: "Abschlussprojekt vollständig (Word + Excel + PowerPoint) fertiggestellt." },
];

// Jeder Tag: warmup, lernimpuls, missionSteps[], tastatur{title,duration,content}, abschluss, badgeId (optional), prep (Vorbereitungshinweis für Tutor, optional)
const DAYS = [
{ day:1, week:1, title:"Erster Kontakt",
  warmup:"PC/Laptop einschalten, warten bis der Desktop sichtbar ist. Beobachten, was beim Start passiert.",
  lernimpuls:"Was ist der Desktop? Was ist ein Icon? Unterschied Linksklick (auswählen/öffnen), Rechtsklick (Menü) und Doppelklick (Programm öffnen).",
  missionSteps:[
    "Mit der Maus langsam über den Bildschirm fahren, Zeigerbewegung beobachten.",
    "Ein Desktop-Icon mit Linksklick anklicken (wird markiert).",
    "Dasselbe Icon per Rechtsklick anklicken → Kontextmenü ansehen → wieder schließen.",
    "Ein Icon per Doppelklick öffnen (z. B. Papierkorb).",
    "Geöffnetes Fenster mit X oben rechts schließen.",
    "Ein Icon per Drag & Drop verschieben.",
    "PC ordnungsgemäß herunterfahren: Start → Ein/Aus → Herunterfahren."
  ],
  tastatur:{title:"Grundstellung finden", duration:"2–3 Min.",
    content:"Zeigefinger links auf F, rechts auf J (tastbare Erhebung). Restliche Finger: links A S D F, rechts J K L Ö. Daumen locker auf der Leertaste. 10× abwechselnd F/J antippen, ohne hinzuschauen."},
  abschluss:"Reflexion: „Was war heute neu?“ Mini-Challenge: PC selbstständig ein-/ausschalten.",
  prep:"Kein Material nötig – PC startklar bereitstellen." },

{ day:2, week:1, title:"Tastatur kennenlernen",
  warmup:"Grundstellung von Tag 1 wiederholen (F/J ertasten).",
  lernimpuls:"Tastaturbereiche: Buchstabenblock, Zahlenreihe, Funktionstasten F1–F12, Pfeiltasten, Sondertasten (Strg, Alt, Shift, Enter, Leertaste).",
  missionSteps:[
    "Editor/Notepad öffnen (Windows-Taste → „Editor“ → Enter).",
    "Jeden Tastaturbereich benennen und eine Taste antippen.",
    "Enter 3× drücken, Wirkung beobachten.",
    "Rücktaste (⌫) zum Löschen nutzen.",
    "Grundreihe „asdf jköl“ mehrfach tippen.",
    "Notepad ohne Speichern schließen."
  ],
  tastatur:{title:"Grundreihe festigen", duration:"5 Min.",
    content:"Tasten A S D F (links), J K L Ö (rechts). Übung: „asdf asdf“, „jköl jköl“, „asdf jköl“ im Wechsel – ohne hinzuschauen."},
  abschluss:"Mini-Challenge: Grundreihe fehlerfrei tippen.",
  prep:"—" },

{ day:3, week:1, title:"Desktop & Taskleiste",
  warmup:"Grundreihe (asdf jköl) 1 Minute wiederholen.",
  lernimpuls:"Taskleiste: Start-Button, angeheftete Programme, geöffnete Fenster als Symbole, Uhrzeit/Datum.",
  missionSteps:[
    "Start-Button anklicken, Startmenü ansehen.",
    "Im Startmenü „Rechner“ suchen und öffnen.",
    "Rechner-Symbol in der Taskleiste identifizieren.",
    "Zweites Programm öffnen (z. B. Editor).",
    "Zwischen beiden Programmen über die Taskleiste wechseln.",
    "Ein Programm per Rechtsklick auf Taskleisten-Symbol schließen.",
    "Datum/Uhrzeit unten rechts anklicken, Kalender ansehen."
  ],
  tastatur:{title:"Neue Buchstaben: E, I", duration:"5 Min.",
    content:"Mittelfinger nach oben: links E, rechts I. Übung: „ei“, „sie“, „die“, „fide“. Kombination: „sie das dies leid“."},
  abschluss:"Mini-Challenge: Programm nur über Startmenü + Taskleiste öffnen/schließen.",
  prep:"—" },

{ day:4, week:1, title:"Fenster verwalten",
  warmup:"Tippübung Grundreihe + E/I.",
  lernimpuls:"Fensterelemente: Minimieren, Maximieren, Schließen, Snap (Fenster an Bildschirmrand ziehen).",
  missionSteps:[
    "Drei Programme öffnen (Editor, Rechner, Explorer).",
    "Ein Fenster minimieren, über Taskleiste wieder öffnen.",
    "Ein Fenster maximieren, wieder verkleinern.",
    "Ein Fenster links per Snap einrasten lassen, ein zweites rechts.",
    "Mit Alt+Tab zwischen allen drei Fenstern wechseln.",
    "Alle Fenster schließen."
  ],
  tastatur:{title:"Neue Buchstaben: R, U", duration:"5 Min.",
    content:"Zeigefinger nach oben: links R, rechts U. Übung: „ruf“, „rufe“, „feuer“, „freude“, „ruf die feier“."},
  abschluss:"Mini-Challenge: 2 Fenster per Snap anordnen, mit Alt+Tab wechseln.",
  prep:"—" },

{ day:5, week:1, title:"Programme starten & Taskmanager",
  warmup:"Tippübung R/U.",
  lernimpuls:"Wege Programme zu starten (Icon, Startmenü, Taskleiste, Suche). Taskmanager (Strg+Shift+Esc) beendet hängende Programme.",
  missionSteps:[
    "Windows-Taste, „Rechner“ eintippen, mit Enter öffnen.",
    "Programm über Startmenü-Liste öffnen.",
    "Taskmanager öffnen: Strg+Shift+Esc.",
    "Laufendes Programm „Rechner“ in der Liste finden.",
    "„Rechner“ markieren, über „Task beenden“ schließen.",
    "Taskmanager schließen."
  ],
  tastatur:{title:"Neue Buchstaben: T, Z", duration:"5 Min.",
    content:"Zeigefinger: links T, rechts Z. Übung: „zeit“, „feiert“, „zutritt“, „dreist“."},
  abschluss:"Mini-Challenge: Ein Programm auf 3 Arten öffnen.",
  prep:"—" },

{ day:6, week:1, title:"Windows-Einstellungen",
  warmup:"Tippübung T/Z.",
  lernimpuls:"Einstellungen-App (Windows-Taste+I): System, Personalisierung, Geräte.",
  missionSteps:[
    "Einstellungen öffnen: Windows-Taste + I.",
    "Personalisierung → Hintergrund → neues Bild wählen.",
    "System → Sound → Lautstärke anpassen.",
    "Bluetooth & Geräte → Maus → Geschwindigkeit anpassen.",
    "System → Bildschirm → Helligkeit anpassen.",
    "Einstellungen schließen."
  ],
  tastatur:{title:"Kurze Wörter üben", duration:"5 Min.",
    content:"Wortliste mit bisherigen Buchstaben (a s d f j k l ö e i r u t z): „reise“, „feier“, „dreist“, „zeitrafer“."},
  abschluss:"Mini-Challenge: eine eigene Wunsch-Einstellung frei wählen.",
  prep:"—" },

{ day:7, week:1, title:"Wiederholung & Woche-1-Challenge",
  warmup:"Alle bisherigen Buchstaben als Wortkette: „da ist eine feier“.",
  lernimpuls:"Shortcuts: Strg+C (kopieren), Strg+V (einfügen), Strg+Z (rückgängig), Alt+Tab, Windows-Taste.",
  missionSteps:[
    "PC einschalten (falls nicht an).",
    "Programm über Windows-Suche starten.",
    "Zwei weitere Fenster öffnen, per Snap/Alt+Tab anordnen.",
    "Satz tippen, mit Strg+C kopieren, in anderes Fenster mit Strg+V einfügen.",
    "Eine Änderung mit Strg+Z rückgängig machen.",
    "Kleine Anpassung in den Einstellungen vornehmen.",
    "Taskmanager öffnen und wieder schließen.",
    "Alle Fenster schließen, PC herunterfahren."
  ],
  tastatur:{title:"Zeit-Baseline messen", duration:"5 Min.",
    content:"Satz 3× tippen: „Ich lerne jeden Tag den Computer sicher zu bedienen.“ Zeit stoppen und notieren – das ist der persönliche Startwert für Tag 34."},
  abschluss:"Reflexion: „Was kannst du jetzt, was du vor einer Woche noch nicht konntest?“",
  badgeId:"windows-rookie",
  prep:"Stoppuhr/Handy für Zeitmessung bereithalten." },

{ day:8, week:2, title:"Datei vs. Ordner",
  warmup:"Grundreihe + bisherige Buchstaben wiederholen.",
  lernimpuls:"Datei = einzelnes Dokument. Ordner = Behälter für Dateien/Ordner (wie eine Schublade). Explorer öffnen: Windows-Taste + E.",
  missionSteps:[
    "Datei-Explorer öffnen: Windows-Taste + E.",
    "Zu „Dieser PC“ navigieren, Laufwerke ansehen.",
    "In „Dokumente“ navigieren, vorhandene Inhalte betrachten.",
    "Rechtsklick → Neu → Ordner erstellen.",
    "Ordner benennen: „Mein Übungsordner“.",
    "In den neuen Ordner hineinklicken (leer).",
    "Einen Ordner zurückgehen."
  ],
  tastatur:{title:"Neue Buchstaben: Q, W, X", duration:"7 Min.",
    content:"Ringfinger/kleiner Finger links: Q, W. Ringfinger unten links: X. Übung: „quiz“, „wasser“, „taxi“, „sixtus“."},
  abschluss:"Mini-Challenge: zweiten Ordner „Test“ anlegen und löschen.",
  prep:"—" },

{ day:9, week:2, title:"Explorer-Navigation",
  warmup:"Tippübung Q/W/X.",
  lernimpuls:"Adressleiste (aktueller Pfad), Ansicht wechseln (Symbole/Liste/Details), Sortierfunktion (Name/Datum/Typ/Größe).",
  missionSteps:[
    "Explorer öffnen, in „Dokumente“ navigieren.",
    "Auf Ordnernamen in der Adressleiste klicken.",
    "Ansicht auf „Große Symbole“ wechseln, dann „Details“.",
    "In Detailansicht nach „Änderungsdatum“ sortieren.",
    "Nach „Name“ sortieren.",
    "Nach „Typ“ sortieren.",
    "Im Übungsordner eine leere Textdatei erstellen."
  ],
  tastatur:{title:"Wörter + Zahlenreihe (1 2 3)", duration:"7 Min.",
    content:"Neue Zahlen 1 2 3 (obere Reihe). Übung: „123 123“, „Zimmer 1“, „Reihe 23“, plus Wortwiederholung."},
  abschluss:"Mini-Challenge: 3 Textdateien erstellen, nach Name sortiert anzeigen.",
  prep:"—" },

{ day:10, week:2, title:"Speichern & Öffnen",
  warmup:"Tippübung Zahlen + Wörter.",
  lernimpuls:"„Speichern“ vs. „Speichern unter“. Bewusst wählen WO gespeichert wird – Speicherort merken = wiederfinden können.",
  missionSteps:[
    "Editor öffnen.",
    "Text eintippen: „Das ist meine erste gespeicherte Datei.“",
    "Strg+S drücken (Dialogfenster erscheint).",
    "Zum „Mein Übungsordner“ navigieren.",
    "Dateiname „erste_datei“ eintippen, speichern.",
    "Editor schließen.",
    "Explorer öffnen, Datei im Übungsordner wiederfinden und öffnen."
  ],
  tastatur:{title:"Eigene Dateinamen tippen", duration:"7 Min.",
    content:"3 Dateinamen selbst tippen: „hausaufgabe_montag“, „notizen_woche2“, „test123“. Fokus: Unterstrich (Shift+Bindestrich) und Zahlen."},
  abschluss:"Mini-Challenge: neue Datei speichern, schließen, selbstständig wiederfinden.",
  prep:"—" },

{ day:11, week:2, title:"Umbenennen & Dateitypen",
  warmup:"Tippübung Unterstrich-Wörter.",
  lernimpuls:"Dateitypen: .docx (Word), .pdf, .jpg/.png (Bild), .mp3 (Audio), .txt (Text). Die Endung bestimmt das Öffnen-Programm.",
  missionSteps:[
    "3 Testdateien von Tag 9 anzeigen.",
    "Eine Datei per Rechtsklick → Umbenennen.",
    "Neuen sinnvollen Namen eintippen, Enter.",
    "Zwei weitere Dateien umbenennen.",
    "Bild-Dateien im Explorer suchen, Endung ansehen.",
    "Dateigröße/-typ in der Statusleiste ablesen."
  ],
  tastatur:{title:"Großschreibung (Shift)", duration:"7 Min.",
    content:"Shift-Taste: gegenüberliegende Hand nutzen. Übung: „Datei“, „Text“, „Ordner“, „Windows“ – jeweils Anfangsbuchstabe groß."},
  abschluss:"Mini-Challenge: 3 Dateien mit großgeschriebenen, sinnvollen Namen anlegen.",
  prep:"—" },

{ day:12, week:2, title:"Kopieren, Ausschneiden, Verschieben",
  warmup:"Großschreibung wiederholen.",
  lernimpuls:"Kopieren (Original bleibt) vs. Ausschneiden (Original verschwindet). Strg+C / Strg+X / Strg+V, alternativ Drag & Drop.",
  missionSteps:[
    "Unterordner „Archiv“ im Übungsordner erstellen.",
    "Datei markieren, mit Strg+C kopieren.",
    "In „Archiv“ wechseln, mit Strg+V einfügen.",
    "Andere Datei markieren, mit Strg+X ausschneiden.",
    "In „Archiv“ wechseln, mit Strg+V einfügen.",
    "Dritte Datei per Drag & Drop in „Archiv“ ziehen.",
    "Ergebnis kontrollieren: wie viele Dateien liegen wo?"
  ],
  tastatur:{title:"Kurze Sätze tippen", duration:"7 Min.",
    content:"Sätze: „Das ist eine Datei.“ / „Ich verschiebe den Text.“ / „Der Ordner heißt Archiv.“ Fokus: Punkt + Leerzeichen."},
  abschluss:"Mini-Challenge: 2 Dateien per Drag & Drop, 1 per Strg+C/V verschieben/kopieren.",
  prep:"—" },

{ day:13, week:2, title:"Löschen & Papierkorb",
  warmup:"Satz-Tippübung wiederholen.",
  lernimpuls:"Gelöschte Dateien landen im Papierkorb (Sicherheitsnetz) und können wiederhergestellt werden. Endgültig löschen: Papierkorb leeren / Shift+Entf.",
  missionSteps:[
    "Testdatei im Übungsordner markieren.",
    "Mit Entf-Taste löschen.",
    "Papierkorb auf dem Desktop öffnen.",
    "Gelöschte Datei im Papierkorb finden.",
    "Rechtsklick → Wiederherstellen.",
    "Zweite Testdatei löschen, im Papierkorb belassen.",
    "Papierkorb-Fenster schließen (nicht leeren)."
  ],
  tastatur:{title:"Sätze mit Satzzeichen", duration:"7 Min.",
    content:"Neue Zeichen: Komma, Ausrufezeichen. Sätze: „Ich lösche die Datei, aber ich kann sie wiederherstellen.“ / „Vorsicht beim Löschen!“"},
  abschluss:"Reflexion: „Warum ist der Papierkorb ein gutes Sicherheitsnetz?“",
  prep:"—" },

{ day:14, week:2, title:"Woche-2-Challenge: Eigenes Ablagesystem",
  warmup:"Freies Tippen: 3 eigene Sätze zu „Schule/Ausbildung“.",
  lernimpuls:"Sinnvolle Ordnerstruktur (nach Fächern/Datum/Projekt) – eigene Logik entwickeln, keine feste Lösung vorgeben.",
  missionSteps:[
    "Hauptordner „Schule_Ausbildung“ in „Dokumente“ erstellen.",
    "Mind. 3 Unterordner anlegen (z. B. Fach 1, Fach 2, Bewerbung).",
    "In jedem Unterordner mind. 1 Datei anlegen/verschieben.",
    "Mind. 2 Dateien sinnvoll umbenennen.",
    "Struktur in Detailansicht prüfen.",
    "Nicht mehr benötigten Testordner löschen."
  ],
  tastatur:{title:"Tempo-Check", duration:"5 Min.",
    content:"Denselben Satz wie Tag 7 tippen und Zeit mit dem Startwert vergleichen."},
  abschluss:"Reflexion: „Findest du jetzt schneller Dateien wieder als vor einer Woche?“",
  badgeId:"file-detective",
  prep:"Stoppuhr/Handy bereithalten (Vergleich mit Tag 7)." },

{ day:15, week:3, title:"Browser-Grundlagen",
  warmup:"Tippübung: bisherige Buchstaben + Zahlen + Satzzeichen frei kombinieren.",
  lernimpuls:"Adressleiste (genaue Webadresse) vs. Sucheingabe. Lesezeichen = Merkzettel für Webseiten.",
  missionSteps:[
    "Browser öffnen.",
    "Bekannte Adresse eintippen (z. B. wikipedia.org), Enter.",
    "Suchbegriff eintippen (z. B. „Wetter heute“).",
    "Seite als Lesezeichen speichern (Stern-Symbol).",
    "Lesezeichen-Leiste einblenden, Lesezeichen anklicken.",
    "Optional: eigene Startseite festlegen."
  ],
  tastatur:{title:"Eigene Sucheingaben", duration:"5–10 Min.",
    content:"3 eigene Suchbegriffe zu einem Wunschthema formulieren und eintippen. Fokus: Umlaute ä ö ü korrekt treffen."},
  abschluss:"Mini-Challenge: 2 eigene Lesezeichen setzen und wiederfinden.",
  prep:"Internetzugang sicherstellen." },

{ day:16, week:3, title:"Tabs & Fenster im Browser",
  warmup:"Sucheingaben wiederholen, Umlaute üben.",
  lernimpuls:"Tabs: mehrere Seiten gleichzeitig offen. Neuer Tab Strg+T, schließen Strg+W, wechseln Strg+Tab.",
  missionSteps:[
    "Ersten Tab mit einer Suche befüllen.",
    "Neuen Tab öffnen (Strg+T), zweite Suche eingeben.",
    "Dritten Tab öffnen, dritte Suche eingeben.",
    "Zwischen Tabs per Mausklick wechseln.",
    "Zwischen Tabs per Strg+Tab wechseln.",
    "Einen Tab gezielt schließen (Strg+W).",
    "Verbleibende Tabs vergleichen."
  ],
  tastatur:{title:"Suchbegriffe + kurze Sätze", duration:"8 Min.",
    content:"Zu jedem Tab einen kurzen Satz notieren, was dort gefunden wurde."},
  abschluss:"Mini-Challenge: 3 Tabs offen halten, per Tastatur zum mittleren wechseln.",
  prep:"—" },

{ day:17, week:3, title:"Gute Suchstrategien",
  warmup:"Kurze Sätze aus Tag 16 wiederholen.",
  lernimpuls:"Konkrete Schlüsselwörter statt ganzer Sätze. Anführungszeichen für exakte Wortgruppen. Mehrere Begriffe kombinieren.",
  missionSteps:[
    "Ausbildungsberuf-Thema festlegen.",
    "Suchbegriff 1: nur Berufsname.",
    "Suchbegriff 2: Berufsname + „Aufgaben“.",
    "Suchbegriff 3: Berufsname + „Ausbildungsdauer“.",
    "Suche mit Anführungszeichen testen.",
    "3 hilfreichste Ergebnisse als Tabs/Lesezeichen sichern."
  ],
  tastatur:{title:"Suchbegriffe + Zahlen im Text", duration:"8 Min.",
    content:"Notiz mit gefundenen Fakten schreiben, inkl. Zahlen (z. B. „Die Ausbildung dauert 3 Jahre.“)."},
  abschluss:"Reflexion: „Welcher Suchbegriff hat die besten Ergebnisse gebracht?“",
  prep:"—" },

{ day:18, week:3, title:"Quellen vergleichen & Seriosität",
  warmup:"Notizen von Tag 17 abtippen.",
  lernimpuls:"Seriös: erkennbarer Autor, Datum, sachlicher Ton. Unseriös: reißerische Titel, keine Quellenangabe, viel Werbung, kein Impressum.",
  missionSteps:[
    "Zwei unterschiedliche Webseiten zum Thema öffnen.",
    "Bei jeder: Impressum vorhanden?",
    "Bei jeder: Datum sichtbar?",
    "Bei jeder: sachlich oder reißerisch?",
    "Vergleichsliste in Notepad notieren.",
    "Ergebnis besprechen/festhalten."
  ],
  tastatur:{title:"Sätze mit Zahlen/Satzzeichen", duration:"8 Min.",
    content:"Vergleichs-Notiz vollständig in ganzen Sätzen tippen."},
  abschluss:"Mini-Challenge: dritte Webseite selbstständig einschätzen (1 Satz Begründung).",
  prep:"2 Beispiel-Webseiten (1 seriös, 1 weniger seriös) vorab auswählen." },

{ day:19, week:3, title:"Downloads sicher handhaben",
  warmup:"Sätze mit Zahlen wiederholen.",
  lernimpuls:"Download-Prozess: Datei anklicken → landet in „Downloads“ → öffnen oder verschieben. Nur von vertrauenswürdigen Seiten laden.",
  missionSteps:[
    "Vertrauenswürdige Seite mit legalem Download öffnen.",
    "Download-Link anklicken.",
    "Download-Verlauf öffnen (Strg+J), Speicherort prüfen.",
    "Explorer → „Downloads“-Ordner → Datei finden.",
    "Datei in passenden Zielordner verschieben.",
    "Datei sinnvoll umbenennen."
  ],
  tastatur:{title:"Kurzer Text mit Zahlen", duration:"8 Min.",
    content:"Notiz: was wurde heruntergeladen und wann (z. B. „Am 12. Tag habe ich ein PDF mit 3 Seiten heruntergeladen.“)."},
  abschluss:"Mini-Challenge: zweite Datei laden, Zielordner direkt beim Speichern wählen.",
  prep:"Legalen Download-Link vorbereiten (z. B. offizielles PDF)." },

{ day:20, week:3, title:"Werbung, Fake-Seiten, Klickfallen",
  warmup:"Freies Tippen: 2–3 Sätze zu „Sicherheit im Internet“.",
  lernimpuls:"Warnsignale: „Du hast gewonnen!“-Popups, gefälschte Viruswarnungen, zu gute Angebote. Bei Zweifel: nicht klicken, Seite schließen.",
  missionSteps:[
    "3–4 Beispiel-Screenshots von Werbung/Fake-Warnungen ansehen.",
    "Bei jedem: „Würde ich klicken? Warum/warum nicht?“",
    "Merkmale stichpunktartig in Notepad sammeln.",
    "Eigene Regel formulieren: „Ich klicke nicht auf …, wenn …“",
    "Regel-Liste im Ordner „Schule_Ausbildung“ speichern."
  ],
  tastatur:{title:"Erste Schreibmission", duration:"10 Min.",
    content:"Eigener Text (5–6 Sätze, frei formuliert): „Wie erkenne ich unseriöse Werbung im Internet?“"},
  abschluss:"Reflexion: „Ist dir schon mal verdächtige Werbung begegnet?“",
  prep:"3–4 Beispiel-Screenshots (Fake-Werbung/-Warnungen) vorbereiten." },

{ day:21, week:3, title:"Woche-3-Challenge: Eigene Recherche",
  warmup:"Tempo-Check: Text von Tag 20 verkürzt (2 Sätze) tippen.",
  lernimpuls:"Zusammenfassung der Woche: Suchstrategie → Quellenvergleich → sicherer Download → Warnsignale.",
  missionSteps:[
    "Eigenes Rechercheziel wählen.",
    "Mit gezielten Suchbegriffen 2 Quellen finden.",
    "Beide Quellen auf Seriosität prüfen und begründen.",
    "Passende Datei sicher herunterladen und einordnen.",
    "Kurze Zusammenfassung (5–8 Sätze) schreiben.",
    "Datei sinnvoll benennen und speichern."
  ],
  tastatur:{title:"Tempo-Check", duration:"5 Min.",
    content:"Selbst gewählter Satz aus der eigenen Zusammenfassung."},
  abschluss:"Reflexion: „Was war die größte Herausforderung bei der Recherche?“",
  badgeId:"web-scout",
  prep:"—" },

{ day:22, week:4, title:"Word-Basics",
  warmup:"Freies Tippen: 2 Sätze über den Tag.",
  lernimpuls:"Word-Oberfläche: Menüband, Cursor, Speichern als .docx (Strg+S).",
  missionSteps:[
    "Word öffnen, neues leeres Dokument.",
    "Überschrift „Steckbrief“ eintippen.",
    "Zeile „Name: …“ eintippen.",
    "Weitere Zeilen: Alter, Hobbys, Lieblingsfach, Berufswunsch ausfüllen.",
    "Text durchlesen, Rechtschreibung grob prüfen.",
    "Speichern (Strg+S) im Ordner „Schule_Ausbildung“ als „Steckbrief“."
  ],
  tastatur:{title:"Fließtext eintippen", duration:"10 Min.",
    content:"Kompletten Steckbrief selbst formulieren und tippen (kein Copy-Paste), mind. 5 Zeilen."},
  abschluss:"Mini-Challenge: Dokument schließen, über Explorer wiederfinden und erneut öffnen.",
  prep:"Microsoft Word geöffnet/erreichbar sicherstellen." },

{ day:23, week:4, title:"Word-Formatierung",
  warmup:"Steckbrief öffnen, durchlesen.",
  lernimpuls:"Strg+B (fett), Strg+I (kursiv), Strg+U (unterstrichen). Formatvorlagen „Überschrift 1/2“ im Menüband.",
  missionSteps:[
    "Steckbrief-Dokument öffnen.",
    "Überschrift markieren, Formatvorlage „Überschrift 1“ anwenden.",
    "Wörter vor jedem Doppelpunkt markieren, mit Strg+B fett formatieren.",
    "Eine Zeile zusätzlich mit Strg+I kursiv setzen.",
    "Absätze durch Leerzeilen trennen.",
    "Erneut speichern (Strg+S)."
  ],
  tastatur:{title:"Ergänzungstext + Shortcuts", duration:"10 Min.",
    content:"2 weitere Zeilen ergänzen (z. B. Lieblingsmusik, Stärken), dabei fett und kursiv einsetzen."},
  abschluss:"Mini-Challenge: Überschrift + 2 fette Begriffe in neuem Testdokument ohne Anleitung.",
  prep:"—" },

{ day:24, week:4, title:"PowerPoint-Basics",
  warmup:"Tippübung: 3 Stichpunkte zu „Mein Wunschberuf“.",
  lernimpuls:"PowerPoint-Oberfläche: Folienübersicht, Bearbeitungsbereich, Layouts. Neue Folie: Strg+M.",
  missionSteps:[
    "PowerPoint öffnen, neue leere Präsentation.",
    "Titel-Folie: Titel „Mein Wunschberuf“, Untertitel eigener Name.",
    "Neue Folie (Strg+M), Layout „Titel und Inhalt“.",
    "Titel „Warum dieser Beruf?“, 2–3 Stichpunkte.",
    "Neue Folie „Meine nächsten Schritte“, Stichpunkte ergänzen.",
    "Reihenfolge der 3 Folien prüfen.",
    "Speichern als „Wunschberuf_Praesentation“."
  ],
  tastatur:{title:"Folientexte selbst tippen", duration:"10 Min.",
    content:"Alle Folientexte komplett selbst formulieren."},
  abschluss:"Mini-Challenge: Vorführmodus starten (F5), komplett durchklicken.",
  prep:"Microsoft PowerPoint erreichbar sicherstellen." },

{ day:25, week:4, title:"PowerPoint gestalten",
  warmup:"Präsentation öffnen, durchklicken.",
  lernimpuls:"Bild einfügen (Einfügen → Bilder), Design ändern (Entwurf), Übergänge (Übergänge).",
  missionSteps:[
    "Präsentation öffnen.",
    "Auf Folie 2 ein Bild einfügen (Einfügen → Bilder → Dieses Gerät).",
    "Bild passend skalieren/positionieren.",
    "Design für die ganze Präsentation wählen (Entwurf).",
    "Einfachen Folienübergang für alle Folien einstellen.",
    "Rechtschreibung aller Folien prüfen.",
    "Speichern."
  ],
  tastatur:{title:"Notizen/Bullet Points", duration:"10 Min.",
    content:"Im Notizbereich 2–3 Stichpunkte als Sprechnotizen eintippen."},
  abschluss:"Mini-Challenge: Präsentation im Vorführmodus vorführen.",
  prep:"Ein erlaubtes/eigenes Bild bereitstellen." },

{ day:26, week:4, title:"Excel-Basics",
  warmup:"Zahlen 1–10 in Notepad tippen, durch Kommas getrennt.",
  lernimpuls:"Zellen, Spalten (A,B,C…), Zeilen (1,2,3…), Zelladresse (z. B. B3). Navigation: Tab (rechts), Enter (unten).",
  missionSteps:[
    "Excel öffnen, neue leere Arbeitsmappe.",
    "A1 „Tag“, B1 „Ausgabe (€)“ eintippen (mit Tab wechseln).",
    "A2–A8 Wochentage eintippen (mit Enter).",
    "B2–B8 fiktive Beträge eintippen.",
    "Spaltenbreite A anpassen (Doppelklick Trennlinie).",
    "Kopfzeile A1/B1 fett formatieren (Strg+B).",
    "Speichern als „Taschengeld_Tabelle“."
  ],
  tastatur:{title:"Zahlen/Daten mit Tab-Navigation", duration:"10 Min.",
    content:"Komplette Tabelle selbst eintippen, bewusst Tab/Enter statt Maus nutzen."},
  abschluss:"Mini-Challenge: 2 weitere Spalten (z. B. Kategorie) ergänzen.",
  prep:"Microsoft Excel erreichbar sicherstellen." },

{ day:27, week:4, title:"Excel-Formeln",
  warmup:"Tabelle von Tag 26 öffnen, Werte prüfen.",
  lernimpuls:"Formeln beginnen mit „=“. =SUMME(B2:B8) addiert, =MITTELWERT(B2:B8) berechnet den Durchschnitt.",
  missionSteps:[
    "Tabelle öffnen.",
    "A9 „Summe“ eintippen.",
    "B9: =SUMME(B2:B8), Enter.",
    "A10 „Durchschnitt“ eintippen.",
    "B10: =MITTELWERT(B2:B8), Enter.",
    "Einen Wert ändern, automatische Aktualisierung beobachten.",
    "Speichern."
  ],
  tastatur:{title:"Kurze E-Mail (Berufspraxis)", duration:"10 Min.",
    content:"Fiktive E-Mail verfassen: Betreff, Anrede, 3–4 Sätze, Grußformel."},
  abschluss:"Mini-Challenge: =MAX(B2:B8) oder =MIN(B2:B8) ausprobieren.",
  prep:"—" },

{ day:28, week:4, title:"Woche-4-Challenge: Programme kombinieren",
  warmup:"E-Mail-Text von Tag 27 wiederholen.",
  lernimpuls:"Inhalte zwischen Programmen übertragen: markieren → Strg+C → in anderem Programm Strg+V.",
  missionSteps:[
    "Word-Textzeile markieren, mit Strg+C kopieren.",
    "In PowerPoint neue Folie (Strg+M), mit Strg+V einfügen.",
    "Excel-Zellen (Summe/Durchschnitt) markieren, kopieren.",
    "In PowerPoint auf weiterer Folie einfügen.",
    "Alle 3 Dateien auf korrekte Speicherung prüfen.",
    "Kurzes Protokoll in Notepad schreiben."
  ],
  tastatur:{title:"Protokoll-Stil", duration:"5 Min.",
    content:"3–4 Stichpunkte im Protokoll-Format tippen."},
  abschluss:"Reflexion: „Welches Programm macht dir am meisten Spaß?“",
  badgeId:"office-creator",
  prep:"—" },

{ day:29, week:5, title:"Passwortsicherheit",
  warmup:"Sonderzeichen kennenlernen: ! ? # (Shift-Kombinationen).",
  lernimpuls:"Sicheres Passwort: ≥10–12 Zeichen, Groß-/Kleinbuchstaben, Zahlen, Sonderzeichen, kein Name/Geburtsdatum. Merksatz-Methode.",
  missionSteps:[
    "3 unsichere Beispielpasswörter notieren, Schwäche begründen.",
    "Merksatz erfinden und daraus ein Passwort ableiten (nur Übung, kein echtes Passwort).",
    "Test-Login-Szenario gedanklich durchspielen.",
    "Vor-/Nachteile eines Passwort-Managers besprechen.",
    "Nur Beispiele speichern, keine echten Passwörter."
  ],
  tastatur:{title:"Sonderzeichen für Passwörter", duration:"8 Min.",
    content:"Zeichen üben: ! ? # % & * (Shift+Zifferntaste). Übung: „Passwort1!“, „Sicher#2026“, „Test?123“."},
  abschluss:"Reflexion: „Welches Passwort würdest du jetzt verbessern (ohne es zu verraten)?“",
  prep:"—" },

{ day:30, week:5, title:"Datenschutz im Netz",
  warmup:"Sonderzeichen-Tippübung wiederholen.",
  lernimpuls:"Sensible Daten (Adresse, Telefonnummer, Bankdaten) nur bei vertrauenswürdigen, verschlüsselten Seiten (Schloss-Symbol/https) eingeben.",
  missionSteps:[
    "Beispiel-Anmeldeformular ansehen.",
    "Jedes Feld durchgehen: „Ist das nötig?“",
    "Prüfen: Schloss-Symbol/https vorhanden?",
    "Eigene Datenschutz-Checkliste (4–5 Punkte) erstellen.",
    "Checkliste im Ordner „Schule_Ausbildung“ speichern."
  ],
  tastatur:{title:"Formulareingaben simuliert tippen", duration:"8 Min.",
    content:"Fiktives Anmeldeformular nachtippen: Name, E-Mail (fiktiv), Ort – mit korrekten Feldbezeichnungen."},
  abschluss:"Reflexion: „Bei welcher App würdest du jetzt genauer hinschauen?“",
  prep:"Beispiel-Anmeldeformular (Screenshot) vorbereiten." },

{ day:31, week:5, title:"Updates & Systempflege",
  warmup:"Datenschutz-Checkliste durchlesen.",
  lernimpuls:"Updates schließen Sicherheitslücken und beheben Fehler. Einstellungen → Windows Update.",
  missionSteps:[
    "Einstellungen öffnen (Windows-Taste + I).",
    "Zu „Windows Update“ navigieren.",
    "Prüfen, ob Updates verfügbar sind.",
    "Update-Verlauf ansehen.",
    "Systeminformationen aufrufen (Windows-Version, Arbeitsspeicher).",
    "Notiz: letztes Update, Windows-Version."
  ],
  tastatur:{title:"Sätze zum Thema Sicherheit", duration:"8 Min.",
    content:"Sätze: „Updates schließen Sicherheitslücken.“ / „Ich sollte mein System regelmäßig aktualisieren.“"},
  abschluss:"Reflexion: „Was passiert, wenn man nie Updates installiert?“",
  badgeId:"security-scout",
  prep:"—" },

{ day:32, week:5, title:"Fehlermeldungen verstehen",
  warmup:"Sätze aus Tag 31 wiederholen.",
  lernimpuls:"Fehlermeldungen genau lesen statt wegklicken – oft steht die Lösung schon dort.",
  missionSteps:[
    "3 Beispiel-Fehlermeldungen ansehen.",
    "Bei jeder: Problem zusammenfassen.",
    "Bei jeder: möglichen ersten Lösungsschritt notieren.",
    "Eine Meldung als Suchbegriff formulieren und eintippen (Übung).",
    "Ergebnisse kurz in Notepad festhalten."
  ],
  tastatur:{title:"Fehlerbeschreibung als Notiz", duration:"8 Min.",
    content:"Eine Fehlermeldung als vollständige Notiz mit Datum formulieren."},
  abschluss:"Reflexion: „Warst du schon mal unsicher wegen einer Fehlermeldung?“",
  prep:"3 Beispiel-Fehlermeldungen (Text/Screenshot) vorbereiten." },

{ day:33, week:5, title:"Systematisches Troubleshooting",
  warmup:"Notiz aus Tag 32 wiederholen.",
  lernimpuls:"5 Schritte: 1) Problem beschreiben 2) Neustart 3) Fehlermeldung googeln 4) Anleitung befolgen 5) ggf. Hilfe holen.",
  missionSteps:[
    "Simuliertes Problem erhalten (z. B. „Programm reagiert nicht“).",
    "Problem in eigenen Worten beschreiben.",
    "Prüfen: wäre ein Neustart sinnvoll? Begründen.",
    "Passenden Suchbegriff formulieren und eintippen.",
    "Gefundene Anleitung querlesen, wichtigste Schritte zusammenfassen.",
    "Entscheiden: selbst lösbar oder Hilfe holen? Begründen."
  ],
  tastatur:{title:"Recherchebegriffe zum Fehler", duration:"8 Min.",
    content:"2–3 verschiedene Suchbegriff-Varianten zum Problem formulieren."},
  abschluss:"Reflexion: „Fühlst du dich sicherer, ein PC-Problem selbst anzugehen?“",
  badgeId:"troubleshooter",
  prep:"Ein simuliertes PC-Problem (Rollenspiel/Beschreibung) vorbereiten." },

{ day:34, week:5, title:"Tastatur-Challenge & Projektstart",
  warmup:"Finger-Aufwärmübung: alle bisher gelernten Buchstaben locker durchtippen.",
  lernimpuls:"Heute wird der Fortschritt seit Tag 7 gemessen. Danach startet das Abschlussprojekt.",
  missionSteps:[
    "Satz von Tag 7/14 erneut tippen: „Ich lerne jeden Tag den Computer sicher zu bedienen.“",
    "Zeit stoppen, mit Startwert vergleichen.",
    "Neuen, längeren Text einmal in Ruhe, einmal auf Zeit tippen.",
    "Fehleranzahl grob einschätzen.",
    "Ergebnis (Zeit + Fehler) mit Vergleich zum Startwert notieren.",
    "Auftragstext lesen: „Mein erster digitaler Auftrag“.",
    "Neuen Projektordner „Digitaler_Auftrag“ anlegen.",
    "Kurze Recherche starten, Kerninfos notieren und speichern."
  ],
  tastatur:{title:"Definierter Zeit-/Genauigkeitstest", duration:"—",
    content:"Challenge-Text mit Zeitlimit, direkter Vergleich zum Startwert von Tag 7."},
  abschluss:"Reflexion: „Wie viel schneller/genauer bist du seit Tag 1?“",
  badgeId:"keyboard-master",
  prep:"Startwert von Tag 7 griffbereit haben (App zeigt ihn automatisch an, falls gespeichert)." },

{ day:35, week:5, title:"Abschlussprojekt: Fertigstellung",
  warmup:"Projektordner und Recherche-Notizen von Tag 34 öffnen, durchlesen.",
  lernimpuls:"Heute wird alles Gelernte kombiniert: Organisation, Recherche, Word, Excel, PowerPoint, Tastaturschreiben.",
  missionSteps:[
    "Word „Bericht“: Fließtext (6–8 Sätze) zum Thema, mit Überschrift + 1 Formatierung.",
    "Excel: kleine passende Tabelle mit mind. 1 Formel (Summe/Durchschnitt).",
    "PowerPoint: 1 Folie mit Titel + 3–4 Stichpunkten, optional Bild.",
    "Alle 3 Dateien im Ordner „Digitaler_Auftrag“ sinnvoll benennen und speichern.",
    "Alle Dateien auf Vollständigkeit/Rechtschreibung kontrollieren.",
    "Optional: kurze fiktive E-Mail zur „Ablieferung“ des Auftrags schreiben."
  ],
  tastatur:{title:"Eigener längerer Text im Projekt", duration:"—",
    content:"Eingebettet in die Missionsschritte 1–3 und 6."},
  abschluss:"Große Reflexion: „Was war dein größter Fortschritt? Worauf bist du am meisten stolz?“",
  badgeId:"digital-pro",
  prep:"Rückblick auf alle bisherigen Badges vorbereiten (App zeigt Badge-Vault)." },
];

// Für Suche nach Tag / Woche
function getDay(n) { return DAYS.find(d => d.day === n); }
function getWeek(n) { return WEEKS.find(w => w.id === n); }
function getBadge(id) { return BADGES.find(b => b.id === id); }
