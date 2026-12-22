import { CONTACT, route, useTranslations, type Lang, type PageKey } from '../i18n/ui';
import type { IconName } from './icons';
import { PRICING } from './pricing';
import { TOPIC_LABEL, contactHref, type Topic } from './topics';
import { CASES, casePath, shot, type WorkSlug } from './work';

/* The big menus of the header (David, 2026-12-21: "big submenus with their
   items inside, each with icon and subtitle"). One list per entry of the bar;
   Header.astro draws it twice, as the panel under the bar and as the rows of
   the phone's sheet.

   An item is named as the page it opens names it: the names come from the
   pages' own headings, so a menu cannot call something by another name. Its
   line is short enough for one row of the panel. Prices are §amount§ markers
   (src/data/pricing.ts), drawn by <Priced>, and follow the Currency switch. */

export interface MenuItem {
  icon: IconName;
  h: string;
  b: string;
  href: string;
  /** Takes the whole row of the panel. */
  wide?: boolean;
}

export interface MenuCase {
  h: string;
  b: string;
  /** What kind of business it is, for the phone. */
  type: string;
  href: string;
  img: string;
}

/** The way to the whole page, at the end of its menu. */
export interface MenuMore extends MenuItem {
  /** A shorter line, for the phone. */
  short: string;
  /** An address shown as itself, above the line. */
  mail?: string;
}

export interface Menu {
  /** list: rows in two columns; few: four cards; work: the projects. */
  kind: 'list' | 'few' | 'work';
  /** The panel's width, in px. */
  width: number;
  head?: { h: string; b: string };
  items: MenuItem[];
  cases: MenuCase[];
  more: MenuMore;
}

/** A page heading as a menu name: no accent marks, no closing full stop. */
const plain = (text: string) => text.replace(/\*/g, '').replace(/\.$/, '');

export function menus(lang: Lang): Partial<Record<PageKey, Menu>> {
  const t = useTranslations(lang);
  const at = (page: PageKey, id: string) => `${route(page, lang)}#${id}`;
  const price = (amount: number) => ({ price: `§${amount}§` });

  const project = (slug: WorkSlug, b: string): MenuCase => ({
    h: CASES[slug].name,
    b,
    type: CASES[slug].copy[lang].type,
    href: casePath(slug, lang),
    img: shot(slug, 'cover').small,
  });

  const topic = (key: Topic, icon: IconName, b: string, wide?: boolean): MenuItem => ({
    icon,
    h: t(TOPIC_LABEL[key]),
    b,
    href: contactHref(lang, key),
    wide,
  });

  return {
    work: {
      kind: 'work',
      width: 1000,
      items: [],
      cases: [
        project('osteria-lume', t('menu.work.lume')),
        project('studio-mare', t('menu.work.mare')),
        project('clara-dental', t('menu.work.clara')),
      ],
      more: {
        icon: 'more',
        h: t('case.back'),
        b: t('menu.work.more'),
        short: t('menu.work.more.short'),
        href: route('work', lang),
      },
    },

    services: {
      kind: 'list',
      width: 1040,
      cases: [],
      items: [
        { icon: 'web', h: t('svc.web.name'), b: t('menu.services.web'), href: at('services', 'web') },
        { icon: 'redesign', h: t('menu.services.redesign.h'), b: t('menu.services.redesign'), href: at('services', 'redesign') },
        { icon: 'brand', h: t('svc.brand.name'), b: t('menu.services.brand'), href: at('services', 'brand') },
        { icon: 'booking', h: t('svc.systems.booking.h'), b: t('menu.services.booking'), href: at('services', 'booking') },
        { icon: 'systems', h: t('svc.systems.name'), b: t('menu.services.systems'), href: at('services', 'systems') },
        { icon: 'seo', h: t('svc.seo.name'), b: t('menu.services.seo'), href: at('services', 'seo') },
        { icon: 'email', h: t('svc.email.name'), b: t('menu.services.email'), href: at('services', 'email') },
        { icon: 'hosting', h: t('svc.hosting.name'), b: t('menu.services.care'), href: at('services', 'hosting') },
      ],
      more: {
        icon: 'more',
        h: t('home.services.link'),
        b: t('menu.services.more'),
        short: t('menu.services.more.short'),
        href: route('services', lang),
      },
    },

    pricing: {
      kind: 'few',
      width: 880,
      cases: [],
      items: [
        { icon: 'price', h: t('svc.web.name'), b: t('menu.pricing.web', price(PRICING.design)), href: at('pricing', 'price-web') },
        { icon: 'hosting', h: t('svc.hosting.name'), b: t('menu.pricing.care', price(PRICING.care)), href: at('pricing', 'price-care') },
        { icon: 'list', h: plain(t('services.addons.h')), b: t('menu.pricing.rows'), href: at('pricing', 'by-service') },
        { icon: 'question', h: t('menu.pricing.faq.h'), b: t('menu.pricing.faq'), href: at('pricing', 'questions') },
      ],
      more: {
        icon: 'chat',
        h: t('pricing.row.quote'),
        b: t('menu.pricing.more'),
        short: t('menu.pricing.more.short'),
        href: route('contact', lang),
      },
    },

    about: {
      kind: 'few',
      width: 880,
      cases: [],
      items: [
        { icon: 'own', h: plain(t('about.how.h')), b: t('menu.about.how'), href: at('about', 'how-we-work') },
        { icon: 'steps', h: plain(t('about.week.h')), b: t('menu.about.week'), href: at('about', 'week-by-week') },
        { icon: 'place', h: plain(t('about.where.h')), b: t('menu.about.where'), href: at('about', 'where-we-work') },
        { icon: 'question', h: t('menu.about.faq.h'), b: t('menu.about.faq'), href: at('pricing', 'questions') },
      ],
      more: {
        icon: 'person',
        h: t('menu.about.more.h'),
        b: t('menu.about.more'),
        short: t('menu.about.more.short'),
        href: route('about', lang),
      },
    },

    contact: {
      kind: 'list',
      width: 1040,
      cases: [],
      head: { h: t('contact.form.topic'), b: t('menu.contact.note') },
      items: [
        topic('web', 'web', t('menu.pricing.web', price(PRICING.design))),
        topic('redesign', 'redesign', t('menu.contact.redesign')),
        topic('booking', 'booking', t('menu.contact.booking')),
        topic('systems', 'systems', t('menu.contact.systems')),
        topic('brand', 'brand', t('menu.contact.brand')),
        topic('care', 'hosting', t('menu.pricing.care', price(PRICING.care))),
        topic('other', 'question', t('menu.contact.other'), true),
      ],
      more: {
        icon: 'email',
        h: t('menu.contact.mail.h'),
        b: t('menu.contact.mail'),
        short: t('menu.contact.mail'),
        mail: CONTACT.email,
        href: `mailto:${CONTACT.email}`,
      },
    },
  };
}
