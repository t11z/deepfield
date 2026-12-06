# Docs

Die Doku-Seite im Light-Theme: Lesestrecke im Stage-Register, Navigation und Tabellen im Compact-Register.

- **Theme:** Doku startet hell und bietet den Wechsel auf dunkel an. Alle Farben kommen aus denselben Tokens; im Light-Theme ist `accent` die dunkle Stufe der Tönung und `on-accent` Weiß.
- **Schrift:** Seitentitel in `stage-headline`, Einleitung in `stage-lead`, Zwischenüberschriften in `stage-title`, Fließtext in `stage-body` mit höchstens 620px Zeilenlänge. Navigation, Inhaltsverzeichnis und Tabellen in `compact-body`, Labels in `compact-label`.
- **Code:** Block in `surface` mit `line` und `radius-sm`, Schlüssel in `accent`, Zeichenketten in `counter`, Kommentare in `muted`. Inline-Code in `glass` mit `line`.
- **Hinweis:** Fläche in `glass`, Ring-Symbol in `accent`, erster Satz fett als Aussage.
- **Motiv:** Ein Orbit-Paar als Haarlinien in einer Ecke, nie hinter Text.

Die Seite ist aus Komponenten gebaut: `Tint` mit `theme="light"`, `Shell` im Layout `docs`, `TopBar`, `SideNav`, `Prose` mit `CodeBlock` und `Callout`, `Toc` und `PrevNext`.

Der Verbraucher liefert: Titel, einen Einleitungssatz, Abschnitte mit je einer Zwischenüberschrift.
