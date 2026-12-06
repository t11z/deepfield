# SceneStandalone

Die Live-Szene ohne React: `standalone/scene.js` startet auf jedem Element `ts-scene` mit `data-scene` denselben Code wie die Komponente `Scene`.

- **Laden:** erst three.js r158 (klassisches Build), dann `standalone/scene.js`. Das Skript startet alle Szenen der Seite selbst, sobald das Dokument steht.
- **Markup:** `<div class="ts-scene" data-scene="pulsar" data-theme="dark" aria-hidden="true">` mit einer Höhe und einem `ts-scene__fallback` darin, der das Zeichen (`pulsar`) oder das Orbit-Motiv (`core`) als SVG trägt.
- **Attribute:** `data-scene` (`pulsar` als Standard, `core`), `data-focus` (0 bis 1, horizontale Lage des Zentrums), `data-density` (`full`, `light`), `data-paused` (hält das Bild an). Das Skript liest sie beim Start und folgt jeder Änderung.
- **Tönung:** das Licht kommt aus `accent`. `data-tint` auf dem Element oder einem Vorfahren tönt die Szene; ein Wechsel wirkt sofort.
- **Ersatz:** ohne three.js oder ohne WebGL bleibt der `ts-scene__fallback` stehen. Läuft die Szene, trägt das Element `data-scene-live` und das Stylesheet blendet den Ersatz aus.
- **API:** `window.TSprockScene` mit `mount(el)`, `unmount(el)`, `mountAll(root)` und `retint()`. Nach dem Laden eingefügte Szenen startet `mount` oder `mountAll`; `retint` liest `accent` neu, wenn die Farbe auf anderem Weg als über `data-tint` wechselt.
- **Verhalten:** wie `Scene`: eigener dunkler Grund, Standbild bei `prefers-reduced-motion`, Pause außerhalb des Sichtfelds, Pixelverhältnis höchstens 1,5.
- **Nicht:** zusammen mit der Komponente `Scene` auf demselben Element einsetzen. Seiten mit React nehmen `Scene`.

Der Verbraucher liefert: three.js auf der Seite, einen Container mit Höhe und das SVG für den Ersatz (`inline/mark.svg` für `pulsar`).
