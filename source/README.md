Thomas Sprock ist die persönliche Marke hinter tsprock.dev. Die Gestaltungsrichtung heißt Deep Field: ein Körper im Zentrum, etwas, das ihn umkreist, Licht als einziges Material auf fast schwarzem Grund.

## Grundsätze

- Der Grund ist dunkel und ruhig, Farbe entsteht durch Leuchten. Flächen bekommen Kanten statt Schatten.
- Jede Ansicht hat genau eine Akzentfarbe. Sie heißt `accent` und zeigt auf die Tönung des Projekts.
- Runde Formen stammen aus dem Orbit: Pille, Kreis, Ring, Ellipse. Ecken von Flächen sind weich (`radius-sm`, `radius-lg`), nie spitz.
- Die Szene gehört auf die Bühne, Arbeitsflächen bleiben ruhig.

## Zwei Register

| | Stage | Compact |
|---|---|---|
| Für | Marketing-Seiten, Slides, Login, Leerzustände, Lesestrecken der Doku | Admin-UIs, Tabellen, Formulare, Navigation |
| Schriftstile | `stage-display`, `stage-headline`, `stage-title`, `stage-lead`, `stage-body`, `stage-label` | `compact-title`, `compact-body`, `compact-strong`, `compact-data`, `compact-label` |
| Panels | `glass` mit `line`, `radius-lg`, 20px Innenabstand | `surface` mit `line`, `radius-sm`, 12 bis 16px Innenabstand |
| Zeilenhöhe in Tabellen | 44px | 36px |
| Schaltflächen | 42px | 30px |
| Überschriften | Sora 200 und 300 | Sora 400 |

Wähle das Register nach Dichte: eine Aussage pro Bildschirm ist Stage, mehr als eine Handvoll Datenpunkte ist Compact. Eine Seite darf beide führen (Doku: Lesestrecke in Stage, Navigation und Tabellen in Compact). Mische nie Stile beider Register im selben Panel.

## Farbe

- Setze Seiten auf `void`. Deckende Flächen sind `surface`, durchscheinende `glass`.
- Setze Überschriften in `ink`, Fließtext in `ink-soft`, Labels und Hilfstext in `muted`.
- `line` ist dekorativ. Jede Kante, die ein Bedienelement begrenzt, nimmt `line-strong` oder `accent`.
- Text auf `accent` ist immer `on-accent`.
- `counter` ist der Gegenpol zu `accent` und erscheint höchstens einmal pro Ansicht, etwa für einen Kicker oder einen Datenpunkt.
- Zustände tragen ein Wort: `ok` als gefüllter Punkt, `alert` als hohler Ring.
- Fokus: 2px durchgezogener Ring in `focus` mit 2px Abstand in der Farbe des Grunds.

### Tönung je Projekt

Jedes Projekt wählt eine Stufe der Spektralreihe (`tint-o`, `tint-b`, `tint-a`, `tint-g`, `tint-k`, `tint-m`) und setzt `accent` darauf. Die Marke selbst trägt `tint-o`. Alle Stufen sind gleich hell, deshalb gelten alle Kontrastangaben für jede Tönung. Projekte in G, K oder M setzen `counter` auf `tint-o`. Tönungen bedeuten Identität und werden nie als Zustand verwendet.

### Themes

Dark ist der Standard für Marketing, Admin und Slides. Light ist der Standard für Doku und für Slides, die gedruckt oder in hellen Räumen gezeigt werden. Beide Themes nutzen dieselben Token-Namen; im Light-Theme ist jede Tönung ihre dunkle Stufe.

## Typografie

- Sora für Überschriften, Hanken Grotesk für Text und UI, IBM Plex Mono für Labels, Messwerte und Code.
- Überschriften stehen in Satzschreibung und enden mit Punkt, wenn sie eine Aussage sind: "Systems built for autonomy."
- Labels (`stage-label`, `compact-label`) stehen immer in Versalien und sind gesperrt.
- Zahlen mit Einheit: die Zahl im Display-Schnitt, die Einheit kleiner in `muted`.

## Form

- Schaltflächen und Status-Chips sind Pillen (`radius-pill`). Primär gefüllt in `accent`, sekundär mit Kante in `line-strong`.
- Kennzahlen im Stage-Register: dünner Ring mit einem Endpunkt. Im Compact-Register: Ring mit 2px-Bogen oder 4px-Balken.
- Es gibt noch keinen Icon-Satz. Verwende für Symbole nur Kreis, Ring und Punkt.

## Logo

- Das Zeichen zeigt das Dipolfeld eines Neutronensterns: Feldlinien schließen sich um einen dichten Kern, zwei Strahlen treten an den Polen der um 26° geneigten Magnetachse aus.
- Es gibt zwei Formen. Die volle Form mit zwei Schleifenpaaren gilt ab 24px, die Kleinform mit einem Schleifenpaar und kräftigerem Strich darunter. `Glyph` wählt selbst.
- Die Wortmarke setzt das Zeichen links und "Thomas Sprock" in Sora 400 rechts. Das Zeichen ist 40 hoch bei 24px Schrift, der Abstand beträgt ein Drittel der Zeichenhöhe.
- Das Zeichen ist immer einfarbig: `ink` in der Wortmarke der Marke, `accent` vor einem Projektnamen, `on-accent` auf einer Akzentfläche.
- Das App-Symbol ist ein Quadrat in `accent` mit gerundeten Ecken (14 von 64) und dem Zeichen in `on-accent` auf 70 % der Fläche.
- Halte ringsum ein Viertel der Zeichenhöhe frei.
- Nimm im Code `Glyph` und `Brand`. Die Dateien unter `assets/Logos/` sind für Favicon und Export. Projekte ohne React betten `inline/mark.svg` (ab 24px) oder `inline/mark-small.svg` (darunter) als Inline-SVG mit der Klasse `ts-glyph` ein.
- Name, Zeichen und Wortmarke sind von der MIT-Lizenz des Systems ausgenommen (Abschnitt Lizenz).
- Drehe und spiegle das Zeichen nie, richte die Achse nie auf, fülle die Schleifen nie. Das Orbit-Motiv der Szene (`OrbitMotif`) ist Bildsprache und steht nie anstelle des Zeichens.

## Die Szene

- Die Szene hat zwei Varianten. `pulsar` ist der Standard und das Logo in drei Dimensionen: ein dichter Stern, Dipol-Feldlinien und zwei Strahlen, die um die Rotationsachse schwenken; der Stern flammt auf, wenn ein Strahl den Betrachter streift. `core` zeigt einen Glaskern (verformte Kugel mit Fresnel-Rand und Streiflichtern), eine geneigte Staubscheibe mit dünnem Halo und drei Haarlinien-Orbits.
- Eine Seite zeigt genau eine Variante. Ohne Angabe läuft `pulsar`.
- Licht: beide Varianten nehmen ihre Farbe aus `accent`.
- Technik: mit React die Komponente `Scene`, ohne React das Skript `standalone/scene.js` auf einem Element `ts-scene` mit `data-scene`. Beide führen denselben Code aus und brauchen three.js r158 auf der Seite.
- Ort: live (Three.js) im Hero von Marketing-Seiten, auf Titel-Slides, im Login, in Leerzuständen und im Dashboard-Kopf. Nie hinter Tabellen, Formularen oder Fließtext.
- Grund: die Szene malt immer ihren eigenen dunklen Grund. Auf hellen Seiten steht sie als dunkles Fenster, der `Hero` bleibt dunkel.
- Platz: die Szene steht rechts, der Text links auf freiem `void`.
- Budget: höchstens 8.000 Partikel, Pixelverhältnis höchstens 1,5, eine Szene pro Ansicht. `pulsar` dreht sich einmal in vierzig Sekunden.
- Bewegung: langsam und stetig, ohne Auslöser durch Scrollen. Bei `prefers-reduced-motion` steht ein einzelnes Bild.
- Ersatz: ohne WebGL bleibt ein radialer Schein in `accent` auf `void` mit dem Zeichen (`pulsar`) oder dem Orbit-Motiv (`core`); in UI und Slides zeichnen SVG-Ellipsen die Orbits nach.

## Komponenten

- Die Bibliothek liegt als `window.TSprock` in `components/bundle.js`, ihre Stile in `components/bundle.css`. Lade in dieser Reihenfolge: `tokens.css`, `bundle.css`, React 18 mit ReactDOM 18, `bundle.js`. `Scene` braucht zusätzlich three.js r158 als klassisches Build (`window.THREE`).
- Setze die Klasse `ts-canvas` auf `body`: Grund `void`, Text `ink-soft`, Schrift des Registers.
- Umschließe eine Projektseite mit `Tint` und jeden Werkzeugbereich mit `Register value="compact"`. Ohne beides gelten `tint-o` und Stage. Jede Komponente lässt sich über `size` auch einzeln einem Register zuweisen.
- Projekte ohne React laden nur `tokens.css` und `bundle.css` und schreiben das HTML selbst. Tönung, Register und Theme schalten sie mit `data-tint`, `data-register` und `data-theme`. Die Live-Szene startet `standalone/scene.js`. Der Abschnitt Klassen-API nennt alle Klassen und das HTML jeder Komponente; halte dich daran.
- Hilfsklassen: `ts-row` (Zeile mit Umbruch), `ts-stack` (Spalte), `ts-split` (zwei Spalten), `ts-label` (Label in Versalien).
- Baue Ansichten aus den Komponenten. Fehlt etwas, schreibe es mit Tokens und den Register-Variablen (`--ts-ctl-h`, `--ts-row`, `--ts-title`, `--ts-text`, `--ts-label`), damit es beiden Registern folgt.

| Gruppe | Komponenten |
|---|---|
| Marke | `Tint`, `TintPicker`, `Register`, `Glyph`, `Brand`, `OrbitMotif`, `Scene` |
| Aktionen | `Button`, `IconButton`, `Link`, `SegmentedControl` |
| Formulare | `Field`, `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `RadioGroup`, `Switch` |
| Status | `StatusDot`, `Chip`, `Kbd`, `Avatar`, `Callout`, `Toast`, `Progress`, `RingGauge`, `Spinner`, `EmptyState`, `Tooltip` |
| Daten | `Table`, `Stat`, `StatGroup`, `KeyValue`, `Sparkline`, `CodeBlock`, `InlineCode` |
| Flächen | `Panel`, `Shell`, `Modal`, `Tabs`, `Disclosure` |
| Navigation | `TopBar`, `SideNav`, `Breadcrumbs`, `Pagination`, `Toc`, `PrevNext` |
| Marketing | `Kicker`, `Hero`, `FeatureCard`, `ProjectCard`, `Footer` |
| Doku | `Prose` |
| Slides | `Slide`, `BigNumber` |

Die Schauseiten Stage, Compact, Docs und Spectrum zeigen die Register als ganze Bildschirme und sind vollständig aus diesen Komponenten gebaut. Nimm ihren Quelltext als Vorlage für neue Seiten.

## Stimme

- Die Marke spricht Englisch, in kurzen Aussagesätzen ohne Ausrufezeichen und ohne Emoji.
- Schaltflächen beginnen mit einem Verb: "Explore works", "Add device", "Open session".
- Projektnamen behalten ihre Schreibweise (`vesta`, `pqc-check`, `PRIMACY2`).
