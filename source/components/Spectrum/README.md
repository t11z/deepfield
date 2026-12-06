# Spectrum

Die Spektralreihe: sechs Projekt-Tönungen nach Sternklassen, in beiden Themes gleich hell und mit gleichem Kontrast.

- **Regel:** Jedes Projekt wählt genau eine Stufe und setzt `accent` darauf. Die Marke selbst trägt `tint-o`.
- **Stufen:** `tint-o` Blue, `tint-b` Ice, `tint-a` Silver, `tint-g` Gold, `tint-k` Amber, `tint-m` Red.
- **Kontrast:** Als Text auf `void` erreicht jede Stufe im Dark-Theme mindestens 10:1 und im Light-Theme mindestens 5,9:1. Text auf einer Tönung ist immer `on-accent`.
- **Gegenpol:** `counter` zeigt auf `tint-k`. Projekte in G, K oder M setzen `counter` auf `tint-o`.
- **Szene:** Die Tönung färbt Rand, Inneres und Staub der 3D-Szene. Zwei Tönungen in einer Ansicht gibt es nur in Übersichten, die mehrere Projekte nebeneinander zeigen.
- **Grenze:** Tönungen sind Identität und nie Zustand. Zustände nutzen `ok` und `alert` mit Wort.

Die Seite ist aus Komponenten gebaut: zwei `Tint`-Bänder mit `theme`, darin je Stufe ein `Tint` mit `OrbitMotif`, `Button` und `Link`. Die Hex-Werte liest die Seite aus den Tokens.
