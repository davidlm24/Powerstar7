#!/usr/bin/env node
/* =========================================================================
   Draw the paper's grain, public/assets/img/grain-*.webp (themes.css, --grain).

     node scripts/grain.mjs

   Even noise: random values with everything coarse taken out, so nothing
   clumps and the tile's repeat cannot be seen. One tile of 96 CSS px for each
   screen density, so a grain is always one real dot of the screen. The pale
   half shows on the dark page and on the blue, the deep blue half on the
   light page and on the blue.

   It prints the lowest contrast the page's muted text (and white, on the
   blue) can have against a single speck: keep it above 4.5.
   ========================================================================= */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/assets/img');
const TILE = 96; // CSS px; --grain-size in themes.css
const LIGHT = 0.02; // the pale half's opacity at one standard deviation
const DEEP = 0.016; // the deep blue half's
/* Denser screens have smaller dots, so theirs are a touch stronger. */
const DENSITIES = [
  ['1x', 1, 1],
  ['125x', 1.25, 1.08],
  ['15x', 1.5, 1.15],
  ['2x', 2, 1.3],
];
/* Ground and text: dark, light, the blue panels. */
const GROUNDS = [
  ['#0e0e0c', '#9aa5b8'],
  ['#f1f4f8', '#556076'],
  ['#1363df', '#ffffff'],
];

/* The same numbers on every run, so the files only change with the recipe. */
function random(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return (((t ^ (t >>> 14)) >>> 0) + 0.5) / 4294967296;
  };
}

/* White noise minus its own blur, wrapped at the edges, to one standard
   deviation. */
function noise(n, next) {
  const z = Float32Array.from({ length: n * n }, () => Math.sqrt(-2 * Math.log(next())) * Math.cos(2 * Math.PI * next()));
  const kernel = [1 / 16, 4 / 16, 6 / 16, 4 / 16, 1 / 16];
  const blur = (from, dx, dy) =>
    from.map((_, i) => {
      const x = i % n;
      const y = (i - x) / n;
      return kernel.reduce((sum, w, k) => {
        const d = k - 2;
        return sum + w * from[((y + d * dy + n) % n) * n + ((x + d * dx + n) % n)];
      }, 0);
    });
  const soft = blur(blur(z, 1, 0), 0, 1);
  const even = z.map((v, i) => v - soft[i]);
  const sd = Math.sqrt(even.reduce((sum, v) => sum + v * v, 0) / even.length);
  return even.map((v) => Math.max(-2.4, Math.min(2.4, v / sd)));
}

function tile(n, strength) {
  const next = random(11);
  const z = noise(n, next);
  const pixels = Buffer.alloc(n * n * 4);
  z.forEach((v, i) => {
    // What rounding leaves over is passed on at random, so faint steps stay true.
    const a = Math.floor(Math.abs(v) * (v > 0 ? LIGHT : DEEP) * strength * 255 + next());
    if (a) pixels.set([...(v > 0 ? [238, 244, 255] : [10, 24, 56]), a], i * 4);
  });
  return pixels;
}

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const linear = (v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
const luminance = ([r, g, b]) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
const contrast = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

for (const [name, density, strength] of DENSITIES) {
  const n = TILE * density;
  const pixels = tile(n, strength);
  const file = path.join(OUT, `grain-${name}.webp`);
  const { size } = await sharp(pixels, { raw: { width: n, height: n, channels: 4 } })
    .webp({ lossless: true, effort: 6 })
    .toFile(file);

  const lowest = GROUNDS.map(([ground, text]) => {
    const g = rgb(ground);
    const t = luminance(rgb(text));
    let low = Infinity;
    for (let p = 0; p < pixels.length; p += 4) {
      const a = pixels[p + 3] / 255;
      low = Math.min(low, contrast(luminance(g.map((c, k) => c * (1 - a) + pixels[p + k] * a)), t));
    }
    return low.toFixed(2);
  });
  console.log(`${path.basename(file)}  ${n}px  ${(size / 1024).toFixed(1)} KB  lowest contrast dark/light/blue ${lowest.join(' / ')}`);
}
