import type { IconName } from './icons';

/* The header's small icons: the site's own drawings (src/scripts/icons.js)
   redrawn as lines (David, 2026-12-22: the dithered illustrations are for the
   pages). The same subjects under the same names, on a grid of 24, all in one
   stroke (.li in src/styles/menu.css). `li-2` is the one detail in purple.

   LineIcon.astro shows one; Header.astro writes each of them into the page
   once. */
export const LINE_ICONS = {
  // A browser window with a picture and some text in it.
  web: `<rect x="2.5" y="3.5" width="19" height="17" rx="4.5"/><path d="M2.5 8.6h19M14.6 12.6h3.6M14.6 16.4h2"/><rect class="li-2" x="6" y="11.8" width="5.4" height="5.4" rx="1.5"/>`,
  // The same window, going round once more.
  redesign: `<path d="M20 7.6V7a4 4 0 0 0-4-4H6.5a4 4 0 0 0-4 4v7a4 4 0 0 0 4 4h1.6M2.5 7.8H20"/><path class="li-2" d="M20.4 16.9a4.7 4.7 0 1 1-1.5-3.4M19.3 10.7v3h-3"/>`,
  // A round mark and its colour swatch.
  brand: `<path d="M17.4 11.2A7.5 7.5 0 1 0 11.2 17.4"/><path d="M6.9 13.1c-.6-3.7 1.7-6.2 6.2-6.2 0 4.5-2.5 6.8-6.2 6.2Z"/><rect class="li-2" x="13.2" y="13.2" width="8.3" height="8.3" rx="2.6"/>`,
  // A calendar with one day chosen.
  booking: `<rect x="3" y="4.5" width="18" height="16.5" rx="4.2"/><path d="M3 9.8h18M8 2.5v4M16 2.5v4"/><rect class="li-2" x="9.9" y="13.2" width="4.2" height="4.2" rx="1.2"/>`,
  // An app window: a side column and rows.
  systems: `<rect x="2.5" y="3.5" width="19" height="17" rx="4.5"/><path d="M8.6 3.5v17"/><path class="li-2" d="M12.2 8.4H18M12.2 12H18M12.2 15.6h3.4"/>`,
  // A magnifying glass with the light on it.
  seo: `<circle cx="10.4" cy="10.4" r="7.4"/><path d="m15.8 15.8 5.2 5.2"/><path class="li-2" d="M6.9 10.4a3.5 3.5 0 0 1 3.5-3.5"/>`,
  // An envelope.
  email: `<rect x="2.5" y="4.5" width="19" height="15" rx="4.2"/><path class="li-2" d="m6.4 9.2 5.6 4.3 5.6-4.3"/>`,
  // A shield with a tick.
  hosting: `<path d="m12.5 3 6.4 2.2a1.6 1.6 0 0 1 1.1 1.5V12c0 4.6-3.2 7.6-8 9.2-4.8-1.6-8-4.6-8-9.2V6.7a1.6 1.6 0 0 1 1.1-1.5L11.5 3a1.5 1.5 0 0 1 1 0Z"/><path class="li-2" d="m8.6 12.1 2.4 2.4 4.4-4.8"/>`,
  // A price tag.
  price: `<path d="M3.5 5.2v6.1a2.6 2.6 0 0 0 .76 1.84l6.7 6.7a2.4 2.4 0 0 0 3.4 0l5.48-5.48a2.4 2.4 0 0 0 0-3.4l-6.7-6.7a2.6 2.6 0 0 0-1.84-.76H5.2a1.7 1.7 0 0 0-1.7 1.7Z"/><circle class="li-2" cx="8.4" cy="8.4" r="1.5"/>`,
  // A price list: three lines, three prices.
  list: `<path d="M3 5.4h10M3 12h7.2M3 18.6h8.6"/><path class="li-2" d="M17 5.4h4M17 12h4M17 18.6h4"/>`,
  // A question.
  question: `<path d="M7 3.5h10A4.5 4.5 0 0 1 21.5 8v5a4.5 4.5 0 0 1-4.5 4.5h-5.4L6.8 21v-3.5A4.4 4.4 0 0 1 2.5 13V8A4.5 4.5 0 0 1 7 3.5Z"/><path class="li-2" d="M9.8 8.6a2.25 2.25 0 1 1 3.3 2c-.75.4-1.1.8-1.1 1.4M12 14.4v.01"/>`,
  // A key.
  own: `<circle cx="8.2" cy="8.2" r="5.2"/><path d="m11.9 11.9 8.9 8.9M16 16l2.5-2.5M19.4 19.4l2-2"/><circle class="li-2" cx="7.5" cy="7.5" r="1.5"/>`,
  // Three stops on one path.
  steps: `<path d="M6.2 19.2h8.6a3.8 3.8 0 0 0 0-7.6H9.4a3.4 3.4 0 0 1 0-6.8h4.8"/><circle cx="4.4" cy="19.2" r="1.8"/><circle class="li-2" cx="17.2" cy="4.8" r="2.9"/>`,
  // A pin on a map.
  place: `<path d="M12 21.4c4.4-4.2 6.8-7.7 6.8-11.2a6.8 6.8 0 0 0-13.6 0c0 3.5 2.4 7 6.8 11.2Z"/><circle class="li-2" cx="12" cy="10.1" r="2.5"/>`,
  // And the rest.
  more: `<rect x="3" y="3" width="7.6" height="7.6" rx="2.2"/><rect class="li-2" x="13.4" y="3" width="7.6" height="7.6" rx="2.2"/><rect x="3" y="13.4" width="7.6" height="7.6" rx="2.2"/><path d="M13.8 17.2H21M18 14.1l3.1 3.1-3.1 3.1"/>`,
  // Somebody friendly.
  person: `<circle cx="12" cy="8" r="5"/><path d="M10.1 8.9a2.5 2.5 0 0 0 3.8 0"/><path class="li-2" d="M3.6 21c.9-3.2 4.1-4.8 8.4-4.8s7.5 1.6 8.4 4.8"/>`,
  // Two people talking.
  chat: `<path d="M6 9.2h7.4a3.5 3.5 0 0 1 3.5 3.5v1.8a3.5 3.5 0 0 1-3.5 3.5H9.2l-3.9 3v-3.1a3.5 3.5 0 0 1-2.8-3.4v-1.8A3.5 3.5 0 0 1 6 9.2Z"/><path class="li-2" d="M7.9 5.8A3.5 3.5 0 0 1 11.2 3H18a3.5 3.5 0 0 1 3.5 3.5v2.8a3.5 3.5 0 0 1-1.6 2.9"/>`,
} satisfies Partial<Record<IconName, string>>;

/** The icons an item of the menus can have. */
export type LineIconName = keyof typeof LINE_ICONS;
