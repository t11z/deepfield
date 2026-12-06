# Tint

Setzt die Tönung eines Projekts für alles, was darin liegt: `accent` zeigt auf die gewählte Stufe der Spektralreihe, `counter` auf den passenden Gegenpol.

- **Wann:** einmal um die Wurzel einer Projektseite oder App. Mehrere Tönungen nebeneinander nur in Übersichten, die mehrere Projekte zeigen.
- **Props:** `tint` (`o` Blue, `b` Ice, `a` Silver, `g` Gold, `k` Amber, `m` Red), optional `theme` (`dark` oder `light`), `as` für das Element.
- **Verhalten:** Bei `g`, `k` und `m` wird `counter` auf `tint-o` gesetzt, sonst auf `tint-k`. `Scene`, `Hero` und `Slide` übernehmen die Tönung auch dann, wenn sie selbst ein Theme festlegen. Ein eigenes Element mit `data-theme` innerhalb von `Tint` setzt `accent` zurück; nimm dafür `Tint` mit `theme`.
- **Nicht:** Tönung als Zustand verwenden. Zustände sind `ok` und `alert`.

Der Verbraucher liefert: die Stufe und den Inhalt.
