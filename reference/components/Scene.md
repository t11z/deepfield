# Scene

Die Live-Szene der Marke in zwei Varianten, beide beleuchtet von `accent`.

- **`pulsar`** (Standard): das Logo in drei Dimensionen. Ein dichter Stern dreht sich um seine Rotationsachse; die Magnetachse ist dagegen geneigt, deshalb schwenken Feldlinien und Strahlen wie ein Leuchtfeuer, und der Stern flammt auf, wenn ein Strahl den Betrachter streift.
- **`core`:** ein Glaskern, eine geneigte Staubscheibe mit Halo und drei Haarlinien-Orbits.
- **Wann:** Hero von Marketing-Seiten, Titel-Slides, Login, Leerzustände, Dashboard-Kopf. Eine Szene pro Ansicht, eine Variante pro Seite.
- **Voraussetzung:** `window.THREE` (three.js r158, klassisches Build) muss auf der Seite geladen sein. Ohne three.js oder ohne WebGL zeigt `pulsar` das `Glyph` und `core` das `OrbitMotif` auf einem Schein in `accent`.
- **Props:** `variant`, `focus` (0 bis 1, horizontale Lage des Zentrums, Standard 0.5), `density` (`full` oder `light` mit weniger Partikeln), `paused`, `tint` für eine eigene Stufe. Die Größe kommt vom Container; gib ihm eine Höhe.
- **Verhalten:** malt immer ihren eigenen dunklen Grund und steht auf hellen Seiten als dunkles Fenster, hält bei `prefers-reduced-motion` ein Standbild, pausiert außerhalb des Sichtfelds, begrenzt das Pixelverhältnis auf 1,5.
- **Ohne React:** `standalone/scene.js` startet dieselbe Szene auf einem Element `ts-scene` mit `data-scene` (Karte `SceneStandalone`).
- **Nicht:** hinter Tabellen, Formulare oder Fließtext legen.

Der Verbraucher liefert: einen Container mit Höhe und three.js auf der Seite.
