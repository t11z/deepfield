# Button

Die Schaltfläche, immer als Pille: gefüllt in `accent` für die eine Primäraktion, mit Kante für alles andere.

- **Varianten:** `primary` höchstens einmal pro Ansicht; `secondary` (Standard) in `glass` mit `line-strong`; `ghost` ohne Kante für Abbrechen; `danger` mit Kante und Text in `alert` für Entfernen.
- **Props:** `variant`, `size`, `block`, `loading`, `disabled`, `href` (rendert einen Link), `iconLeft`, `iconRight`.
- **Text:** beginnt mit einem Verb, Satzschreibung, ohne Punkt: "Explore works", "Add device".
- **Größe:** 42px im Stage-Register, 30px im Compact-Register.
- **Nicht:** zwei Primäraktionen nebeneinander, und Text auf `accent` nie in Weiß setzen. Die Komponente nimmt `on-accent`.
