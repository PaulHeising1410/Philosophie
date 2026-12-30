# Kursbuch Theoretische Philosophie

Eine statische Lernseite (HTML, CSS, JavaScript ohne Framework) für einen Kurs in 14 Einheiten:
Übersicht mit Fortschritt und rotem Faden, Lektionen mit Übungen, Zusammenfassungen, Lexikon und
eine Wiederholung mit vier kleinen Spielen.

## Inhalt

| Datei oder Ordner | Zweck |
|---|---|
| `index.html` | Kursübersicht: Gesamtfortschritt, Phasen, Einheiten zum Abhaken, Kacheln „Wiederholung“ und „Lexikon“, Sichern/Laden |
| `einheit-01.html` | Lektion zu Einheit 1 (Teile A bis F, Übungen, Selbsttest, Karteikarten, Notizen) |
| `zusammenfassung-01.html` | Zusammenfassung zu Einheit 1 (wird aus `summaries/` erzeugt) |
| `wiederholung.html` | Blitzquiz, Wahr oder falsch, Memory, Karteikarten mit Boxen |
| `lexikon.html` | Durchsuchbares Begriffslexikon |
| `data.js` | Alle Kursdaten: Einheiten, Phasen, Lexikon, Wiederholungsstoff |
| `store.js`, `progress.js` | Speicherung im Browser (`localStorage`) und gemeinsamer Fortschritt |
| `summaries/*.md` | Zusammenfassungen als Markdown |
| `tools/build.js` | Erzeugt `zusammenfassung-NN.html` aus den Markdown-Dateien |

## Wichtig beim Hochladen

Alle Seiten, Stylesheets (`*.css`) und Skripte (`*.js`) liegen bewusst **im selben Ordner**, ohne Unterordner. Beim Hochladen
müssen daher alle `.html`-, `.css`- und `.js`-Dateien im Hauptverzeichnis des Repositories landen. Fehlt eine `.css`-Datei, sieht
die Seite ungestaltet aus. Fehlt eine `.js`-Datei, funktionieren Fortschritt und Übungen nicht. Die Ordner `summaries/` und `tools/`
werden nur zum Neuerzeugen der Zusammenfassungen gebraucht und sind für die Anzeige optional.

## Lokal ansehen

```bash
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

Die Seiten funktionieren auch ohne Build-Schritt. Node.js wird nur gebraucht, um Zusammenfassungen neu zu erzeugen.

## Auf GitHub Pages veröffentlichen

1. Neues Repository auf GitHub anlegen (z. B. `kursbuch-philosophie`), diesen Ordnerinhalt hineinlegen und pushen:
   ```bash
   git init
   git add .
   git commit -m "Kursbuch Theoretische Philosophie"
   git branch -M main
   git remote add origin https://github.com/<DEIN-NAME>/kursbuch-philosophie.git
   git push -u origin main
   ```
2. Im Repository: **Settings → Pages → Build and deployment → Source: „Deploy from a branch“**, Branch `main`, Ordner `/ (root)`, speichern.
3. Nach ein bis zwei Minuten ist die Seite unter `https://<DEIN-NAME>.github.io/kursbuch-philosophie/` erreichbar.

Alle Pfade sind relativ, die Seite läuft daher auch in einem Unterordner. Die Datei `.nojekyll` schaltet Jekyll ab.

## Fortschritt

Der Fortschritt liegt im `localStorage` des Browsers (Schlüssel beginnen mit `tp-kurs:`). Er gilt pro Gerät und Browser.
Auf der Übersichtsseite kannst du ihn als Datei **sichern** und auf einem anderen Gerät **laden**.
Löschst du die Websitedaten, ist der Fortschritt weg.

## Eine neue Einheit hinzufügen

1. **Lektion:** `einheit-01.html` als Vorlage kopieren (`einheit-02.html`) und die Inhalte ersetzen. Jeder Teil endet mit
   `<label class="partdone"><input type="checkbox" data-done="2a">…`. Die ID (`2a` bis `2f`) muss zu `tasks` in `data.js` passen.
   Übungen mit fester Antwortliste nutzen die Funktion `choiceLab` aus `lesson01.js`.
2. **Zusammenfassung:** `summaries/02-name.md` anlegen, dann `npm install` und `npm run build`.
3. **Daten:** In `data.js` die Einheit auf `active:true` setzen, `lesson`, `summary`, `tasks` und `umfang` ergänzen.
4. **Lexikon und Wiederholung:** In `data.js` neue Einträge für `LEX` und für `REVIEW.quiz`, `REVIEW.tf`, `REVIEW.pairs`,
   `REVIEW.cards` mit `u:2` hinzufügen. Die Wiederholungsspiele und die Kachel übernehmen sie automatisch.

## Hinweise

- Schriften (Barlow, Literata) werden von Google Fonts geladen. Ohne Verbindung greifen Systemschriften. Wer keine
  externen Anfragen möchte, kann die Schriften selbst hosten und die `<link>`-Zeilen in den HTML-Dateien ersetzen.
- Die Inhalte wurden mit Fachliteratur und Textausgaben abgeglichen (Platon, Aristoteles, Kant, Russell, Nagel). Fehler bitte als Issue melden.
