# Table

Die Datentabelle: Spaltenköpfe als Labels, die führende Spalte fett in `ink`, Messwerte in IBM Plex Mono.

- **Props:** `columns` als Liste aus `{key, label, align, mono, lead, width, render}`, `rows`, `rowKey` (Standard `id`), `selectedKey`, `onSelect`, `caption`, `size`.
- **Auswahl:** die gewählte Zeile bekommt `accent` mit 10 % Deckkraft und einen 2px-Strich links. Mit `onSelect` sind Zeilen per Tastatur wählbar.
- **Zeilen:** 36px im Compact-Register, 44px im Stage-Register. Im Stage-Register höchstens fünf Zeilen.
- **Zellen:** Zustände über `StatusDot`, Auslastung über `Progress` mit `inline`, Zeit und Kennungen mit `mono`, Zahlen rechtsbündig.
- **Nicht:** Zebra-Streifen, senkrechte Linien oder Farbe als einziger Zustandsträger.

Der Verbraucher liefert: Spalten mit Einheit im Kopf und einen Zustand je Zeile als Wort.
