# TopBar

Die Kopfzeile einer Seite: Marke links, Hauptnavigation daneben, Werkzeuge rechts.

- **Props:** `brand`, `links` als Liste aus `{id, label, href}`, `linksAlign` (`end` rückt die Links nach rechts), `value` für die aktive Seite, `onSelect`, `end`, `bare` (ohne Linie, für Marketing über einer Szene), `size`.
- **Höhe:** 56px, im Compact-Register 52px.
- **Aktiv:** fette Schrift in `ink` und ein 2px-Strich in `accent` an der Unterkante.
- **Nicht:** mehr als fünf Links. Der Rest gehört in die `SideNav`.
