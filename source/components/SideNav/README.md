# SideNav

Die Seitenleiste für Admin-UIs und Doku: beschriftete Abschnitte, Einträge mit Punkt, der aktive auf `accent` mit 14 % Deckkraft.

- **Props:** `sections` als Liste aus `{label, items: [{id, label, href, badge}]}`, `value`, `onSelect`, `size`.
- **Zähler:** `badge` zeigt eine Zahl mit Kante in `alert`, nur für Dinge, die Aufmerksamkeit brauchen.
- **Breite:** 208 bis 232px, vom Verbraucher gesetzt.
- **Nicht:** mehr als zwei Ebenen, und keine Symbole außer dem Punkt.
