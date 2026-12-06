# Prose

Die Lesestrecke der Doku: setzt Überschriften, Absätze, Listen, Links, Code, Zitate und Tabellen aus schlichtem HTML.

- **Props:** `as` (Standard `article`), der Inhalt als Kinder.
- **Stile:** `h1` in Sora 200 mit 40px, der Absatz direkt danach als Einleitung mit 18px, `h2` in Sora 300 mit 22px, Fließtext 16px auf 26px, höchstens 640px breit.
- **Einbetten:** `CodeBlock` und `Callout` bekommen darin ihre Abstände.
- **Nicht:** mehr als eine `h1`, und keine Überschriften nur zur Hervorhebung.

Der Verbraucher liefert: semantisches HTML, etwa aus Markdown.
