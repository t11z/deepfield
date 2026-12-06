# Register

Schaltet einen Teilbaum zwischen den beiden Registern um: Stage für Bühne und Lesestrecke, Compact für Werkzeuge.

- **Wann:** um die Wurzel einer Admin-Ansicht (`compact`) oder um einen Bühnenbereich innerhalb einer kompakten Seite (`stage`). Ohne `Register` gilt Stage.
- **Props:** `value` (`stage` oder `compact`), `as` für das Element.
- **Verhalten:** setzt die Klasse `ts-compact` oder `ts-stage`. Alle Komponenten lesen daraus Höhe, Schrift, Innenabstand und Radius. Jede Komponente lässt sich mit `size` auch einzeln festlegen.
- **Nicht:** beide Register im selben Panel mischen.

Der Verbraucher liefert: den Wert und den Inhalt.
