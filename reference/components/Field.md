# Field

Rahmt ein Eingabeelement mit Label, Hinweis und Fehlermeldung und verbindet sie barrierefrei.

- **Props:** `label`, `hint`, `error`, `size`; das Eingabeelement als einziges Kind.
- **Verhalten:** vergibt die `id`, setzt `aria-describedby` und markiert das Kind bei `error` als ungültig. Der Fehler ersetzt den Hinweis.
- **Text:** Label in Versalien über die Stile, im Quelltext in Satzschreibung. Fehlermeldungen sagen, was falsch ist und was gilt.
- **Nicht:** Platzhalter als Label verwenden.
