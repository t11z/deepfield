# Toast

Eine kurze Meldung nach einer Aktion, deckend in `surface` mit Kante in `line-strong`.

- **Props:** `tone` (`ok`, `alert`, `neutral`, `accent`), `action` für eine Schaltfläche wie "Undo", `onClose` zeigt das Schließen-Symbol.
- **Text:** ein Satz ohne Punkt, der sagt, was geschehen ist.
- **Verhalten:** immer im Compact-Register. Platzierung und Zeitsteuerung liegen beim Verbraucher.
- **Nicht:** für Fehler, die eine Entscheidung brauchen. Dafür `Modal`.
