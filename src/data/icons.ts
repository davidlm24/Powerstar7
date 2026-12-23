/* The icon set (David, 2026-12-21: dither and glyphs instead of pixel art).
   The names here are the drawings in src/scripts/icons.js; Icon.astro takes one
   of them, so a misspelt icon fails the type check.

   The items of the header's menus have line versions instead (line-icons.ts,
   under the same names). redesign, booking, price, question, steps and place
   were only used there: they are kept as the originals of those lines, and no
   page shows them now. */
export const ICONS = [
  'web',
  'redesign',
  'brand',
  'seo',
  'email',
  'booking',
  'systems',
  'hosting',
  'use',
  'consent',
  'own',
  'more',
  'price',
  'list',
  'question',
  'steps',
  'place',
  'person',
  'chat',
] as const;

export type IconName = (typeof ICONS)[number];
