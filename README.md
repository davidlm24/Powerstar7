# DesignActiv

Marketing site for DesignActiv, a web studio in **Germany and Luxembourg**
working with clients across Europe and Brazil.

Built with **Astro**, output as static HTML and deployed to Cloudflare
Workers as static assets (see `DEPLOY.md`). No client-side framework; the
runtime JavaScript is a handful of plain files in `public/assets/js`
(`site.js` on every page, and `hero-pixels.js` for the pixel shine on the
blue panels), and — the hard constraint —
**zero third-party requests**. Fonts are self-hosted with hand-written
`unicode-range` subsets, there is no analytics and there are no cookies, so
the site needs no consent banner. That is a legal position in Germany, not an
aesthetic one, and nothing may be added that breaks it.

The home page's weight and request count come from `scripts/measure.mjs`
reading the real build output; `src/data/metrics.json` holds the current
numbers (301 KB gzipped in 28 requests on 2026-11-07, since the live dither
hero), and they are printed on the **Work** page. Do not copy them here:
this line goes stale, the JSON does not.

## Run it

```bash
npm install
```

```bash
npm run dev
```

`npm run dev` is Astro's dev server with hot reload, on
<http://localhost:3000>. Use it for building and iterating.

```bash
npm run build && npm run preview
```

`npm run preview` builds and then runs `wrangler dev`, the Cloudflare
runtime itself, so what it serves is what the host will serve: extensionless
URLs, the trailing-slash redirect, the legacy 301 map and the 404 page
(`DEPLOY.md` has the table of URLs to check). The older
`node .claude/serve.js` (port 4000, the `production-preview` launch config)
still serves `dist/client` with a dev-only echo endpoint at
`POST /api/contact` for exercising the contact form's `fetch` path — point
the form's `data-endpoint` at it to test. It only logs; it never sends mail.
It is not the Cloudflare runtime and proves nothing about routing.

```bash
npm run measure
```

Re-measures the built home page and rewrites `src/data/metrics.json`. The Work
page prints what the site weighs, so that number has to come from the build,
not from a claim. Run it between two builds: `build → measure → build`.

## Layout

```
src/
  pages/            One file per route. English at the root, Portuguese
                    under pt/ with Portuguese slugs (/pt/sobre-nos).
                    Each one is a three-line wrapper around a view.
  views/            The actual pages, each rendered in both languages.
  components/       Header, Footer, Sheet, Pluses, PageTop, ClosingPanel,
                    HeroPixels, HeroHub, Glyph, Faq, Priced, Accent,
                    Notice.
  layouts/Base      <head>, canonical, hreflang, Open Graph, skip link.
  i18n/ui.ts        ALL copy, both languages, side by side. Also ROUTES —
                    the single source of truth for nav, the language
                    switcher, hreflang and the sitemap.
  styles/
    tokens.css      Colour, type scale, spacing. Every contrast pairing is
                    computed, and the ratios are in the comments.
    global.css      Reset, elements, and the few shared primitives.
    themes.css      The dark (default) and light themes.
    grid.css        The four-column page grid, cells and blue panels.
    fonts.css       @font-face and the subsets.
  data/metrics.json Written by scripts/measure.mjs. Do not hand-edit.
  data/work.ts      The Work page's concept case studies: copy in both
                    languages and the rendered images (work-images.json,
                    written by scripts/render-work.mjs).
  data/agency.json  The studio's own figures on the home page. Nothing here
                    is checkable by a visitor, so it has to be kept true by
                    hand — see the note inside the file.

public/             Copied verbatim to dist/.
  assets/js/site.js Nav, contact form, footer year. That is all it does.
  _redirects        Netlify / Cloudflare Pages rules.
  .htaccess         Equivalent Apache rules, plus cache headers.

scripts/measure.mjs Measures dist/ and fails the run if any third-party
                    request has crept onto the home page.
scripts/render-work.mjs
                    Renders the case studies in scripts/work-src/ (each
                    concept business drawn as real HTML pages) into the
                    WebP images under public/assets/work/. Needs Chrome
                    and the brand typefaces installed; see the script.
```

## The design system

`src/styles/tokens.css` is the source of truth, and two rules govern it:

1. **One accent hue.** Blue. The brand blue `#0e6fff` fails WCAG AA as text
   (3.97:1 on the ground), so the accent ships as a **pair**: the bright one
   is display-only, and `#0c62e0` carries anything read at body size (4.89:1
   on paper, 5.47:1 behind white text). There is no orange, violet or amber.
2. **One type system.** Never a second scale scoped to a subset of pages.

The ground is a warm off-white, never pure white; `.invert` flips the
semantic roles for the dark bands and reassigns the muted and accent tones,
which the light values fail on.

Headings run at **7.8× body** at desktop (140px against an 18px body). The
hero floor is set by the longest line in the *widest* language — Portuguese —
so three lines stay three lines from 320px upward.

Motion is rationed and all of it respects `prefers-reduced-motion`: each
section's parts rise in once as they scroll into view (`site.js`, armed by
Base.astro only where motion is allowed, withdrawn if the script never
arrives), the hero print and page figures develop in dots, the buttons carry
a pointer-following dot sheen, the home hero follows the pointer, and the
header turns to frosted glass once the page scrolls.

## Content status

The site is honest about what does not exist yet, rather than shipping
placeholders styled to look finished. Before launch, see the checklist in
[DEPLOY.md](DEPLOY.md) — the legal notice in particular is a **launch
blocker** under § 5 DDG.

## `REBUILD-BRIEF.md`

`REBUILD-BRIEF.md` is why this site looks the way it does: the measured DNA of
ten reference sites, what the previous version got wrong, and what had to
survive the rebuild. Read it before making design decisions.

The original Claude Design handoff bundle used to sit in `design/`. It was
removed from the tree once the rebuild had absorbed it, and is still reachable
in history at `21fdecb` if the provenance is ever wanted. The rules that kept
it off the served site went with it.
