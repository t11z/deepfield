# Klassen-API

Diese Seite beschreibt die Schnittstelle des Systems für Projekte ohne React: Klassen, Attribute, Zustände und Variablen. Sie trägt die Version 1.1; neu gegenüber 1.0 ist die Szene ohne React mit `data-scene` und ihren Attributen. Das HTML jeder Komponente ist aus der React-Bibliothek erzeugt, beide Wege ergeben also dasselbe Markup.

## Laden

1. `tokens.css`: Farben beider Themes, Abstände, Radien, Schriftfamilien und die `@font-face`-Regeln für die Dateien unter `fonts/`. Die Seite erzeugt die Datei aus `tokens.json`.
2. `components/bundle.css`: alle Klassen dieser Seite. Lade es nach `tokens.css`.
3. Setze `ts-canvas` auf `body`: Grund `void`, Text `ink-soft`, Schrift des Registers.

`components/bundle.js` und React braucht nur, wer die React-Komponenten nutzt. Die Live-Szene läuft ohne React über `standalone/scene.js` (Abschnitt Scene).

## Schalter

| Attribut | Werte | Wirkung |
|---|---|---|
| `data-theme` | `dark`, `light` | Farben des Themes für das Element und alles darin. Ohne Angabe gilt `dark`. |
| `data-tint` | `o`, `b`, `a`, `g`, `k`, `m` | Setzt `accent` auf diese Stufe der Spektralreihe und `counter` auf den Gegenpol: `tint-k`, bei `g`, `k` und `m` `tint-o`. Ohne Angabe gilt `o`. |
| `data-register` | `stage`, `compact` | Schaltet Höhen, Schriften, Abstände und Radien aller Komponenten darin. Ohne Angabe gilt `stage`. |

- Alle drei gelten für das Element und seinen Teilbaum und dürfen auf demselben Element stehen, etwa `<body class="ts-canvas" data-tint="k" data-register="compact">`.
- Die Klassen `ts-compact` und `ts-stage` sind gleichwertig zu `data-register` und dürfen auch auf einer einzelnen Komponente stehen.
- Ein Element mit `data-theme` innerhalb eines getönten Bereichs behält die Tönung. Das gilt bis zu zwei ineinander liegende Tönungen; tiefer verschachtelt wiederholt das Element mit `data-theme` das `data-tint` selbst.
- Schalte das Register höchstens einmal zurück: Compact um die Seite, Stage für einen Bereich darin.

## Zustände

Die Stile hängen an nativen Attributen und ARIA-Attributen. Das Projekt setzt sie, das Stylesheet zeichnet sie.

| Zustand | Gilt für |
|---|---|
| `aria-pressed="true"` | `ts-seg__opt`, `ts-tintpick__opt`; ein `ts-chip` als Schaltfläche trägt zusätzlich `ts-chip--selected` |
| `aria-selected="true"` | `ts-tabs__tab`, Zeilen einer `ts-table` |
| `aria-current="page"` | `ts-topbar__link`, `ts-sidenav__item`, `ts-pager__page`, letzter Eintrag in `ts-crumbs` |
| `aria-current="location"` | `ts-toc__link` |
| `disabled` | `ts-btn`, `ts-iconbtn` und alle Formularfelder |
| `:checked` | `ts-check`, `ts-switch` |
| `open` | `ts-disc` |
| `data-scene-live` | `ts-scene`, gesetzt von `standalone/scene.js`, solange die Szene läuft; blendet `ts-scene__fallback` aus |
| `:focus-visible` | jedes Bedienelement: 2px Ring in `focus` mit 2px Abstand |

## Hilfsklassen

| Klasse | Wirkung |
|---|---|
| `ts-canvas` | Seitengrund, Textfarbe, Schrift und 20px Innenabstand; auf `body` oder der Wurzel eines Bereichs mit eigenem Theme. Randlose Seiten setzen `body.ts-canvas { padding: 0 }` |
| `ts-row` | Zeile mit Umbruch und 12px Abstand |
| `ts-stack` | Spalte mit 16px Abstand |
| `ts-split` | Zwei gleich breite Spalten mit 24px Abstand |
| `ts-label` | Label in IBM Plex Mono, Versalien, gesperrt, in `muted` |
| `ts-sr` | Nur für Screenreader sichtbar, etwa die `caption` einer Tabelle |

## Register-Variablen

Eigene Bausteine lesen diese Variablen und folgen damit beiden Registern.

| Variable | Stage | Compact |
|---|---|---|
| `--ts-ctl-h` | `42px` | `30px` |
| `--ts-ctl-px` | `22px` | `14px` |
| `--ts-ctl-font` | `500 14px/20px var(--font-body)` | `600 13px/20px var(--font-body)` |
| `--ts-field-h` | `44px` | `30px` |
| `--ts-field-r` | `var(--radius-sm)` | `var(--radius-xs)` |
| `--ts-field-font` | `400 15px/22px var(--font-body)` | `400 13px/20px var(--font-body)` |
| `--ts-panel-r` | `var(--radius-lg)` | `var(--radius-sm)` |
| `--ts-panel-pad` | `var(--space-5)` | `14px` |
| `--ts-title` | `300 22px/28px var(--font-display)` | `400 16px/22px var(--font-display)` |
| `--ts-title-ls` | `-.01em` | `-.005em` |
| `--ts-text` | `400 16px/26px var(--font-body)` | `400 13px/20px var(--font-body)` |
| `--ts-small` | `400 13px/20px var(--font-body)` | `400 12px/18px var(--font-body)` |
| `--ts-label` | `400 10.5px/16px var(--font-mono)` | `500 10px/14px var(--font-mono)` |
| `--ts-label-ls` | `.2em` | `.14em` |
| `--ts-data` | `400 13px/20px var(--font-mono)` | `400 12px/18px var(--font-mono)` |
| `--ts-num` | `200 34px/38px var(--font-display)` | `300 30px/36px var(--font-display)` |
| `--ts-row` | `44px` | `36px` |
| `--ts-cell-px` | `var(--space-4)` | `14px` |
| `--ts-gap` | `var(--space-5)` | `var(--space-4)` |
| `--ts-chip-h` | `26px` | `22px` |
| `--ts-box` | `18px` | `16px` |
| `--ts-nav-h` | `36px` | `32px` |

## Stabilität

- Stabil in Version 1 sind alle Klassen, Modifikatoren, Attribute, Zustände und Variablen dieser Seite sowie die Namen der Tokens.
- Neues kommt in Version 1.1, 1.2 und so weiter hinzu und lässt Bestehendes unverändert.
- Umbenannt oder entfernt wird nur mit Version 2. Die erste Zeile von `bundle.css` nennt die Version.
- Kein Teil der Schnittstelle: einzelne Pixelwerte, die Pfaddaten des Zeichens (nimm die Dateien unter `inline/` und `assets/Logos/`), Klassen, die hier fehlen, und die Quelltexte unter `components/src/`.

## Komponenten · Marke

### Glyph

- Block: `ts-glyph`
- Elemente: keine
- Modifikatoren: keine
- Inline-SVG, einfarbig über `currentColor` (Standard `accent`). Die Pfade stehen in `inline/mark.svg` (ab 24px) und `inline/mark-small.svg` (darunter); kopiere sie in das Element.

```html
<svg class="ts-glyph" width="28" height="28" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
  <!-- Pfade aus inline/mark.svg -->
</svg>
```

### Brand

- Block: `ts-brand`
- Elemente: `ts-brand__sub`
- Modifikatoren: keine

```html
<span class="ts-brand">
  <svg class="ts-glyph" width="18" height="18" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
    <!-- Pfade aus inline/mark-small.svg -->
  </svg>
  vesta
  <span class="ts-brand__sub">/ docs</span>
</span>
```

### OrbitMotif

- Block: `ts-motif`
- Elemente: `ts-motif__core`, `ts-motif__orbit`, `ts-motif__sat`, `ts-motif__spec`
- Modifikatoren: `ts-motif__sat--counter`
- Ein SVG, dessen Teile über Klassen gefärbt werden. Lage und Zahl der Bahnen und Punkte sind frei; für Zustände an den Punkten `fill="var(--ok)"` oder ein hohler Kreis mit `stroke="var(--alert)"`.

```html
<svg class="ts-motif" width="320" height="120" viewBox="0 0 320 120" fill="none" aria-hidden="true">
  <ellipse class="ts-motif__orbit" cx="160" cy="60" rx="54" ry="14" transform="rotate(-10 160 60)"></ellipse>
  <ellipse class="ts-motif__orbit" cx="160" cy="60" rx="100" ry="26" transform="rotate(-10 160 60)"></ellipse>
  <circle class="ts-motif__core" cx="160" cy="60" r="13"></circle>
  <circle class="ts-motif__spec" cx="155.8" cy="55.8" r="3.4"></circle>
  <circle class="ts-motif__sat" cx="109.2" cy="64.1" r="3"></circle>
  <circle class="ts-motif__sat ts-motif__sat--counter" cx="232.5" cy="30.2" r="3"></circle>
</svg>
```

### Scene

- Block: `ts-scene`
- Elemente: `ts-scene__fallback`
- Modifikatoren: keine
- Das Markup allein zeigt den Schein in `accent` mit dem Zeichen. `standalone/scene.js` startet darauf die Live-Szene: lade erst three.js r158, dann das Skript. Attribute: `data-scene` (`pulsar` als Standard, `core`), `data-focus` (0 bis 1), `data-density` (`full`, `light`), `data-paused`. Das Skript folgt Änderungen an diesen Attributen und an `data-tint`, setzt `data-scene-live`, solange die Szene läuft, und lässt ohne three.js oder WebGL den Ersatz stehen. `window.TSprockScene` bietet `mount(el)`, `unmount(el)`, `mountAll(root)` und `retint()`. `data-theme="dark"` gehört immer dazu. Für `core` trägt der Ersatz ein `ts-motif`.

```html
<div class="ts-scene" data-scene="pulsar" data-theme="dark" data-tint="k" aria-hidden="true" style="height: 320px">
  <div class="ts-scene__fallback">
    <svg class="ts-glyph" width="160" height="160" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><!-- Pfade aus inline/mark.svg --></svg>
  </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js"></script>
<script src="standalone/scene.js"></script>
```

### TintPicker

- Block: `ts-tintpick`
- Elemente: `ts-tintpick__opt`
- Modifikatoren: keine
- Das Projekt liefert: Ein Klick setzt `aria-pressed="true"` auf genau eine Option und `data-tint` auf das Zielelement.

```html
<div class="ts-tintpick" role="group" aria-label="Project tint">
  <span class="ts-label">Tint K</span>
  <button type="button" class="ts-tintpick__opt" data-tint="o" aria-pressed="false" aria-label="Tint O, Blue" title="Blue"><i></i></button>
  <button type="button" class="ts-tintpick__opt" data-tint="b" aria-pressed="false" aria-label="Tint B, Ice" title="Ice"><i></i></button>
  <button type="button" class="ts-tintpick__opt" data-tint="a" aria-pressed="false" aria-label="Tint A, Silver" title="Silver">
    <i></i>
  </button>
  <button type="button" class="ts-tintpick__opt" data-tint="g" aria-pressed="false" aria-label="Tint G, Gold" title="Gold"><i></i></button>
  <button type="button" class="ts-tintpick__opt" data-tint="k" aria-pressed="true" aria-label="Tint K, Amber" title="Amber"><i></i></button>
  <button type="button" class="ts-tintpick__opt" data-tint="m" aria-pressed="false" aria-label="Tint M, Red" title="Red"><i></i></button>
</div>
```

## Komponenten · Aktionen

### Button

- Block: `ts-btn`
- Elemente: keine
- Modifikatoren: `ts-btn--block`, `ts-btn--danger`, `ts-btn--ghost`, `ts-btn--loading`, `ts-btn--primary`
- Zustände: `disabled`; beim Laden `ts-btn--loading` mit `aria-busy="true"` und einem `ts-spinner` vor dem Text. Als Link ein `a` mit denselben Klassen.

```html
<button type="button" class="ts-btn ts-btn--primary">Explore works</button>
<button type="button" class="ts-btn">GitHub</button>
<button type="button" class="ts-btn ts-btn--ghost">Cancel</button>
<button type="button" class="ts-btn ts-btn--danger">Remove</button>
<button type="button" class="ts-btn ts-btn--primary ts-btn--loading" aria-busy="true">
  <span class="ts-spinner" role="status" aria-label="Loading">
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-opacity=".3"></circle>
      <circle cx="8" cy="1.5" r="1.5" fill="currentColor"></circle>
    </svg>
  </span>
  Saving
</button>
```

### IconButton

- Block: `ts-iconbtn`
- Elemente: keine
- Modifikatoren: keine
- `aria-label` ist Pflicht.

```html
<button type="button" class="ts-iconbtn" aria-label="Close" title="Close">
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
    <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path>
  </svg>
</button>
```

### Link

- Block: `ts-link`
- Elemente: keine
- Modifikatoren: `ts-link--quiet`

```html
<a class="ts-link" href="#">Read the guide</a>
<a class="ts-link ts-link--quiet" href="#" target="_blank" rel="noreferrer">Explore on GitHub ↗</a>
```

### SegmentedControl

- Block: `ts-seg`
- Elemente: `ts-seg__opt`
- Modifikatoren: keine
- Das Projekt liefert: Ein Klick setzt `aria-pressed="true"` auf genau eine Option.

```html
<div class="ts-seg" role="group" aria-label="Theme">
  <button type="button" class="ts-seg__opt" aria-pressed="true">Dark</button>
  <button type="button" class="ts-seg__opt" aria-pressed="false">Light</button>
</div>
```

## Komponenten · Formulare

### Field

- Block: `ts-field`
- Elemente: `ts-field__error`, `ts-field__hint`, `ts-field__label`
- Modifikatoren: keine
- Das Projekt liefert: `label[for]` zeigt auf die `id` des Feldes, `aria-describedby` auf Hinweis oder Fehler. Der Fehler ersetzt den Hinweis.

```html
<div class="ts-field">
  <label class="ts-field__label" for="id1">Host name</label>
  <div class="ts-input"><input class="ts-input__el" id="id1" aria-describedby="id1-note" value="atlas-desktop" /></div>
  <div id="id1-note" class="ts-field__hint">Lowercase letters, digits and hyphens.</div>
</div>
<div class="ts-field">
  <label class="ts-field__label" for="id2">Address</label>
  <div class="ts-input ts-input--invalid">
    <input class="ts-input__el" aria-invalid="true" id="id2" aria-describedby="id2-note" value="10.0.4." />
  </div>
  <div id="id2-note" class="ts-field__error">Not a valid IPv4 address.</div>
</div>
```

### Input

- Block: `ts-input`
- Elemente: `ts-input__affix`, `ts-input__el`
- Modifikatoren: `ts-input--area`, `ts-input--disabled`, `ts-input--invalid`
- Zustände: ungültig mit `ts-input--invalid` auf der Hülle und `aria-invalid="true"` auf dem `input`; gesperrt mit `ts-input--disabled` und `disabled`. Vor- und Nachsatz sind optionale `ts-input__affix`-Elemente.

```html
<div class="ts-input">
  <input class="ts-input__el" placeholder="Search devices" aria-label="Search devices" />
  <span class="ts-input__affix"><kbd class="ts-kbd">/</kbd></span>
</div>
```

### Textarea

- Block: `ts-input`
- Elemente: `ts-input__affix`, `ts-input__el`
- Modifikatoren: `ts-input--area`, `ts-input--disabled`, `ts-input--invalid`
- Die Hülle von `Input` mit `ts-input--area`.

```html
<div class="ts-input ts-input--area">
  <textarea class="ts-input__el" rows="3" aria-label="Note">Agent heartbeat lost at 03:14.</textarea>
</div>
```

### Select

- Block: `ts-input`, `ts-select`
- Elemente: `ts-input__affix`, `ts-input__el`
- Modifikatoren: `ts-input--area`, `ts-input--disabled`, `ts-input--invalid`
- Ein natives `select` in der Hülle von `Input`, dahinter der Pfeil als `ts-input__affix`.

```html
<div class="ts-input ts-select">
  <select class="ts-input__el" aria-label="Policy">
    <option value="family" selected="">family-default</option>
    <option value="strict">strict</option>
  </select>
  <span class="ts-input__affix" aria-hidden="true">
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
      <path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  </span>
</div>
```

### Checkbox

- Block: `ts-check`
- Elemente: `ts-check__box`
- Modifikatoren: `ts-check--disabled`, `ts-check--radio`
- Der Zustand kommt vom nativen `input` (`:checked`, `disabled`); gesperrt zusätzlich `ts-check--disabled` auf dem `label`.

```html
<label class="ts-check">
  <input type="checkbox" checked="" />
  <span class="ts-check__box">
    <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
      <path d="M1 4l2.6 2.6L9 1.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  </span>
  Install updates
</label>
```

### Radio

- Block: `ts-check`
- Elemente: `ts-check__box`
- Modifikatoren: `ts-check--disabled`, `ts-check--radio`
- Wie `Checkbox`, mit `ts-check--radio` und `type="radio"`.

```html
<label class="ts-check ts-check--radio">
  <input type="radio" name="window" checked="" value="now" />
  <span class="ts-check__box"></span>
  Now
</label>
```

### RadioGroup

- Block: `ts-radiogroup`
- Elemente: keine
- Modifikatoren: `ts-radiogroup--row`
- Ein `fieldset` mit `legend`; alle `input` teilen sich `name`.

```html
<fieldset class="ts-radiogroup">
  <legend class="ts-field__label" style="padding: 0; margin-bottom: 8px">Update window</legend>
  <label class="ts-check ts-check--radio">
    <input type="radio" name="window" value="now" />
    <span class="ts-check__box"></span>
    Now
  </label>
  <label class="ts-check ts-check--radio">
    <input type="radio" name="window" checked="" value="night" />
    <span class="ts-check__box"></span>
    Tonight, 02:00
  </label>
</fieldset>
```

### Switch

- Block: `ts-switch`
- Elemente: `ts-switch__track`
- Modifikatoren: `ts-switch--disabled`
- Eine Checkbox mit `role="switch"`; der Zustand kommt von `:checked`.

```html
<label class="ts-switch">
  <input type="checkbox" role="switch" checked="" />
  <span class="ts-switch__track"></span>
  Auto-update
</label>
```

## Komponenten · Status

### StatusDot

- Block: `ts-status`
- Elemente: `ts-status__dot`
- Modifikatoren: `ts-status--accent`, `ts-status--alert`, `ts-status--neutral`, `ts-status--ok`
- Immer mit Wort. `ok` und `accent` gefüllt, `alert` und `neutral` als hohler Ring.

```html
<span class="ts-status ts-status--ok">
  <i class="ts-status__dot" aria-hidden="true"></i>
  Online
</span>
<span class="ts-status ts-status--alert">
  <i class="ts-status__dot" aria-hidden="true"></i>
  Offline
</span>
<span class="ts-status ts-status--neutral">
  <i class="ts-status__dot" aria-hidden="true"></i>
  Idle
</span>
<span class="ts-status ts-status--accent">
  <i class="ts-status__dot" aria-hidden="true"></i>
  Syncing
</span>
```

### Chip

- Block: `ts-chip`
- Elemente: `ts-chip__count`
- Modifikatoren: `ts-chip--selected`
- Als Filter ein `button` mit `aria-pressed`; gewählt zusätzlich `ts-chip--selected`.

```html
<button class="ts-chip ts-chip--selected" type="button" aria-pressed="true">
  All
  <span class="ts-chip__count">4</span>
</button>
<button class="ts-chip" type="button" aria-pressed="false">
  <span class="ts-status ts-status--ok">
    <i class="ts-status__dot" aria-hidden="true"></i>
    Online
  </span>
  <span class="ts-chip__count">3</span>
</button>
<span class="ts-chip">Windows 11</span>
```

### Kbd

- Block: `ts-kbd`
- Elemente: keine
- Modifikatoren: keine

```html
<kbd class="ts-kbd">Esc</kbd>
```

### Avatar

- Block: `ts-avatar`
- Elemente: keine
- Modifikatoren: `ts-avatar--lg`
- Inhalt sind die Initialen, `aria-label` der volle Name.

```html
<span class="ts-avatar" role="img" aria-label="Thomas Sprock">TS</span>
<span class="ts-avatar ts-avatar--lg" role="img" aria-label="Thomas Sprock">TS</span>
```

### Callout

- Block: `ts-callout`
- Elemente: `ts-callout__icon`, `ts-callout__title`
- Modifikatoren: `ts-callout--alert`, `ts-callout--ok`
- Töne: ohne Modifikator `accent`, dazu `ts-callout--ok` und `ts-callout--alert` (dort `role="alert"` und ein hohler Ring ohne Punkt).

```html
<div class="ts-callout" role="note">
  <span class="ts-callout__icon">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" stroke="currentColor"></circle>
      <circle cx="8" cy="8" r="2" fill="currentColor"></circle>
    </svg>
  </span>
  <span>
    <b class="ts-callout__title">Deterministic by design.</b>
    Same input, same verdict.
  </span>
</div>
<div class="ts-callout ts-callout--alert" role="alert">
  <span class="ts-callout__icon">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" stroke="currentColor"></circle>
    </svg>
  </span>
  <span>
    <b class="ts-callout__title">Agent heartbeat lost.</b>
    lyra-mini has not reported since 03:14.
  </span>
</div>
```

### Toast

- Block: `ts-toast`
- Elemente: `ts-toast__msg`
- Modifikatoren: keine
- Trägt immer `ts-compact`. Das Projekt liefert: Platzierung, Zeitsteuerung und das Schließen.

```html
<div class="ts-toast ts-compact" role="status">
  <span class="ts-status ts-status--ok"><i class="ts-status__dot" aria-hidden="true"></i></span>
  <span class="ts-toast__msg">Update 1.8.2 queued for vesta</span>
  <button type="button" class="ts-btn ts-btn--ghost ts-compact">Undo</button>
  <button type="button" class="ts-iconbtn" style="width: 26px; height: 26px; border-color: transparent" aria-label="Dismiss">
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path>
    </svg>
  </button>
</div>
```

### Progress

- Block: `ts-progress`
- Elemente: `ts-progress__fill`, `ts-progress__meta`, `ts-progress__track`
- Modifikatoren: `ts-progress--alert`, `ts-progress--inline`
- Die Breite der Füllung ist ein Inline-Stil in Prozent. `ts-progress--inline` ist die Zeilenform für Tabellen, `ts-progress--alert` färbt die Füllung.

```html
<div class="ts-progress">
  <div class="ts-progress__meta">
    <span>Rolling out 1.8.2</span>
    <b>62 %</b>
  </div>
  <div
    class="ts-progress__track"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow="62"
    aria-label="Rolling out 1.8.2">
    <div class="ts-progress__fill" style="width: 62%"></div>
  </div>
</div>
<span class="ts-progress ts-progress--inline">
  <div class="ts-progress__track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38">
    <div class="ts-progress__fill" style="width: 38%"></div>
  </div>
  38 %
</span>
```

### RingGauge

- Block: `ts-ring`
- Elemente: `ts-ring__arc`, `ts-ring__end`, `ts-ring__inner`, `ts-ring__label`, `ts-ring__track`, `ts-ring__value`
- Modifikatoren: `ts-ring--alert`
- Geometrie bei Größe `s`: Mitte `s/2`, Radius `r = s/2 − 6`, Bogen über `stroke-dasharray="Anteil·2πr 2πr"`, gedreht um −90°. Im Stage-Register 1,5px Strich mit Endpunkt (`ts-ring__end`, Radius 3), im Compact-Register 2px ohne Endpunkt.

```html
<span class="ts-ring" style="width: 84px; height: 84px" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="75">
  <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
    <circle class="ts-ring__track" cx="42" cy="42" r="36"></circle>
    <circle
      class="ts-ring__arc"
      cx="42"
      cy="42"
      r="36"
      stroke-width="1.5"
      stroke-dasharray="169.64600329384882 226.1946710584651"
      transform="rotate(-90 42 42)"></circle>
    <circle class="ts-ring__end" cx="6" cy="42.00000000000001" r="3"></circle>
  </svg>
  <span class="ts-ring__inner"><span class="ts-ring__value">75%</span></span>
</span>
<span
  class="ts-ring"
  style="width: 64px; height: 64px"
  role="meter"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-valuenow="38"
  aria-label="CPU">
  <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
    <circle class="ts-ring__track" cx="32" cy="32" r="26"></circle>
    <circle
      class="ts-ring__arc"
      cx="32"
      cy="32"
      r="26"
      stroke-width="2"
      stroke-dasharray="62.077870834934316 163.36281798666926"
      transform="rotate(-90 32 32)"></circle>
  </svg>
  <span class="ts-ring__inner">
    <span class="ts-ring__value" style="font-size: 16px; line-height: 20px">38%</span>
    <span class="ts-ring__label" style="font-size: 9px">CPU</span>
  </span>
</span>
```

### Spinner

- Block: `ts-spinner`
- Elemente: keine
- Modifikatoren: keine
- Die Drehung kommt aus dem Stylesheet und steht bei `prefers-reduced-motion` still.

```html
<span class="ts-spinner" role="status" aria-label="Loading">
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-opacity=".3"></circle>
    <circle cx="8" cy="1.5" r="1.5" fill="currentColor"></circle>
  </svg>
</span>
```

### EmptyState

- Block: `ts-empty`
- Elemente: `ts-empty__text`, `ts-empty__title`
- Modifikatoren: keine

```html
<div class="ts-empty">
  <h3 class="ts-empty__title">No devices yet</h3>
  <p class="ts-empty__text">Install the agent on a Windows PC and it appears here within a minute.</p>
  <button type="button" class="ts-btn ts-btn--primary">Add device</button>
</div>
```

### Tooltip

- Block: `ts-tip`
- Elemente: `ts-tip__bubble`
- Modifikatoren: `ts-tip--open`
- Reines CSS: erscheint bei Hover und Fokus im Inneren; `ts-tip--open` erzwingt die Anzeige. `aria-describedby` verbindet Ziel und Hinweis.

```html
<span class="ts-tip">
  <button type="button" class="ts-btn" aria-describedby="id1">Restart</button>
  <span id="id1" role="tooltip" class="ts-tip__bubble">Restart agent</span>
</span>
```

## Komponenten · Daten

### Table

- Block: `ts-table`
- Elemente: `ts-table__lead`, `ts-table__mono`, `ts-table__right`
- Modifikatoren: `ts-table--selectable`
- Zellen: `ts-table__lead` für die führende Spalte, `ts-table__mono` für Messwerte, `ts-table__right` für rechtsbündig. Wählbar mit `ts-table--selectable`; das Projekt setzt `aria-selected` und `tabindex="0"` auf die Zeilen.

```html
<table class="ts-table ts-table--selectable">
  <caption class="ts-sr">Devices</caption>
  <thead>
    <tr>
      <th scope="col">State</th>
      <th scope="col">Host</th>
      <th scope="col" class="ts-table__right">Last seen</th>
    </tr>
  </thead>
  <tbody>
    <tr aria-selected="true" tabindex="0">
      <td>
        <span class="ts-status ts-status--ok">
          <i class="ts-status__dot" aria-hidden="true"></i>
          Online
        </span>
      </td>
      <td class="ts-table__lead">atlas-desktop</td>
      <td class="ts-table__mono ts-table__right">00:00:04</td>
    </tr>
    <tr aria-selected="false" tabindex="0">
      <td>
        <span class="ts-status ts-status--alert">
          <i class="ts-status__dot" aria-hidden="true"></i>
          Offline
        </span>
      </td>
      <td class="ts-table__lead">lyra-mini</td>
      <td class="ts-table__mono ts-table__right">03:14:50</td>
    </tr>
  </tbody>
</table>
```

### Stat

- Block: `ts-stat`
- Elemente: `ts-stat__delta`, `ts-stat__unit`, `ts-stat__value`
- Modifikatoren: `ts-stat__delta--alert`, `ts-stat__delta--ok`

```html
<div class="ts-stat">
  <div class="ts-label">CPU avg</div>
  <div class="ts-stat__value">
    23
    <span class="ts-stat__unit">%</span>
  </div>
  <div class="ts-stat__delta ts-stat__delta--ok">−4 vs. last hour</div>
</div>
```

### StatGroup

- Block: `ts-statgroup`
- Elemente: keine
- Modifikatoren: keine
- Eine Reihe aus `ts-stat`-Elementen; die Haarlinien kommen aus dem Stylesheet.

```html
<div class="ts-statgroup">
  <div class="ts-stat">
    <div class="ts-label">Online</div>
    <div class="ts-stat__value">
      3
      <span class="ts-stat__unit">of 4</span>
    </div>
  </div>
  <div class="ts-stat">
    <div class="ts-label">Updates</div>
    <div class="ts-stat__value">
      2
      <span class="ts-stat__unit">pending</span>
    </div>
  </div>
</div>
```

### KeyValue

- Block: `ts-kv`
- Elemente: keine
- Modifikatoren: keine

```html
<dl class="ts-kv">
  <dt>Uptime</dt>
  <dd>6 d 04:12</dd>
  <dt>Agent</dt>
  <dd>1.8.2</dd>
</dl>
```

### Sparkline

- Block: `ts-spark`
- Elemente: `ts-spark__end`, `ts-spark__line`
- Modifikatoren: keine
- Die Punkte berechnet das Projekt: Werte linear auf Breite und Höhe abgebildet, 3px Rand.

```html
<svg class="ts-spark" width="96" height="28" viewBox="0 0 96 28" role="img" aria-label="Works shipped">
  <polyline class="ts-spark__line" points="3.0,25.0 21.0,19.5 39.0,22.3 57.0,11.3 75.0,14.0 93.0,3.0"></polyline>
  <circle class="ts-spark__end" cx="93" cy="3" r="2.2"></circle>
</svg>
```

### CodeBlock

- Block: `ts-code`
- Elemente: `ts-code__c`, `ts-code__copy`, `ts-code__head`, `ts-code__k`, `ts-code__s`
- Modifikatoren: keine
- Farben über `ts-code__k` (Schlüssel, Befehl), `ts-code__s` (Wert) und `ts-code__c` (Kommentar); die Zerlegung liefert der Hervorheber des Projekts. Das Kopieren liefert das Projekt.

```html
<div class="ts-code">
  <div class="ts-code__head">
    <span class="ts-label">pqc.yml</span>
    <button type="button" class="ts-code__copy ts-label">Copy</button>
  </div>
  <pre><code><span class="ts-code__c"># runs on every push
</span><span><span class="ts-code__k">steps</span>:
</span><span>  - <span class="ts-code__k">run</span>:<span class="ts-code__s"> pqc-check scan ./certs</span>
</span></code></pre>
</div>
```

### InlineCode

- Block: `ts-icode`
- Elemente: keine
- Modifikatoren: keine

```html
<code class="ts-icode">report.sarif</code>
```

## Komponenten · Flächen

### Panel

- Block: `ts-panel`
- Elemente: `ts-panel__actions`, `ts-panel__body`, `ts-panel__foot`, `ts-panel__head`, `ts-panel__title`
- Modifikatoren: `ts-panel--flush`
- Im Stage-Register Glas, im Compact-Register deckend mit abgesetzter Kopfzeile. `ts-panel--flush` nimmt dem Körper den Innenabstand (für Tabellen).

```html
<section class="ts-panel">
  <header class="ts-panel__head">
    <h3 class="ts-panel__title">Activity</h3>
    <div class="ts-panel__actions"><span class="ts-chip">Last 3 hours</span></div>
  </header>
  <div class="ts-panel__body">Content</div>
  <footer class="ts-panel__foot"><a class="ts-link ts-link--quiet" href="#">Open audit log</a></footer>
</section>
```

### Shell

- Block: `ts-shell`
- Elemente: `ts-shell__aside`, `ts-shell__body`, `ts-shell__content`, `ts-shell__header`, `ts-shell__main`, `ts-shell__side`, `ts-shell__sidefoot`, `ts-shell__top`
- Modifikatoren: `ts-shell--bare`, `ts-shell--docs`, `ts-shell__body--aside`
- Breiten über die Variablen `--ts-shell-side` und `--ts-shell-aside`. Ohne Seitenleiste `ts-shell--bare`, für Doku `ts-shell--docs` mit `ts-shell__top`, `ts-shell__side`, `ts-shell__content` und `ts-shell__aside` als direkten Kindern.

```html
<div class="ts-shell">
  <div class="ts-shell__side">
    Seitenleiste
    <div class="ts-shell__sidefoot">Fuß</div>
  </div>
  <div class="ts-shell__main">
    <header class="ts-topbar">Kopfzeile</header>
    <div class="ts-shell__header">Kennzahlen</div>
    <div class="ts-shell__body ts-shell__body--aside">
      <main class="ts-shell__content">Inhalt</main>
      <aside>Detailspalte</aside>
    </div>
  </div>
</div>
```

### Modal

- Block: `ts-modal`
- Elemente: `ts-modal__actions`, `ts-modal__body`, `ts-modal__scrim`, `ts-modal__title`
- Modifikatoren: `ts-modal__scrim--inline`
- Das Projekt liefert: Fokus in den Dialog und zurück, Escape und Klick auf den Grund zum Schließen. `ts-modal__scrim--inline` stellt den Dialog im Fluss dar.

```html
<div class="ts-modal__scrim">
  <div class="ts-modal" role="dialog" aria-modal="true" aria-labelledby="id1">
    <h2 id="id1" class="ts-modal__title">Remove lyra-mini?</h2>
    <div class="ts-modal__body">The device leaves the fleet.</div>
    <div class="ts-modal__actions">
      <button type="button" class="ts-btn ts-btn--ghost">Cancel</button>
      <button type="button" class="ts-btn ts-btn--danger">Remove device</button>
    </div>
  </div>
</div>
```

### Tabs

- Block: `ts-tabs`
- Elemente: `ts-tabs__list`, `ts-tabs__panel`, `ts-tabs__tab`
- Modifikatoren: keine
- Das Projekt liefert: `aria-selected` und `tabindex` auf den Reitern, das Ein- und Ausblenden der Flächen, Pfeiltasten.

```html
<div class="ts-tabs">
  <div class="ts-tabs__list" role="tablist">
    <button
      id="id1-t-overview"
      type="button"
      role="tab"
      class="ts-tabs__tab"
      aria-selected="true"
      aria-controls="id1-p-overview"
      tabindex="0">
      Overview
    </button>
    <button
      id="id1-t-alerts"
      type="button"
      role="tab"
      class="ts-tabs__tab"
      aria-selected="false"
      aria-controls="id1-p-alerts"
      tabindex="-1">
      Alerts
    </button>
  </div>
  <div id="id1-p-overview" role="tabpanel" aria-labelledby="id1-t-overview" class="ts-tabs__panel">Four devices, one offline.</div>
</div>
```

### Disclosure

- Block: `ts-disc`
- Elemente: `ts-disc__body`
- Modifikatoren: keine
- Ein natives `details`; der Zustand kommt vom Attribut `open`.

```html
<details class="ts-disc" open="">
  <summary>Does a scan need network access?</summary>
  <div class="ts-disc__body">No. Checks read local files and never call out.</div>
</details>
```

## Komponenten · Navigation

### TopBar

- Block: `ts-topbar`
- Elemente: `ts-topbar__end`, `ts-topbar__link`, `ts-topbar__links`
- Modifikatoren: `ts-topbar--bare`, `ts-topbar--linksend`
- Die aktive Seite trägt `aria-current="page"`. `ts-topbar--bare` ohne Linie, `ts-topbar--linksend` rückt die Links nach rechts.

```html
<header class="ts-topbar">
  <span class="ts-brand">
    <svg class="ts-glyph" width="18" height="18" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      <!-- Pfade aus inline/mark-small.svg -->
    </svg>
    pqc-check
    <span class="ts-brand__sub">/ docs</span>
  </span>
  <nav class="ts-topbar__links" aria-label="Primary">
    <a class="ts-topbar__link" href="#" aria-current="page">Guides</a>
    <a class="ts-topbar__link" href="#">Reference</a>
  </nav>
  <div class="ts-topbar__end"><button type="button" class="ts-btn ts-compact">GitHub</button></div>
</header>
```

### SideNav

- Block: `ts-sidenav`
- Elemente: `ts-sidenav__badge`, `ts-sidenav__dot`, `ts-sidenav__item`, `ts-sidenav__label`
- Modifikatoren: keine
- Der aktive Eintrag trägt `aria-current="page"`. Einträge sind `a` mit `href` oder `button`.

```html
<nav class="ts-sidenav">
  <div class="ts-sidenav__label ts-label">Monitor</div>
  <a class="ts-sidenav__item" href="#" aria-current="page">
    <i class="ts-sidenav__dot" aria-hidden="true"></i>
    Fleet
  </a>
  <a class="ts-sidenav__item" href="#">
    <i class="ts-sidenav__dot" aria-hidden="true"></i>
    Alerts
    <span class="ts-sidenav__badge">1</span>
  </a>
</nav>
```

### Breadcrumbs

- Block: `ts-crumbs`
- Elemente: keine
- Modifikatoren: keine
- Der letzte Eintrag trägt `aria-current="page"`; die Schrägstriche kommen aus dem Stylesheet.

```html
<nav aria-label="Breadcrumb" class="">
  <ol class="ts-crumbs">
    <li><a href="#">Fleet</a></li>
    <li aria-current="page">Overview</li>
  </ol>
</nav>
```

### Pagination

- Block: `ts-pager`
- Elemente: `ts-pager__page`, `ts-pager__pages`
- Modifikatoren: keine
- Die aktuelle Seite trägt `aria-current="page"`; das Blättern liefert das Projekt.

```html
<nav class="ts-pager" aria-label="Pagination">
  <span style="margin-right: auto">21–40 of 172</span>
  <button type="button" class="ts-iconbtn" aria-label="Previous page">
    <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true" style="transform: scaleX(-1)">
      <path d="M1 1l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  </button>
  <span class="ts-pager__pages">
    <button type="button" class="ts-pager__page">1</button>
    <button type="button" class="ts-pager__page" aria-current="page">2</button>
    <button type="button" class="ts-pager__page">3</button>
    <span aria-hidden="true" style="align-self: center; padding: 0 2px">…</span>
    <button type="button" class="ts-pager__page">9</button>
  </span>
  <button type="button" class="ts-iconbtn" aria-label="Next page">
    <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true">
      <path d="M1 1l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
  </button>
</nav>
```

### Toc

- Block: `ts-toc`
- Elemente: `ts-toc__link`
- Modifikatoren: `ts-toc__link--sub`
- Der aktuelle Abschnitt trägt `aria-current="location"`; das Projekt bestimmt ihn beim Scrollen.

```html
<nav class="ts-toc" aria-label="On this page">
  <div class="ts-label">On this page</div>
  <a class="ts-toc__link" href="#workflow" aria-current="location">Add the workflow</a>
  <a class="ts-toc__link ts-toc__link--sub" href="#exit">Exit codes</a>
</nav>
```

### PrevNext

- Block: `ts-prevnext`
- Elemente: `ts-prevnext__card`, `ts-prevnext__title`
- Modifikatoren: `ts-prevnext__card--next`

```html
<nav class="ts-prevnext" aria-label="Pages">
  <a class="ts-prevnext__card" href="#">
    <span class="ts-label">Previous</span>
    <span class="ts-prevnext__title">First scan</span>
  </a>
  <a class="ts-prevnext__card ts-prevnext__card--next" href="#">
    <span class="ts-label">Next</span>
    <span class="ts-prevnext__title">Writing checks</span>
  </a>
</nav>
```

## Komponenten · Marketing

### Kicker

- Block: `ts-kicker`
- Elemente: keine
- Modifikatoren: `ts-kicker--plain`
- `ts-kicker--plain` ohne Linie.

```html
<div class="ts-kicker">Selected open-source works</div>
```

### Hero

- Block: `ts-hero`
- Elemente: `ts-hero__actions`, `ts-hero__art`, `ts-hero__copy`, `ts-hero__corner`, `ts-hero__nav`, `ts-hero__text`, `ts-hero__title`
- Modifikatoren: keine
- Bleibt mit `data-theme="dark"` immer dunkel. `ts-hero__art` nimmt die Szene oder ihr statisches Markup, `ts-hero__nav` eine `ts-topbar ts-topbar--bare`, `ts-hero__corner` den Platz unten rechts.

```html
<section class="ts-hero" data-theme="dark" data-register="stage">
  <div class="ts-hero__copy">
    <div class="ts-kicker">Selected open-source works</div>
    <h1 class="ts-hero__title">Systems built for autonomy.</h1>
    <p class="ts-hero__text">Agent protocols, local media engines and interactive worlds.</p>
    <div class="ts-hero__actions"><button type="button" class="ts-btn ts-btn--primary">Explore works</button></div>
  </div>
</section>
```

### FeatureCard

- Block: `ts-feature`
- Elemente: `ts-feature__index`, `ts-feature__text`, `ts-feature__title`
- Modifikatoren: keine

```html
<article class="ts-feature">
  <div class="ts-feature__index">01</div>
  <h3 class="ts-feature__title">Deterministic checks</h3>
  <p class="ts-feature__text">Same input, same verdict.</p>
  <div><a class="ts-link ts-link--quiet" href="#">How checks work</a></div>
</article>
```

### ProjectCard

- Block: `ts-project`
- Elemente: `ts-project__links`, `ts-project__name`, `ts-project__text`
- Modifikatoren: keine
- Die Tönung des Projekts kommt über `data-tint` auf einem umschließenden Element.

```html
<div data-tint="k">
  <article class="ts-project">
    <div class="ts-kicker ts-kicker--plain">t11z · Python · Rust</div>
    <h2 class="ts-project__name">
      <svg class="ts-glyph" width="30" height="30" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
        <!-- Pfade aus inline/mark.svg -->
      </svg>
      vesta
    </h2>
    <p class="ts-project__text">Self-hosted remote administration and fleet monitoring.</p>
    <div class="ts-project__links">
      <a class="ts-link ts-link--quiet" href="#" target="_blank" rel="noreferrer">Explore on GitHub ↗</a>
    </div>
  </article>
</div>
```

### Footer

- Block: `ts-footer`
- Elemente: `ts-footer__links`, `ts-footer__note`
- Modifikatoren: keine

```html
<footer class="ts-footer">
  <span class="ts-footer__note">Personal, independent open-source works.</span>
  <nav class="ts-footer__links" aria-label="Footer">
    <a href="#">Imprint</a>
    <a href="#">Privacy</a>
  </nav>
</footer>
```

## Komponenten · Doku

### Prose

- Block: `ts-prose`
- Elemente: keine
- Modifikatoren: keine
- Setzt schlichtes HTML: `h1` bis `h3`, `p`, Listen, `a`, `strong`, `code`, `blockquote`, `hr`, `table`. Der Absatz direkt nach `h1` wird zur Einleitung; `ts-lead` erzwingt das an anderer Stelle.

```html
<article class="ts-prose">
  <h1>CI integration</h1>
  <p>Run the readiness checks on every push.</p>
  <h2>Add the workflow</h2>
  <p>
    Results land in
    <code>report.sarif</code>
    .
  </p>
</article>
```

## Komponenten · Slides

### Slide

- Block: `ts-slide`
- Elemente: `ts-slide__art`, `ts-slide__body`, `ts-slide__foot`, `ts-slide__in`, `ts-slide__kicker`, `ts-slide__num`, `ts-slide__text`, `ts-slide__title`
- Modifikatoren: `ts-slide--content`, `ts-slide--number`, `ts-slide--statement`
- Format 16:9, alle Größen folgen der Breite der Folie. Layouts: `ts-slide--title`, `ts-slide--statement`, `ts-slide--number`, `ts-slide--content`. `ts-slide__art` nimmt rechts ein Motiv.

```html
<section class="ts-slide ts-slide--number">
  <div class="ts-slide__in">
    <div class="ts-slide__kicker">03 — Output</div>
    <div class="ts-slide__num">
      <div class="ts-bignum">
        12
        <span class="ts-bignum__unit">works</span>
      </div>
    </div>
    <h2 class="ts-slide__title">Shipped as open source in 24 months.</h2>
  </div>
  <div class="ts-slide__foot">
    <span>tsprock.dev</span>
    <span>03</span>
  </div>
</section>
```

### BigNumber

- Block: `ts-bignum`
- Elemente: `ts-bignum__caption`, `ts-bignum__unit`
- Modifikatoren: keine

```html
<div>
  <div class="ts-bignum">
    99.2
    <span class="ts-bignum__unit">%</span>
  </div>
  <span class="ts-bignum__caption ts-label">Fleet uptime</span>
</div>
```
