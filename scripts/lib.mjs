// Shared helpers for the deepfield export tooling. Deterministic by design:
// no timestamps, sorted traversal, stable JSON.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const ARTIFACT_URL = 'https://claude.ai/artifact/YY6RumDmZ3HrVP7NSbhoTo';
export const ARTIFACT_SLUG = 'ff62b38c-9897-4c70-a26c-2b44226905ca';

// Directories whose content is produced by the export and must never be edited by hand.
export const GENERATED_DIRS = ['source', 'dist', 'reference'];

export const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

export function walk(dir, base = dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p, base));
    else out.push(relative(base, p).split(sep).join('/'));
  }
  return out;
}

export function write(path, data) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
}

export const json = (obj) => JSON.stringify(obj, null, 2) + '\n';
export const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));

export function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const key = a.slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) args[key] = true;
    else { args[key] = next; i++; }
  }
  return args;
}

// Writes MANIFEST.json: the hash of every generated file. CI compares against it.
export function writeManifest(root = ROOT) {
  const version = readJson(join(root, 'dist/version.json'));
  const files = {};
  for (const dir of GENERATED_DIRS) {
    for (const f of walk(join(root, dir))) files[`${dir}/${f}`] = sha256(readFileSync(join(root, dir, f)));
  }
  for (const f of ['CHANGELOG.md']) if (existsSync(join(root, f))) files[f] = sha256(readFileSync(join(root, f)));
  write(join(root, 'MANIFEST.json'), json({ version: version.version, artifact: version.artifact, files }));
}
