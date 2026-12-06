# Input

Das einzeilige Textfeld: deckend in `surface`, Kante in `line-strong`, Fokusring in `focus`.

- **Props:** alle nativen Attribute von `input`, dazu `prefix`, `suffix`, `invalid`, `disabled`, `size`.
- **Größe:** 44px mit `radius-sm` im Stage-Register, 30px mit `radius-xs` im Compact-Register.
- **Zustände:** ungültig mit Kante in `alert`, immer zusammen mit einer Meldung über `Field`.
- **Nicht:** ohne Label oder `aria-label` verwenden.
