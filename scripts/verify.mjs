#!/usr/bin/env node
// CI guard against hand edits. Passes only if every generated file is exactly what the export produced:
//   1. source/ matches source/SOURCE.json (the artifact snapshot, file by file).
//   2. Rebuilding dist/ and reference/ from source/ reproduces the committed files byte for byte.
//   3. Every generated file, screenshots and CHANGELOG.md included, matches MANIFEST.json, and
//      MANIFEST.json lists nothing that is missing.
//   4. package.json, dist/version.json and MANIFEST.json agree on the version and the artifact version.
//   5. With --base <ref>: if the export changed since <ref>, the version went up, and every commit
//      since <ref> that touches generated files carries an "Artifact-Version: <v>" trailer naming
//      the exported artifact version.
import { readFileSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, GENERATED_DIRS, sha256, walk, readJson, parseArgs } from './lib.mjs';

const args = parseArgs(process.argv.slice(2));
const errors = [];
const fail = (m) => errors.push(m);

// 1. source snapshot
const src = readJson(join(ROOT, 'source/SOURCE.json'));
const listed = new Map(src.files.map((f) => [f.path, f.sha256]));
for (const f of walk(join(ROOT, 'source')).filter((f) => f !== 'SOURCE.json')) {
  if (!listed.has(f)) fail(`source/${f} is not in source/SOURCE.json`);
  else if (sha256(readFileSync(join(ROOT, 'source', f))) !== listed.get(f)) fail(`source/${f} differs from the exported snapshot`);
  listed.delete(f);
}
for (const f of listed.keys()) fail(`source/${f} is listed in SOURCE.json but missing`);

// 2. reproducible build
const tmp = mkdtempSync(join(tmpdir(), 'deepfield-'));
try {
  execFileSync(process.execPath, [join(ROOT, 'scripts/export.mjs'), '--build-only', '--out', tmp], { stdio: 'pipe' });
  for (const dir of ['dist', 'reference']) {
    const built = walk(join(tmp, dir));
    const committed = walk(join(ROOT, dir)).filter((f) => !f.startsWith('screenshots/'));
    for (const f of built) {
      if (!existsSync(join(ROOT, dir, f))) fail(`${dir}/${f} is missing; run the export`);
      else if (!readFileSync(join(ROOT, dir, f)).equals(readFileSync(join(tmp, dir, f)))) fail(`${dir}/${f} was edited by hand (does not match a rebuild from source/)`);
    }
    for (const f of committed) if (!built.includes(f)) fail(`${dir}/${f} is not produced by the export`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

// 3. manifest
const manifest = readJson(join(ROOT, 'MANIFEST.json'));
const seen = new Set();
for (const dir of GENERATED_DIRS) {
  for (const f of walk(join(ROOT, dir))) {
    const p = `${dir}/${f}`;
    seen.add(p);
    if (!(p in manifest.files)) fail(`${p} is not in MANIFEST.json`);
    else if (manifest.files[p] !== sha256(readFileSync(join(ROOT, p)))) fail(`${p} does not match MANIFEST.json`);
  }
}
if (existsSync(join(ROOT, 'CHANGELOG.md'))) {
  seen.add('CHANGELOG.md');
  if (manifest.files['CHANGELOG.md'] !== sha256(readFileSync(join(ROOT, 'CHANGELOG.md')))) fail('CHANGELOG.md does not match MANIFEST.json');
}
for (const p of Object.keys(manifest.files)) if (!seen.has(p)) fail(`${p} is in MANIFEST.json but missing`);

// 4. versions agree
const pkg = readJson(join(ROOT, 'package.json'));
const ver = readJson(join(ROOT, 'dist/version.json'));
if (pkg.version !== ver.version || pkg.version !== manifest.version) fail(`version mismatch: package.json ${pkg.version}, dist/version.json ${ver.version}, MANIFEST.json ${manifest.version}`);
if (ver.artifact.version !== src.artifact.version || manifest.artifact.version !== src.artifact.version) fail('artifact version differs between source/SOURCE.json, dist/version.json and MANIFEST.json');

// 5. history rules against a base ref (pull requests)
if (args.base) {
  const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' }).trim();
  const base = String(args.base);
  const paths = [...GENERATED_DIRS, 'MANIFEST.json', 'CHANGELOG.md'];
  const changed = git('diff', '--name-only', `${base}...HEAD`, '--', ...paths);
  if (changed) {
    let baseVersion = null;
    try { baseVersion = JSON.parse(git('show', `${base}:package.json`)).version; } catch { /* first export */ }
    if (baseVersion && baseVersion === pkg.version) fail(`generated files changed but the version stayed ${pkg.version}; every export is a new version`);
    for (const sha of git('rev-list', `${base}..HEAD`, '--', ...paths).split('\n').filter(Boolean)) {
      const msg = git('log', '-1', '--format=%B', sha);
      const m = /^Artifact-Version:\s*(\S+)\s*$/m.exec(msg);
      if (!m) fail(`commit ${sha.slice(0, 7)} changes generated files without an "Artifact-Version:" trailer`);
      else if (sha === git('rev-list', '-1', 'HEAD', '--', ...paths) && m[1] !== src.artifact.version) fail(`commit ${sha.slice(0, 7)} names artifact ${m[1]}, source/ holds ${src.artifact.version}`);
    }
  }
}

if (errors.length) {
  console.error(`deepfield verify failed (${errors.length}):\n- ` + errors.join('\n- '));
  console.error('\nThis repository only takes exports from Claude Design. Change the artifact and run the export (see CLAUDE.md).');
  process.exit(1);
}
console.log(`deepfield ${pkg.version} (artifact ${src.artifact.version}): all generated files match the export`);
