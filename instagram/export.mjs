#!/usr/bin/env node
// Export the kit to PNGs at Instagram's exact sizes.
//   node instagram/export.mjs [--only <id,id>] [--guides] [--out <dir>] [--spec <file.mjs>]
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';
import { SIZES, pagePieceHtml, previewHtml } from './templates.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n) => (args.includes(`--${n}`) ? args[args.indexOf(`--${n}`) + 1] : undefined);

const outDir = path.resolve(opt('out') || path.join(here, 'out'));
const specFile = opt('spec') ? path.resolve(opt('spec')) : path.join(here, 'examples.mjs');
const only = opt('only')?.split(',');
const guides = flag('guides');

const CHROME = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

async function findChrome() {
  for (const p of CHROME) {
    try { await access(p); return p; } catch {}
  }
  throw new Error('Chrome not found. Set CHROME_PATH to a Chrome or Chromium binary.');
}

const { examples } = await import(pathToFileURL(specFile).href);
const specs = only ? examples.filter((s) => only.includes(s.id)) : examples;
if (!specs.length) throw new Error('No pieces matched.');

await mkdir(outDir, { recursive: true });
const browser = await puppeteer.launch({ executablePath: await findChrome(), headless: true });
const flagged = [];
try {
  for (const spec of specs) {
    const { w, h } = SIZES[spec.template];
    const page = await browser.newPage();
    await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
    await page.setContent(pagePieceHtml(spec, { guides }), { waitUntil: 'networkidle0' });
    await page.waitForSelector('html[data-ready="1"]');
    const overflow = Number(await page.$eval('html', (el) => el.dataset.overflow));
    const file = path.join(outDir, `${spec.id}${guides ? '.guides' : ''}.png`);
    await page.screenshot({ path: file, clip: { x: 0, y: 0, width: w, height: h } });
    await page.close();
    if (overflow) flagged.push(spec.id);
    console.log(`${overflow ? '! ' : '  '}${path.relative(process.cwd(), file)}  ${w}x${h}${overflow ? '  OVERFLOW (marked in red)' : ''}`);
  }
} finally {
  await browser.close();
}

await writeFile(path.join(outDir, 'preview.html'), previewHtml(examples));
console.log(`  ${path.relative(process.cwd(), path.join(outDir, 'preview.html'))}  contact sheet with the grid-crop toggle`);
if (flagged.length) console.warn(`\nText overflows in: ${flagged.join(', ')}. Shorten it or lower titleSize.`);
