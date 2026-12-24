/* Renders the social cards, public/assets/img/og-card.png (EN),
   og-card-pt.png (PT) and og-card-es.png (ES), at 1200x630 with a headless Chromium browser, using
   the site's own font and colours. The headline, its highlighted (accent)
   word and the label mirror home.h1 (the *word* in it) and og.imageAlt in
   src/i18n/ui.ts: change them here when those change, then run

     node scripts/og-card.mjs

   from the repo root. It uses Edge or Chrome at their usual Windows paths; set
   BROWSER to another Chromium binary where neither is there. */
import { writeFileSync, copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const here = join(tmpdir(), 'designactiv-og');
const repo = process.cwd();
mkdirSync(join(here, 'fonts'), { recursive: true });
for (const f of ['geist-latin', 'geist-latin-ext'])
  copyFileSync(join(repo, 'public/assets/fonts', f + '.woff2'), join(here, 'fonts', f + '.woff2'));
copyFileSync(join(repo, 'scripts/og/hero-shop.webp'), join(here, 'hero-shop.webp'));

/* The home page's own look: the near-black ground with its two rails, the
   headline with its sky-blue word, and the shop (the hero's drawing of
   2026-12-22, kept for these cards: scripts/og/hero-shop.webp). */
const cards = {
  en: { label: 'Web agency for small businesses', h1: 'Everything your business needs to grow ', mark: 'online' },
  pt: { label: 'Agência web para pequenas empresas', h1: 'Tudo que seu negócio precisa para crescer ', mark: 'online' },
  es: { label: 'Agencia web para pequeñas empresas', h1: 'Todo lo que tu negocio necesita para crecer ', mark: 'online', size: 64 },
};

const browser = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((f) => f && existsSync(f));
if (!browser) throw new Error('No browser found: set BROWSER to a Chromium binary.');

for (const [lang, c] of Object.entries(cards)) {
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
@font-face{font-family:G;font-weight:100 900;src:url(fonts/geist-latin.woff2) format('woff2');unicode-range:U+0000-00FF}
@font-face{font-family:G;font-weight:100 900;src:url(fonts/geist-latin-ext.woff2) format('woff2');unicode-range:U+0100-02FF}
*{margin:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden;background:#0E0E0C}
.rail{position:absolute;top:0;bottom:0;width:1px;background:rgb(225 232 245 / .10)}
.rail.l{left:36px}.rail.r{right:36px}
.line{position:absolute;left:0;right:0;bottom:104px;height:1px;background:rgb(225 232 245 / .10)}
.copy{position:absolute;left:72px;top:0;bottom:104px;width:560px;display:flex;flex-direction:column;justify-content:center;gap:26px}
.label{font:500 23px/1.2 G;color:#9AA5B8}
h1{font:500 ${c.size ?? 70}px/1.02 G;letter-spacing:-.045em;color:#EEF2F8;text-wrap:balance}
h1 span{color:#47B5FF}
.shop{position:absolute;right:54px;top:62px;width:554px}
.foot{position:absolute;left:72px;right:72px;bottom:0;height:104px;display:flex;align-items:center;justify-content:space-between}
.mark{font:600 30px/1 G;letter-spacing:-.03em;color:#EEF2F8}.mark b{color:#47B5FF;font-weight:inherit}
.url{font:400 25px/1 G;color:#9AA5B8}
</style></head><body>
<span class="rail l"></span><span class="rail r"></span>
<span class="line"></span>
<div class="copy"><p class="label">${c.label}</p><h1>${c.h1}<span>${c.mark}</span>.</h1></div>
<img class="shop" src="hero-shop.webp" alt="">
<div class="foot"><span class="mark">DesignActiv<b>.</b></span><span class="url">designactiv.com</span></div>
</body></html>`;
  const page = join(here, `card-${lang}.html`);
  writeFileSync(page, html);
  const out = join(repo, 'public/assets/img', `og-card${lang === 'en' ? '' : '-' + lang}.png`);
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--user-data-dir=${join(here, 'profile')}`, '--window-size=1200,630', '--virtual-time-budget=3000',
    `--screenshot=${out}`, pathToFileURL(page).href,
  ], { stdio: 'inherit' });
  console.log('wrote', out);
}
