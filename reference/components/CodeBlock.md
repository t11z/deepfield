# CodeBlock

Ein Codeblock in `surface` mit Kopfzeile, Dateiname oder Sprache als Label und Kopieren-Schaltfläche.

- **Props:** `code` als Zeichenkette, `lang` (`yaml`, `json`, `bash`, `text`), `title`, `copy` (Standard an).
- **Farben:** Schlüssel und Befehle in `accent`, Werte in `counter`, Kommentare in `muted`. Die Hervorhebung ist bewusst klein gehalten.
- **Wann:** ab zwei Zeilen. Für einzelne Bezeichner im Satz `InlineCode`.
- **Nicht:** Zeilen umbrechen. Lange Zeilen scrollen waagerecht.
