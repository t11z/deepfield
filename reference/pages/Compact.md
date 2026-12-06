# Compact

Das produktive Register: deckende Panels, kräftigere Schnitte und 36px-Zeilen für Admin-UIs und alles, was man lange benutzt.

- **Wann:** Tabellen, Formulare, Navigation, Detailansichten. Alles mit mehr als einer Handvoll Datenpunkten pro Bildschirm.
- **Schrift:** `compact-title` (Sora 400) für Panel- und Seitentitel, `compact-body` für Inhalt, `compact-strong` für die führende Spalte und aktive Einträge, `compact-data` für Messwerte und Zeitstempel, `compact-label` für Spaltenköpfe in Versalien.
- **Flächen:** Panels in `surface` mit `line` als Kante und `radius-sm`. Eingabefelder und Menüeinträge mit `radius-xs`, Kante in `line-strong`. Schaltflächen bleiben Pillen, 30px hoch.
- **Auswahl:** Die gewählte Zeile bekommt `accent` mit 10 % Deckkraft als Grund und einen 2px-Strich in `accent` links.
- **Zustand:** Punkt plus Wort. `ok` gefüllt, `alert` als hohler Ring, damit die Form den Unterschied auch ohne Farbe trägt.
- **Szene:** Arbeitsflächen bleiben ruhig. Der Dashboard-Kopf zitiert die Orbits als SVG; eine kleine Live-Szene ist dort, im Login und in Leerzuständen erlaubt.

Die Seite ist aus Komponenten gebaut: `Tint` in Stufe K, `Register`, `Shell` mit `SideNav`, `TopBar` und `Breadcrumbs`, `StatGroup` und `OrbitMotif` im Kopf, `Panel` mit `Table`, daneben `RingGauge` und `KeyValue`. Ein Klick auf eine Zeile wählt das Gerät.

Der Verbraucher liefert: Spalten mit Einheit, einen Zustand je Zeile als Wort, höchstens eine Primäraktion je Ansicht.
