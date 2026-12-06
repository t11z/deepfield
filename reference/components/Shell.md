# Shell

Der Seitenrahmen: als `app` mit Seitenleiste, Kopfzeile, Inhaltsspalte und Detailspalte für Werkzeuge, als `docs` mit Kopfzeile über Navigation, Lesestrecke und Inhaltsverzeichnis.

- **Props:** `layout` (`app` oder `docs`), `side`, `sideFooter`, `top`, `header` (Streifen unter der Kopfzeile, etwa für Kennzahlen), `aside`, `sideWidth` (Standard 208px, in `docs` 232px), `asideWidth` (Standard 272px, in `docs` 208px), der Inhalt als Kinder.
- **Zusammensetzung:** `side` nimmt `Brand` und `SideNav`, `top` eine `TopBar`, `aside` ein `Panel` oder ein `Toc`. Kinder stehen untereinander mit dem Abstand des Registers.
- **Wann:** einmal je Seite, innerhalb von `Tint` und, für Werkzeuge, innerhalb von `Register value="compact"`.
- **Nicht:** verschachteln.

Der Verbraucher liefert: die Höhe (meist `min-height: 100vh`) und die Inhalte der Bereiche.
