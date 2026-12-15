import type { APIRoute } from 'astro';
import { ROUTES, LANGS, type Lang, type PageKey } from '../i18n/ui';
import { WORK_SLUGS, casePath } from '../data/work';

/* Generated from ROUTES, so a page cannot be added to the site and left out
   of the sitemap — which is how the Portuguese pages quietly disappeared
   from the previous one. Each entry declares its alternate language, so a
   search engine is told the two URLs are the same page rather than
   duplicate content. */

const SITE = 'https://www.designactiv.com';

const PRIORITY: Record<PageKey, string> = {
  home: '1.0',
  work: '0.8',
  services: '0.8',
  pricing: '0.8',
  about: '0.7',
  contact: '0.7',
  legal: '0.3',
  privacy: '0.3',
};

/* Every page with its URL in each language: the pages in ROUTES, then the
   case studies under Work (src/data/work.ts). */
const PAGES: { paths: Record<Lang, string>; priority: string }[] = [
  ...(Object.keys(ROUTES) as PageKey[]).map((key) => ({ paths: ROUTES[key], priority: PRIORITY[key] })),
  ...WORK_SLUGS.map((slug) => ({
    paths: { en: casePath(slug, 'en'), pt: casePath(slug, 'pt') },
    priority: '0.6',
  })),
];

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);

  const urls = PAGES.flatMap(({ paths, priority }) =>
    LANGS.map((lang) => {
      const alternates = LANGS.map(
        (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${paths[l]}" />`
      ).join('\n');

      return [
        '  <url>',
        `    <loc>${SITE}${paths[lang]}</loc>`,
        alternates,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${paths.en}" />`,
        `    <lastmod>${today}</lastmod>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
