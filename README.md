# deepfield

Deep Field is the design system of [tsprock.dev](https://tsprock.dev). This repository delivers it to projects
as a versioned, read-only export. The design itself lives in Claude Design, in the artifact
[tsprock.dev Design System](https://claude.ai/artifact/YY6RumDmZ3HrVP7NSbhoTo), and nowhere else.

Nothing here is edited by hand. Every change starts in the artifact; an export copies it into this repository
as a new version. CI rejects any generated file that does not match the export.

## What a project gets

| Path | Content |
|---|---|
| `dist/tokens.css` | Colour, spacing, radius and font tokens as CSS custom properties, both themes (`data-theme="dark"`, the default, and `data-theme="light"`), one class per type style (`.stage-display` … `.compact-label`), `@font-face` for every font. Carries its version as `--deepfield-version`. |
| `dist/bundle.css` | Component styles (`ts-*` classes) and the register variables (`.ts-stage`, `.ts-compact`). Load after `tokens.css`. |
| `dist/fonts/` | Sora, Hanken Grotesk, IBM Plex Mono (woff2, SIL OFL 1.1, see `OFL.txt`). `tokens.css` references them relatively. |
| `dist/tokens.json` | The tokens as data, unchanged from the artifact. |
| `dist/tailwind/theme.css` | Tailwind CSS v4 theme: every colour utility maps to a token, the default palette is removed, type styles become `text-stage-*` / `text-compact-*`. |
| `dist/version.json` | Package version, artifact slug and version, the artifact's last change. |
| `reference/` | Orientation for building UIs: the brand book (`README.md`), every component's guideline (`components/<Name>.md`), the showcase pages Stage, Compact, Docs, Spectrum and Cover (`pages/`), every component preview as HTML, and screenshots of all of them in dark and light (`screenshots/`). Open `reference/index.html` through a local web server. |

`reference/` uses the artifact's React 18 bundle to render. Projects read it for structure and effect and
compare their result against the screenshots; they do not copy its markup or load its JavaScript.

## Using it in a project

Pin an exact version. Every export is tagged `v<version>`.

```jsonc
// package.json
"devDependencies": { "@t11z/deepfield": "github:t11z/deepfield#v1.0.0" }
```

```css
@import "@t11z/deepfield/tokens.css";
@import "@t11z/deepfield/bundle.css";
/* Tailwind v4 projects, after @import "tailwindcss": */
@import "@t11z/deepfield/tailwind.css";
```

Projects without a build step copy `dist/` of a tagged version unchanged into their static assets and keep
`dist/version.json` beside it.

Tint and register are set once, on `<html>`, and recorded in the project's CLAUDE.md. A project's own styles use
tokens only. A test in each project fails when its pinned version differs from the newest tag here.

## Exporting a new version

See [CLAUDE.md](CLAUDE.md). In short: read the artifact's `project/` files, verify them against the artifact's
file hashes, run `npm run export -- --from <dir> --artifact-version <v>`, then `npm run screenshots`, commit with
an `Artifact-Version:` trailer and open a pull request. The version follows semver: removed tokens or classes are
major, added ones minor, everything else patch.

## Files written by hand

Only the tooling: `scripts/`, `.github/`, `package.json` (except its `version`, which the export sets), this README
and CLAUDE.md.
