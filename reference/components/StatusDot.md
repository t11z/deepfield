# StatusDot

Ein Zustand als Punkt mit Wort. Die Form trägt den Unterschied auch ohne Farbe: `ok` gefüllt, `alert` und `neutral` als hohler Ring.

- **Props:** `tone` (`ok`, `alert`, `neutral`, `accent`), das Wort als Kind.
- **Regel:** nie ohne Wort, außer in `Toast`, wo die Meldung selbst das Wort liefert.
- **Text:** ein Wort, großgeschrieben: "Online", "Offline", "Idle".
