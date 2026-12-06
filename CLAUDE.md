# deepfield

A one-way export of the Deep Field design system from Claude Design. The artifact
"tsprock.dev Design System" (slug `ff62b38c-9897-4c70-a26c-2b44226905ca`) is the only source of truth.
Read README.md for what the repository delivers.

## Never edit generated files

`source/`, `dist/`, `reference/`, `MANIFEST.json` and `CHANGELOG.md` are written by `scripts/export.mjs` and
`scripts/screenshots.mjs` only. `scripts/verify.mjs` (CI) rejects any byte that differs from a rebuild or from
the manifest. If something looks wrong in them (a missing style, an undocumented class, a broken preview), the
fix belongs in Claude Design, followed by a new export. Do not patch it here, and do not add CSS, components or
documentation that the artifact does not contain.

## Export procedure

1. `list_files` on the artifact: note its `version` and the `sha256` of every file under `project/`.
2. Read every file under `project/` with `read_file` (`paths`, at most 32 per call) and place each one at its
   path relative to `project/` in an empty directory. Match files by `sha256`; stop if any hash differs or any
   file is missing. Files the artifact keeps only as uploads (the `assets/Logos/*.svg`) are not served and
   cannot be exported.
3. `npm ci`, then `npm run export -- --from <dir> --artifact-version <version>`. The script replaces `source/`,
   rebuilds `dist/` and `reference/`, sets the package version (semver from the token and class diff; override
   with `--version`) and prepends a CHANGELOG entry.
4. `npm run screenshots` (Playwright with Chromium) renders `reference/screenshots/` and refreshes
   `MANIFEST.json`.
5. `npm run verify`, then commit everything on a branch with the trailer `Artifact-Version: <version>` and open
   a pull request. After merge, the release workflow tags `v<version>`.

## Tooling changes

Changes to `scripts/` or `.github/` are ordinary code changes. A change that alters build output needs a new
export (new version) in the same pull request so that verify stays green.
