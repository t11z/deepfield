#!/usr/bin/env node
// Renders every reference page and component preview in dark and light into reference/screenshots/,
// then refreshes MANIFEST.json. Needs Playwright with Chromium (`require('playwright')` must resolve).
// Screenshots are not byte-reproducible across machines, so CI checks them by hash only.
import { createServer } from 'node:http';
import { readFileSync, existsSync, rmSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
import { createRequire } from 'node:module';
import { ROOT, readJson, write, writeManifest } from './lib.mjs';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = await import('playwright')); }

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '');
  const file = join(ROOT, path);
  if (!file.startsWith(ROOT) || !existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const cards = readJson(join(ROOT, 'reference/cards.json'));
const outDir = join(ROOT, 'reference/screenshots');
rmSync(outDir, { recursive: true, force: true });

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const failures = [];
for (const card of cards) {
  for (const theme of ['dark', 'light']) {
    const width = card.width ?? 720;
    const ctx = await browser.newContext({ viewport: { width, height: card.height ?? 240 }, deviceScaleFactor: 1, reducedMotion: 'reduce', colorScheme: theme });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    // Keep the render offline-safe: block everything that is not served from this repository.
    await page.route('**/*', (route) => (route.request().url().startsWith(base) ? route.continue() : route.abort()));
    await page.goto(`${base}/reference/${card.kind}/${card.name}.html?theme=${theme}`, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(card.kind === 'pages' ? 1500 : 400);
    const buf = await page.screenshot({ fullPage: true, animations: 'disabled' });
    write(join(outDir, `${card.name}.${theme}.png`), buf);
    if (errors.length) failures.push(`${card.name} (${theme}): ${errors.join('; ')}`);
    await ctx.close();
  }
}
await browser.close();
server.close();
writeManifest(ROOT);
console.log(`rendered ${cards.length * 2} screenshots`);
if (failures.length) { console.error('page errors:\n' + failures.join('\n')); process.exit(1); }
