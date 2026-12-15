// Renders the concept case studies on the Work page into images.
//
//   node scripts/render-work.mjs                 every project
//   node scripts/render-work.mjs osteria-lume    one project
//   node scripts/render-work.mjs --screens ...   only the screens (a quick look)
//
// Each project in scripts/work-src/<slug>/ is a set of standalone HTML
// pages: the "screens" (the concept business's own site, drawn as a real
// site at 1440 wide or a 390-wide phone) and the "compositions" that lay
// those screens out for the case study (cover, brand sheet, phone strip...).
// The script:
//   1. renders every screen at 2x in headless Chrome, into
//      scripts/work-src/.out/<slug>/ (not committed);
//   2. renders every composition the same way (they place the screen PNGs
//      from step 1);
//   3. writes each composition as WebP at up to three widths into
//      public/assets/work/<slug>/ (committed), and their sizes into
//      src/data/work-images.json, which the pages read.
//
// The case studies are shown only as these images: nothing of a concept
// site is live HTML on DesignActiv's own pages, so nothing in it can be
// clicked or selected.
//
// Needs: Google Chrome (or Edge) and sharp (both already on the build
// machine). The brand typefaces are open-licence (SIL OFL) families that
// must be installed on the machine that renders: Cormorant Garamond and
// Karla (Osteria Lume), Instrument Serif and Inter (Studio Maré), Sora
// (Clara Dental). The photographs are in scripts/work-src/photos/,
// with their credits.
//
// No dependency beyond sharp: Chrome is driven over its DevTools protocol.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { pathToFileURL, fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'scripts/work-src');
const OUT = path.join(SRC, '.out');
const PUBLIC = path.join(ROOT, 'public/assets/work');
const MANIFEST = path.join(ROOT, 'src/data/work-images.json');

const DESKTOP = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };
const WIDTHS = [640, 1280, 2400];

/* Per project: the screens, then the compositions (the images the page shows).
   A `full` screen is captured at the page's whole height. */
const PROJECTS = {
  'osteria-lume': {
    screens: [
      { name: 'home', file: 'home.html', ...DESKTOP, full: true },
      { name: 'home-top', file: 'home.html', ...DESKTOP },
      { name: 'menu', file: 'menu.html', ...DESKTOP, full: true },
      { name: 'p-menu', file: 'phone-menu.html', ...PHONE },
      { name: 'p-book', file: 'phone-book.html', ...PHONE },
      { name: 'p-done', file: 'phone-done.html', ...PHONE },
    ],
    comps: [
      { name: 'cover', file: 'comp-cover.html', ...DESKTOP },
      { name: 'brand', file: 'comp-brand.html', ...DESKTOP },
      { name: 'flow', file: 'comp-flow.html', ...DESKTOP },
      { name: 'home', file: 'comp-home.html', ...DESKTOP, full: true, widths: [640, 1280, 2000] },
      { name: 'menu', file: 'comp-menu.html', ...DESKTOP },
    ],
  },
  'studio-mare': {
    screens: [
      { name: 'home', file: 'home.html', ...DESKTOP, full: true },
      { name: 'home-top', file: 'home.html', ...DESKTOP },
      { name: 'prices', file: 'prices.html', ...DESKTOP, full: true },
      { name: 'p-service', file: 'phone-service.html', ...PHONE },
      { name: 'p-time', file: 'phone-time.html', ...PHONE },
      { name: 'p-email', file: 'phone-email.html', ...PHONE },
    ],
    comps: [
      { name: 'cover', file: 'comp-cover.html', ...DESKTOP },
      { name: 'brand', file: 'comp-brand.html', ...DESKTOP },
      { name: 'flow', file: 'comp-flow.html', ...DESKTOP },
      { name: 'home', file: 'comp-home.html', ...DESKTOP, full: true, widths: [640, 1280, 2000] },
      { name: 'prices', file: 'comp-prices.html', ...DESKTOP },
    ],
  },
  'clara-dental': {
    screens: [
      { name: 'home', file: 'home.html', ...DESKTOP, full: true },
      { name: 'home-top', file: 'home.html', ...DESKTOP },
      { name: 'desk', file: 'desk.html', ...DESKTOP },
      { name: 'p-request', file: 'phone-request.html', ...PHONE },
      { name: 'p-forms', file: 'phone-forms.html', ...PHONE },
      { name: 'p-done', file: 'phone-done.html', ...PHONE },
    ],
    comps: [
      { name: 'cover', file: 'comp-cover.html', ...DESKTOP },
      { name: 'brand', file: 'comp-brand.html', ...DESKTOP },
      { name: 'flow', file: 'comp-flow.html', ...DESKTOP },
      { name: 'home', file: 'comp-home.html', ...DESKTOP, full: true, widths: [640, 1280, 2000] },
      { name: 'desk', file: 'comp-desk.html', ...DESKTOP },
    ],
  },
};

const CHROMES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function openChrome() {
  const bin = CHROMES.find((p) => fs.existsSync(p));
  if (!bin) throw new Error('No Chrome or Edge found');
  const port = 9400 + Math.floor(Math.random() * 400);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'render-work-'));
  const proc = spawn(bin, [
    '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
    '--hide-scrollbars', '--no-first-run', '--disable-extensions', '--mute-audio',
    '--allow-file-access-from-files', 'about:blank',
  ], { stdio: 'ignore' });

  let wsUrl;
  for (let i = 0; i < 60 && !wsUrl; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      wsUrl = list.find((t) => t.type === 'page')?.webSocketDebuggerUrl;
    } catch {}
    if (!wsUrl) await sleep(200);
  }
  if (!wsUrl) throw new Error('Chrome did not start');

  const ws = new WebSocket(wsUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0;
  const pending = new Map();
  const waiters = [];
  ws.addEventListener('message', (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
    } else if (msg.method) {
      for (let i = waiters.length - 1; i >= 0; i--) {
        if (waiters[i].method === msg.method) waiters.splice(i, 1)[0].res(msg.params);
      }
    }
  });
  const send = (method, params = {}) =>
    new Promise((res, rej) => {
      pending.set(++id, { res, rej });
      ws.send(JSON.stringify({ id, method, params }));
    });
  const once = (method) => new Promise((res) => waiters.push({ method, res }));
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };

  await send('Page.enable');
  await send('Runtime.enable');

  async function shoot(file, { width, height, full }, outFile) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: false });
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    const loaded = once('Page.loadEventFired');
    await send('Page.navigate', { url: pathToFileURL(file).href });
    await loaded;
    // Fonts and every image decoded, so nothing renders half-loaded.
    const missing = await evaluate(`(async () => {
      await document.fonts.ready;
      const imgs = [...document.images];
      await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
      return imgs.filter((i) => !i.naturalWidth).map((i) => i.getAttribute('src'));
    })()`);
    if (missing.length) throw new Error(`${path.basename(file)}: images not found: ${missing.join(', ')}`);
    let h = height;
    if (full) {
      h = await evaluate('Math.ceil(document.documentElement.scrollHeight)');
      await send('Emulation.setDeviceMetricsOverride', { width, height: h, deviceScaleFactor: 2, mobile: false });
      await sleep(150);
    }
    await sleep(120);
    const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    fs.writeFileSync(outFile, Buffer.from(r.data, 'base64'));
    return { width, height: h };
  }

  async function close() {
    ws.close();
    proc.kill();
    await sleep(300);
    try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
  }

  return { shoot, close };
}

const args = process.argv.slice(2);
const screensOnly = args.includes('--screens');
const only = args.filter((a) => !a.startsWith('--'));
const slugs = only.length ? only : Object.keys(PROJECTS);
for (const s of slugs) if (!PROJECTS[s]) throw new Error(`Unknown project: ${s}`);

const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
const chrome = await openChrome();

try {
  for (const slug of slugs) {
    const { screens, comps } = PROJECTS[slug];
    const src = path.join(SRC, slug);
    const out = path.join(OUT, slug);
    const pub = path.join(PUBLIC, slug);
    fs.mkdirSync(out, { recursive: true });

    for (const s of screens) {
      if (!fs.existsSync(path.join(src, s.file))) { console.log(`${slug}  screen  ${s.name}  (no ${s.file} yet)`); continue; }
      const size = await chrome.shoot(path.join(src, s.file), s, path.join(out, `${s.name}.png`));
      console.log(`${slug}  screen  ${s.name}  ${size.width}x${size.height}`);
    }
    if (screensOnly) continue;

    fs.rmSync(pub, { recursive: true, force: true });
    fs.mkdirSync(pub, { recursive: true });

    manifest[slug] = {};
    for (const c of comps) {
      const png = path.join(out, `comp-${c.name}.png`);
      await chrome.shoot(path.join(src, c.file), c, png);
      const meta = await sharp(png).metadata();
      const widths = (c.widths || WIDTHS).filter((w) => w <= meta.width);
      const sizes = [];
      for (const w of widths) {
        const file = path.join(pub, `${c.name}-${w}.webp`);
        const info = await sharp(png).resize({ width: w }).webp({ quality: 80, effort: 5 }).toFile(file);
        sizes.push({ w, h: info.height, kb: Math.round(info.size / 1024) });
      }
      const top = sizes[sizes.length - 1];
      manifest[slug][c.name] = { width: top.w, height: top.h, widths };
      console.log(`${slug}  image   ${c.name}  ${sizes.map((s) => `${s.w}w ${s.kb}KB`).join(', ')}`);
    }
  }
} finally {
  await chrome.close();
}

if (!screensOnly) fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
if (!screensOnly) console.log('wrote', path.relative(ROOT, MANIFEST));
