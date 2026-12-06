# Modal

Ein Dialog für eine Entscheidung, die nicht warten kann: deckend in `surface`, `radius-lg`, über einem abgedunkelten Grund.

- **Props:** `open`, `title`, der Text als Kind, `actions`, `onClose` (Escape und Klick auf den Grund), `inline` für die Darstellung im Fluss.
- **Text:** der Titel ist die Frage, der Text nennt die Folge, die Schaltflächen wiederholen das Verb: "Remove device".
- **Aktionen:** Abbrechen als `ghost` links, die Entscheidung rechts. Unumkehrbares als `danger`.
- **Nicht:** für Meldungen ohne Entscheidung, und nie ein Modal über einem Modal.
