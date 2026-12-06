# Stage

Das expressive Register: eine Live-Szene im Hero, Glas-Panels mit Haarlinien-Kante und leichte Sora-Überschriften, für Marketing-Seiten und Slides.

- **Wann:** Flächen mit einer Aussage pro Bildschirm. Landingpages, Projektseiten, Titel- und Thesen-Slides, Login, Leerzustände.
- **Schrift:** `stage-display` für die eine Hauptaussage, `stage-title` in Panels, `stage-body` für Fließtext, `stage-label` für Kicker in Versalien.
- **Flächen:** Panels in `glass` mit `line` als Kante und `radius-lg`. Schaltflächen als Pille, primär in `accent` mit `on-accent`, sekundär in `glass` mit `line-strong`.
- **Szene:** rechts vom Text, der Text links auf freiem `void`. Die Seite zeigt beide Varianten, `pulsar` und `core`, umschaltbar unten rechts. Die Szene nimmt ihr Licht aus `accent`; der `TintPicker` unten rechts schaltet alle sechs Tönungen.
- **Motive ohne WebGL:** Ringanzeige mit Endpunkt für eine Kennzahl, Ellipsen als Orbit um einen Kreis in Slides.

Die Seite ist aus Komponenten gebaut: `Tint`, `Hero` mit `Scene`, `TopBar`, `SegmentedControl` und `TintPicker`, darunter `Panel` mit `RingGauge`, `StatGroup`, `Table`, `CodeBlock`, `Callout` und `Slide`.

Der Verbraucher liefert: Überschrift, einen Satz Fließtext, höchstens zwei Aktionen und die Tönung des Projekts. Mehr als drei Panels nebeneinander oder Tabellen mit über fünf Zeilen gehören ins Compact-Register.
