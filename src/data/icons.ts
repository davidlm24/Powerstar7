/* The icon set (David, 2026-12-21: dither and glyphs instead of pixel art).
   The names here are the drawings in src/scripts/icons.js; Icon.astro and the
   menus take one of them, so a misspelt icon fails the type check. */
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
