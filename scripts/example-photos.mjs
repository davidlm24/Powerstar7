/* The example sites' photographs (src/data/examples.ts, ExampleSite.astro).
   They are generated pictures of made-up businesses, and the Examples page
   says so. The masters live in scripts/examples-src/{key}.jpg (1264x848);
   this writes the two sizes the site serves:

     node scripts/example-photos.mjs

   320w is a hero card on an ordinary screen, 640w the same on a sharp one
   or a phone, 1280w the Examples page on a wide screen. Commit the output: the build only reads files. */
import sharp from 'sharp';
import { mkdirSync, statSync } from 'node:fs';

const KEYS = ['salon', 'restaurant', 'dental', 'law'];
const SIZES = [[320, 64], [640, 62], [1280, 58]];
mkdirSync('public/assets/examples', { recursive: true });
for (const key of KEYS) {
  for (const [w, q] of SIZES) {
    const out = `public/assets/examples/${key}-${w}.webp`;
    await sharp(`scripts/examples-src/${key}.jpg`).resize({ width: w, withoutEnlargement: true }).webp({ quality: q, effort: 6 }).toFile(out);
    console.log(out, (statSync(out).size / 1024).toFixed(1) + ' KB');
  }
}
