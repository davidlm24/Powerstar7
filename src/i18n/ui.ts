/* =========================================================================
   DesignActiv — content, in both languages.
   =========================================================================

   English and Portuguese sit side by side on purpose: a string that exists
   in one and not the other is visible here immediately, which is the whole
   reason the old site's /pt/ pages quietly disappeared into a 301.

   Portuguese is pt-BR — the client base is Brazilian. Slugs are Portuguese
   too, so the legacy Sitejet URL /pt/sobre-nos resolves to a real page again.

   Nothing in here may state a fact that is not true yet. Where content does
   not exist (no case studies, no verified phone number, no address), the
   copy says so plainly rather than shipping a placeholder that reads as real.
   See REBUILD-BRIEF.md §6.
   ========================================================================= */

export const LANGS = ['en', 'pt'] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = 'en';

/** Canonical path per page, per language. The single source of truth for
 *  navigation, the language switcher, hreflang and the sitemap. */
export const ROUTES = {
  home: { en: '/', pt: '/pt' },
  work: { en: '/work', pt: '/pt/trabalhos' },
  services: { en: '/services', pt: '/pt/servicos' },
  pricing: { en: '/pricing', pt: '/pt/precos' },
  about: { en: '/about', pt: '/pt/sobre-nos' },
  contact: { en: '/contact', pt: '/pt/contato' },
  legal: { en: '/legal-notice', pt: '/pt/aviso-legal' },
  privacy: { en: '/privacy', pt: '/pt/privacidade' },
} as const;

export type PageKey = keyof typeof ROUTES;

/** Facts that are true in every language. Measured, not claimed —
 *  `npm run measure` rewrites metrics from the real build output. */
export { default as metrics } from '../data/metrics.json';
import { accentCount } from './accent';

export const CONTACT = {
  email: 'hello@designactiv.com',
  /* Optional channels. Leave empty until the number is real: Contact.astro
     renders nothing for an empty value, so no placeholder ever reaches the
     page. WhatsApp: digits only with country code (e.g. '352621000000').
     Phone: international format for the tel: link (e.g. '+352 621 000 000'). */
  whatsapp: '' as string,
  phone: '' as string,
  /* Deliberately absent until they are real: phone and street address.
     The old site shipped "+49 (0) 000 000 0000" and "Street and number,
     10000 Berlin" on all ten pages. A fake number is worse than no number. */
} as const;

export const ui = {
  en: {
    'site.description': 'A web agency for small businesses: websites, branding, SEO, email and website care. Public prices and a written proposal before work starts.',

    'nav.home': 'Home',
    'nav.work': 'Work',
    'nav.services': 'Services',
    'nav.pricing': 'Pricing',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.open': 'Open menu',
    'nav.close': 'Close menu',
    'nav.skip': 'Skip to content',
    'nav.homeLabel': 'DesignActiv — home',
    'nav.langSwitch': 'Ver em português',
    'nav.theme.light': 'Light theme',

    /* --- Home (the 2026-11 redesign) ---------------------------------------
       Short copy, approved on the trial page (David, 2026-11-25/26) and
       reviewed on 2026-11-26 (COPY-REVIEW-2026-11-26.md).
       Headline picked by David: "Your business, online." The *accent* word is
       coloured, not italic, in this design. */
    'home.h1': 'Everything your business needs to grow *online*.',
    'home.lead': 'From the first impression to the everyday tasks behind your business, we design and build the digital tools that make it work.',
    'home.svc.web': 'Designed from what your business does and who needs to find you.',
    'home.svc.brand': 'A logo, colours and type that stay consistent.',
    'home.svc.seo': 'Groundwork that helps customers find the right pages.',
    'home.svc.email': 'Email on your own domain, and small automations.',
    'home.svc.hosting': 'Hosting, updates, backups and a person who answers.',
    'home.svc.systems': 'Booking, client portals and tools built around how you work.',
    'home.fit.lead': 'A simple site you update yourself, or a tailored build. It depends on what your site must do.',
    'home.fit.one': 'Clear pages that load quickly, on phones too.',
    'home.fit.two': 'Titles, descriptions and structure set page by page, so customers land on the right one.',
    'home.fit.three': 'Your proposal names the accounts that are yours, before any work starts.',
    'home.step.one': 'A written proposal with the price and the date. A straightforward site takes 2 to 4 weeks once we have your text and photos.',
    'home.step.two': 'The design is a working page you review on your own phone.',
    'home.step.three': 'Checked on a phone and a computer before launch.',
    'home.step.four': 'Your access, a handover guide, and Website care if you want it.',
    'closing.short': 'Tell us about it in a few lines. We usually reply within a working day.',
    'footer.motion': 'Animation',
    'footer.motion.on': 'on',
    'footer.motion.off': 'off',
    'footer.theme': 'Theme',
    'footer.theme.dark': 'dark',
    'footer.theme.light': 'light',
    'footer.currency': 'Currency',
    'footer.currency.label': 'Prices in reais',

    /* --- Home ---------------------------------------------------------- */
    'home.title': 'DesignActiv — web agency for small businesses',
    'home.cta': 'Start a project',
    'home.cta.secondary': 'Explore our services',
    /* The hero's picture (HeroHub.astro): the studio card in the middle and
       seven service cards around it, each showing a small piece of its work.
       The card names are the links' text; the rest is a picture. */
    'hub.label': 'Our services',
    'hub.studio.chip': 'one studio',
    'hub.step.brief': 'Brief',
    'hub.step.design': 'Design',
    'hub.step.build': 'Build',
    'hub.step.launch': 'Launch',
    'hub.step.care': 'Care',
    'hub.studio.foot': 'Every piece made, and looked after, by the same people.',
    'hub.web': 'Web design',
    'hub.web.phone': 'Phone',
    'hub.web.computer': 'Computer',
    'hub.web.checked': 'Checked',
    'hub.brand': 'Branding',
    'hub.booking': 'Online booking',
    'hub.booking.day': 'Saturday, 12:00',
    'hub.booking.done': 'Booked',
    'hub.seo': 'SEO',
    'hub.seo.query': 'a service you offer',
    'hub.seo.result': 'Your services, explained',
    'hub.seo.url': 'your-business.example',
    'hub.systems': 'Custom systems',
    'hub.systems.row': 'Request',
    'hub.systems.new': 'New',
    'hub.systems.booked': 'Booked',
    'hub.systems.done': 'Done',
    'hub.email': 'Email & automation',
    'hub.email.one': 'Form arrives',
    'hub.email.two': 'Reply sent',
    'hub.email.three': 'Added to the calendar',
    'hub.care': 'Website care',
    'hub.care.backup': 'Backup',
    'hub.care.updates': 'Updates',
    'hub.care.installed': 'Installed',
    /* Under the facts row (Home): three ways in, by where the visitor is
       starting from. {price} comes from src/data/pricing.ts. */
    'home.doors.h2': 'Where are you *starting from*?',
    'home.doors.first.h': 'I need my first website',
    'home.doors.first.b': 'What a small-business site includes, what you’ll need to supply, and where the price starts.',
    'home.doors.first.meta': 'Web design · from {price}',
    'home.doors.redo.h': 'My website needs a rethink',
    'home.doors.redo.b': 'We review the site you have, keep what works, and redirect your old links so nothing goes missing.',
    'home.doors.redo.meta': 'SEO · review and redirects',
    'home.doors.care.h': 'I need someone to look after it',
    'home.doors.care.b': 'Who handles hosting, updates and backups after launch, and what it costs a month.',
    'home.doors.care.meta': 'Website care · {price} a month',
    /* The facts row under the hero (2026-11-27, replacing the services strip):
       a value and one line each. {price} comes from src/data/pricing.ts. */
    'home.fact.price.v': 'Websites from {price}',
    'home.fact.price.b': 'See what the starting price covers.',
    'home.fact.proposal.v': 'Price in writing first',
    'home.fact.proposal.b': 'You agree the proposal before any work starts.',
    'home.fact.time.v': '2 to 4 weeks',
    'home.fact.time.b': 'For a straightforward site, once we have your text and photos.',
    'home.fact.care.v': '{price} a month, optional',
    'home.fact.care.b': 'Month to month. End it with 30 days’ notice.',
    'closing.lead': 'Tell us about it in a few lines. We usually reply within a working day.',

    'home.proof.weight': 'total page weight',
    'home.proof.cookies': 'cookies',
    'home.proof.note': 'This page, measured {date}',
    'home.proof.requests': 'network requests',
    'home.proof.thirdParty': 'third-party requests',


    'home.services.h2': 'What we take *off your hands*.',
    'home.services.link': 'All services',

    'home.position.h2': 'Made for the way *your* customers buy.',

    'home.position.one.h': 'Easy for visitors to use',
    'home.position.two.h': 'Found for what you do',
    'home.position.three.h': 'You know what you own',


    /* --- Services ------------------------------------------------------- */
    /* Services is for the services (2026-10-20); what it costs is the
       Pricing page. Headline, lead and the expanded copy approved by David. */
    'services.title': 'Services for small businesses — DesignActiv',
    'services.h1': 'Your website, brand and email, *handled*.',
    'services.lead': 'Six services for small businesses. For each one: what you get, how it works and what it costs.',

    'pricing.title': 'Pricing: website design and care — DesignActiv',
    'pricing.h1': 'Clear prices. *No surprises* later.',
    'pricing.lead': 'A starting price for the site, an optional monthly one to look after it, and extras priced by service.',
    'pricing.faq.h2': 'Before you *decide*.',
    'services.deliverables': 'What you get',
    'services.what.h': 'What it is',
    'services.how.h': 'How we work',
    'services.need.h': 'What we need from you',
    'services.price.link': 'Price details',
    'svc.web.price': 'From {price}',
    'svc.brand.price': 'From {price}',
    'svc.seo.price': 'Basic setup included',
    'svc.email.price': 'From {price}',
    'svc.hosting.price': '{price} a month',

    'svc.web.name': 'Web design & development',
    'svc.web.what1': 'Your website, designed and built by one team, around what your business does and who needs to find you.',
    'svc.web.how': 'We agree the work, price and date in a written proposal. Then we design straight into a working page, so you review the real site on your own phone. We launch it on your domain with the first year of hosting.',
    'svc.web.need': 'A short description of your business, then your text, photos and logo, and access to your domain if you have one.',
    'svc.web.g1': 'A design for phone and desktop',
    'svc.web.g2': 'A contact form that reaches you',
    'svc.web.g3': 'A simple editor, if you want one',
    'svc.web.g4': 'Keyboard and screen-reader checks',
    'svc.web.g5': 'Launch and a handover guide',

    'svc.brand.name': 'Branding',
    'svc.brand.what1': 'A logo, colours and typefaces that look like one business, with simple rules so they stay that way.',
    'svc.brand.how': 'We start from who your business is for, show you a direction and refine it with you. Then we pack it up so you can use it without us.',
    'svc.brand.need': 'Your current logo, if you have one, and a few brands you like.',
    'svc.brand.g1': 'Your logo, with rules for using it',
    'svc.brand.g2': 'Colours and typefaces that are easy to read',
    'svc.brand.g3': 'Files for web and print',
    'svc.brand.g4': 'A guide your printer can follow',

    'svc.seo.name': 'SEO',
    'svc.seo.what1': 'Clear page titles, a sensible structure, a fast site and redirects, so customers land on the right page.',
    'svc.seo.how': 'If you have a site, we review it first and keep what works. We set titles and descriptions page by page, then check speed after launch. We don’t promise a position in search results.',
    'svc.seo.need': 'The services you want to be found for, and the area you work in.',
    'svc.seo.g1': 'A review of your current site',
    'svc.seo.g2': 'Page titles and descriptions',
    'svc.seo.g3': 'Headings and links that make sense',
    'svc.seo.g4': 'Redirects from your old site',
    'svc.seo.g5': 'Speed checks after launch',

    'svc.email.name': 'Email & automation',
    'svc.email.what1': 'Business email on your own domain, plus small automations: a booking confirmation, a form reply, an enquiry that lands where you’ll see it.',
    'svc.email.how': 'We set up the mailboxes, test them on a phone and a computer, and connect your site’s forms to the inbox you use. Bigger workflows get a proposal of their own.',
    'svc.email.need': 'Who needs a mailbox, where enquiries should go, and access to your domain.',
    'svc.email.g1': 'Email on your own domain, tested',
    'svc.email.g2': 'Automatic replies and confirmations',
    'svc.email.g3': 'Enquiries sent to the inbox you use',
    'svc.email.g4': 'Short instructions for your team',

    'svc.hosting.name': 'Website care',
    'svc.hosting.what1': 'After launch we host the site and keep it updated, backed up and watched. When something needs to change, you email us.',
    'svc.hosting.how': 'The first year of hosting is in your project. After that, Website care is an optional monthly plan: hosting, updates, backups, monitoring, email support and one small change a month. End it with 30 days’ notice.',
    'svc.hosting.need': 'Nothing to start. When you want a change, email us what and where.',
    'svc.hosting.g1': 'Hosting, from the second year',
    'svc.hosting.g2': 'Uptime monitoring',
    'svc.hosting.g3': 'Security updates and backups',
    'svc.hosting.g4': 'One small change a month',
    'svc.hosting.g5': 'Email support',

    /* Custom systems (2026-12-14, David: published, quoted per project). The
       list under it is what it can be, not a fixed package. */
    'svc.systems.name': 'Custom systems',
    'svc.systems.what1': 'Software built around how your business runs: online booking, a portal for your clients, a tool for your team, or a small SaaS product, connected to what you already use.',
    'svc.systems.how': 'We agree what it must do, the price and the dates in a written proposal before any work starts. You try a working version as we build it, and at launch you get a handover guide that says what is yours.',
    'svc.systems.need': 'Who will use it, what it must do, and the tools you already use, such as your calendar, email or spreadsheets.',
    'svc.systems.getH': 'What it can be',
    'svc.systems.g1': 'Online booking and scheduling',
    'svc.systems.g2': 'A portal for your clients',
    'svc.systems.g3': 'A management tool for your team',
    'svc.systems.g4': 'A SaaS product',
    'svc.systems.g5': 'Integrations and automations',
    'svc.systems.price': 'Quoted per project',

    /* --- Work ----------------------------------------------------------- */
    'work.title': 'Work — DesignActiv',
    'work.h1': 'Work we’d be *proud to launch*.',
    'work.callout': 'you’re looking at it',
    'work.lead': 'Concept projects for the kinds of business we work with, designed and built as if they were real. The businesses are made up; the work is ours.',
    'work.card.cta': 'See the project',

    'work.this.h': 'This website',
    'work.this.b': 'Our own site: quick to open, easy to read, and clear about what we offer and what it costs.',
    'work.this.list.1': 'Opens quickly, because it is light',
    'work.this.list.2': 'Easy to read, and works with a keyboard or screen reader',
    'work.this.list.3': 'No cookies or trackers',
    'work.this.list.4': 'Services and prices easy to find',
    'work.this.details': 'Technical details',
    'work.this.measured': 'Measured {date}',

    /* A concept case study (src/views/CaseStudy.astro). */
    'case.title': '{name}, a concept project — DesignActiv',
    'case.concept': 'Concept project',
    'case.back': 'All work',
    'case.type': 'Business',
    'case.services': 'Services',
    'case.brief': 'The brief',
    'case.designed': 'What we designed',
    'case.how': 'How it works',
    'case.note': 'A concept: the business is made up; the design and the build are ours. The photographs are licensed stock.',
    'case.brand': 'The brand',
    'case.home': 'The home page',
    'case.next': 'Next project',
    'case.cta': 'Start a project like this',

    /* --- About ---------------------------------------------------------- */
    'about.title': 'About — DesignActiv',
    'about.h1': 'Small enough to *know* your project.',
    'about.lead': 'A small web agency. The person you talk to first stays with you from the proposal to the handover.',
    'about.week.h': 'A typical project, *week by week*.',
    'about.week.lead': 'A straightforward site takes two to four weeks once we have your text and photos.',
    'about.week.1.k': 'Week 1',
    'about.week.1.h': 'Proposal',
    'about.week.1.b': 'You tell us about your business. We send the pages, the price and a launch date in writing.',
    'about.week.2.k': 'Week 2',
    'about.week.2.h': 'Design',
    'about.week.2.b': 'You review the design as a working page on your own phone, and tell us what to change.',
    'about.week.3.k': 'Week 3',
    'about.week.3.h': 'Build',
    'about.week.3.b': 'Every page with your text and photos in place, checked on a phone and a computer.',
    'about.week.4.k': 'Week 4',
    'about.week.4.h': 'Launch and handover',
    'about.week.4.b': 'The site goes live on your domain. You get your access and a handover guide.',
    'about.where.h': 'Remote, in two languages',
    'about.where.b': 'We work remotely, in English and Portuguese.',
    'about.how.h': 'How we work',
    'about.how.1.h': 'You own it',
    'about.how.1.b': 'Your proposal says which domain, code and hosting accounts are yours.',
    'about.how.2.h': 'A clear proposal',
    'about.how.2.b': 'We agree the work, price and date before starting. Anything extra is quoted first.',
    'about.how.3.h': 'Designed to be accessible',
    'about.how.3.b': 'Designed for readability, keyboard use and screen readers. We check the agreed pages before launch.',

    /* --- Contact -------------------------------------------------------- */
    'contact.title': 'Contact — DesignActiv',
    'contact.h1': 'Tell us about your *project*.',
    'contact.callout': 'short is fine',
    'contact.lead': 'A few lines are enough to start. You will hear back, usually within a working day.',
    'contact.form.name': 'Your name',
    'contact.form.email': 'Email',
    'contact.form.company': 'Company or business name',
    'contact.form.companyHint': 'Optional',
    'contact.form.topic': 'What is it about?',
    'contact.form.topic.website': 'A new website or a redesign',
    'contact.form.topic.systems': 'A custom system, booking or SaaS',
    'contact.form.topic.care': 'Website care',
    'contact.form.topic.extras': 'Branding, email or automation',
    'contact.form.topic.other': 'Something else',
    'contact.form.message': 'What should it help your customers, or your team, do?',
    'contact.form.messageHint':
      'For example: ‘We want customers to see our services and request a quote from their phone.’',
    'contact.form.submit': 'Send message',
    'contact.form.privacy': 'We use what you send to reply to you, not for marketing.',
    'contact.form.privacyLink': 'How we handle your data',
    'contact.form.sending': 'Sending…',
    'contact.form.trap': 'Leave this field empty',
    'contact.form.noscript': 'This form needs JavaScript. Write to us at',

    'contact.err.name': 'Please tell us your name.',
    'contact.err.email': 'We need an email address to reply to.',
    'contact.err.emailFormat': 'That email address looks incomplete — please check it.',
    'contact.err.message': 'Please tell us a little about the project.',
    'contact.err.one': 'One field needs attention before we can send this.',
    'contact.err.many': '{n} fields need attention before we can send this.',
    'contact.ok': 'Thanks — your message has been sent. We’ll reply by email, usually within a working day.',
    'contact.fail': 'Sorry, sending failed. Please email us directly at {email}.',
    'contact.mailtoOpening': 'Opening your email app. If nothing happens, write to {email}.',
    'contact.mailSubject': 'Website enquiry',
    'contact.unconfigured': 'This form is not connected yet — please email us at {email}.',

    'contact.next.h': 'What happens next',
    'contact.next.1': 'We reply by email, usually within a working day.',
    'contact.next.2': 'If it’s a fit, you get a written proposal with the price and a date.',
    'contact.next.3': 'Work starts only when you agree to the proposal.',
    'contact.direct.h': 'Or write to us directly',
    'contact.direct.whatsapp': 'Message us on WhatsApp',
    'contact.direct.phone': 'Call us',
    'contact.direct.b': 'Write in English or Portuguese; we also read German.',

    /* --- Footer --------------------------------------------------------- */
    'footer.blurb': 'A web agency for small businesses, in English and Portuguese.',
    'footer.nav': 'Pages',
    'footer.legalNav': 'Legal',
    'footer.legal': 'Legal notice',
    'footer.privacy': 'Privacy',
    'footer.rights': 'All rights reserved.',
    'footer.built': 'This site sets no cookies and loads nothing from other companies.',

    /* --- Legal ---------------------------------------------------------- */
    'legal.title': 'Legal notice — DesignActiv',
    'legal.h1': 'Legal notice',
    'legal.lead':
      'DesignActiv is a small web agency. This page carries the details German law requires a business website to publish.',
    'legal.basis': 'Information pursuant to § 5 DDG',
    'legal.todo.h': 'This page is not complete.',
    'legal.todo.b': 'The name and postal address of the person behind DesignActiv, and a VAT ID if one is issued, are not published here yet. They will be added as soon as the business is registered.',
    'legal.contact.h': 'Contact',
    'legal.responsible.h': 'Responsible for content',
    'legal.vat.h': 'VAT ID',

    /* --- Privacy -------------------------------------------------------- */
    'privacy.title': 'Privacy — DesignActiv',
    'privacy.h1': 'Privacy',
    'privacy.lead':
      'How this website handles personal data, and the rights you have over it under the GDPR.',
    'privacy.summary.h': 'The short version',
    'privacy.summary.b': 'This website sets no cookies, runs no analytics, and loads nothing from other domains. Fonts, styles, scripts and images all come from this domain. It remembers three settings you choose (theme, animation and currency) in your own browser. If you do not write to us, we do not learn anything about you beyond what your browser tells our host in order to send you this page.',
    'privacy.hosting.h': 'Hosting and access logs',
    'privacy.hosting.b': 'This site is hosted by Cloudflare. To deliver it and keep it secure, Cloudflare records standard access data — IP address, time, requested page, referrer and user agent. Cloudflare, Inc. is based in the United States and certified under the EU-U.S. Data Privacy Framework, the basis for that transfer (Art. 45 GDPR). Legal basis for the processing: Art. 6(1)(f) GDPR, our legitimate interest in operating the site.',
    'privacy.form.h': 'The contact form',
    'privacy.form.b': 'The contact form does not send anything through this site: it opens your own email app with your message, and you send it from there. If you write to us, we process the name, email address, company or business name (if you give one), topic and message you send in order to reply. Legal basis: Art. 6(1)(b) and (f) GDPR. We keep the correspondence for as long as it takes to deal with your enquiry and any legal retention periods that apply, and we do not use it for marketing.',
    'privacy.storage.h': 'Settings kept in your browser',
    'privacy.storage.b': 'If you switch the theme, the animation or the price currency, your choice is saved in your browser’s local storage (designactiv-theme, designactiv-motion, designactiv-currency) so the next page remembers it. It stays on your device, is never sent to us or anyone else, and you can delete it by clearing this site’s data in your browser. Storing a setting you asked for needs no consent, because it is strictly necessary for a function you requested (Art. 5(3) ePrivacy Directive).',
    'privacy.fonts.h': 'Fonts and other companies',
    'privacy.fonts.b':
      'Apart from our host, no other company receives your data through this site. Typefaces are served from this domain rather than from Google Fonts, so your IP address is never passed to another provider in order to render text. There are no embedded maps, videos, chat widgets, pixels or social buttons.',
    'privacy.rights.h': 'Your rights',
    'privacy.rights.b':
      'You have the right to access, rectification, erasure, restriction, data portability and objection under Art. 15–21 GDPR, and the right to complain to a supervisory authority. Write to us and we will deal with it.',
    'privacy.todo.h': 'This page is not complete.',
    'privacy.todo.b': 'The name and address of the controller, and the competent supervisory authority, are not named here yet; they will be added when the business is registered. This text has not yet been reviewed by a lawyer.',
    'privacy.updated': 'Last updated',

    /* --- 404 ------------------------------------------------------------ */
    'nf.title': 'Page not found — DesignActiv',
    'nf.h1': 'That page is not here.',
    'nf.lead':
      'The link may be old, or the page may have moved. You can find our services, prices and contact details from the home page.',
    'nf.home': 'Go to the home page',

    /* --- Process, pricing and FAQ -------------------------------------
       The step names (their bodies are home.step.*), the price cards, the
       extras and the questions. Two answers make commitments of their own
       (a date in every proposal, and an editor priced in for clients who
       update the site themselves). Prices are never typed here: they live
       in src/data/pricing.ts and come in as {price}, so an answer cannot
       disagree with the price card above it. Copy reviewed 2026-11-26
       (COPY-REVIEW-2026-11-26.md): "scope" is "proposal" everywhere. */
    'home.process.h2': 'From hello to live in *2 to 4 weeks*.',
    'home.process.s1.h': 'Proposal and price',
    'home.process.s2.h': 'Design review',
    'home.process.s3.h': 'Build and test',
    'home.process.s4.h': 'Handover',

    'services.pricing.h2': 'One price to build it. One to *look after it*.',
    'services.pricing.lead': 'You get the work, price and date in writing before anything starts. Anything extra is quoted first.',
    'services.pricing.from': 'From',
    'services.currency.label': 'Show prices in',
    'services.pricing.includes': 'What’s included',
    'services.pricing.perMonth': 'per month',

    'services.design.kind': 'One-time project',
    'services.design.name': 'Website design',
    'services.design.note': 'The starting price for a straightforward small-business site; booking, integrations or a tight deadline raise it.',
    'services.design.i1': 'A design for phone and desktop',
    'services.design.i2': 'Up to five pages',
    'services.design.i3': 'Contact form and basic SEO setup',
    'services.design.i4': 'Domain and first year of hosting',
    'services.design.i5': 'Testing, launch and handover',

    'services.care.kind': 'After launch · optional',
    'services.care.name': 'Website care',
    'services.care.note': 'Optional. Without it, later changes are quoted as they come up.',
    'services.care.i1': 'Hosting from the second year',
    'services.care.i2': 'Uptime monitoring',
    'services.care.i3': 'Security updates and backups',
    'services.care.i4': 'One small change a month',
    'services.care.i5': 'Email support',
    'services.care.cta': 'Ask about Website care',
    'services.care.small': 'A small change is a new photo, updated prices or hours, or a paragraph of text.',

    'services.addons.h': 'Price by *service*',
    'services.addons.lead': 'Starting prices for each service. Yours is agreed in the proposal.',
    'pricing.row.web': 'From {design} for up to five pages. Extra pages are {page} each, and each extra language is from {language}.',
    'pricing.row.brand': 'A new identity from {identity}. A refresh of the brand you already have from {brand}.',
    'pricing.row.seo': 'Basic setup is included in Website design. Ongoing work is quoted in your proposal.',
    'pricing.row.email': 'Email on your domain from {email}. Automation from {automation}.',
    'pricing.row.care': '{care} a month, optional. The first year of hosting is in your project.',
    'pricing.row.systems': 'Quoted per project, in your proposal, once we know what it must do.',
    'pricing.row.link': 'What’s included',

    'services.faq.h2': 'Questions, *answered straight*.',
    'services.faq.q1': 'How long until my site is live?',
    'services.faq.q2': 'What do I need to have ready?',
    'services.faq.q3': 'Can I update the site myself?',
    'services.faq.q4': 'I already have a website. Can you redo it?',
    'services.faq.a1': 'Usually 2 to 4 weeks for a straightforward site, counted from the day we have your text and photos. Your proposal gives the exact date.',
    'services.faq.a2': 'To start, a short description of your business. Once you agree the proposal: your text, photos and logo, and access to your domain if you have one. If something is missing, tell us and it goes into the proposal.',
    'services.faq.a3': 'Yes. If you want to, we add a simple editor for text, prices and photos, priced in your proposal. If you’d rather not, Website care includes one small change a month.',
    'services.faq.a4': 'Yes. We rebuild it and redirect your old links, so nothing you already have goes missing. The proposal gives the price.',
    'pricing.faq.q1': 'What does a website cost in total?',
    'pricing.faq.a1': 'A straightforward small-business site starts at {price}, for up to five pages. Extra pages, languages, booking or integrations add to it, and you get the full price in writing before work starts. Prices are set in euros; figures in reais are a rounded estimate.',
    'pricing.faq.q2': 'Are there monthly costs?',
    'pricing.faq.a2': 'Only if you want Website care, at {price} a month. The first year of hosting is included in your project; after that you stay on Website care or move the site to your own hosting.',
    'pricing.faq.q3': 'Am I locked in?',
    'pricing.faq.a3': 'No. Website care is month to month and ends with 30 days’ notice by email. Your handover guide says which domain, code and hosting accounts are yours and how to move the site.',
    'pricing.faq.q4': 'Can my site be in more than one language?',
    'pricing.faq.a4': 'Yes. Each extra language starts at {price} and is agreed in the proposal.',
  },

  pt: {
    'site.description': 'Agência web para pequenas empresas: sites, identidade visual, SEO, e-mail e manutenção. Preços públicos e proposta por escrito antes de começar.',

    'nav.home': 'Início',
    'nav.work': 'Trabalhos',
    'nav.services': 'Serviços',
    'nav.pricing': 'Preços',
    'nav.about': 'Sobre nós',
    'nav.contact': 'Contato',
    'nav.menu': 'Menu',
    'nav.open': 'Abrir menu',
    'nav.close': 'Fechar menu',
    'nav.skip': 'Ir para o conteúdo',
    'nav.homeLabel': 'DesignActiv — início',
    'nav.langSwitch': 'View in English',
    'nav.theme.light': 'Tema claro',

    'home.h1': 'Tudo que seu negócio precisa para crescer *online*.',
    'home.lead': 'Da primeira impressão às tarefas do dia a dia, criamos as ferramentas digitais que ajudam seu negócio a funcionar melhor.',
    'home.svc.web': 'Feito a partir do que o seu negócio faz e de quem precisa encontrar você.',
    'home.svc.brand': 'Logotipo, cores e fontes que se mantêm coerentes.',
    'home.svc.seo': 'Uma base que ajuda os clientes a achar as páginas certas.',
    'home.svc.email': 'E-mail no seu domínio e pequenas automações.',
    'home.svc.hosting': 'Hospedagem, atualizações, backups e alguém que responde.',
    'home.svc.systems': 'Agendamento, portais de clientes e ferramentas feitas para o seu jeito de trabalhar.',
    'home.fit.lead': 'Um site simples que você mesmo atualiza, ou algo sob medida. Depende do que o seu site precisa fazer.',
    'home.fit.one': 'Páginas claras que abrem rápido, também no celular.',
    'home.fit.two': 'Títulos, descrições e estrutura definidos página por página, para o cliente cair na certa.',
    'home.fit.three': 'A sua proposta diz quais contas são suas, antes de qualquer trabalho começar.',
    'home.step.one': 'Uma proposta por escrito com o preço e a data. Um site simples leva de 2 a 4 semanas depois que recebemos seus textos e fotos.',
    'home.step.two': 'O design já é uma página funcionando, que você revisa no seu celular.',
    'home.step.three': 'Testado no celular e no computador antes do lançamento.',
    'home.step.four': 'Seus acessos, um guia de entrega e a Manutenção do site, se você quiser.',
    'closing.short': 'Conte em poucas linhas. Normalmente respondemos em um dia útil.',
    'footer.motion': 'Animação',
    'footer.motion.on': 'ligada',
    'footer.motion.off': 'desligada',
    'footer.theme': 'Tema',
    'footer.theme.dark': 'escuro',
    'footer.theme.light': 'claro',
    'footer.currency': 'Moeda',
    'footer.currency.label': 'Preços em reais',

    /* --- Home ---------------------------------------------------------- */
    'home.title': 'DesignActiv — agência web para pequenas empresas',
    'home.cta': 'Começar um projeto',
    'home.cta.secondary': 'Conhecer nossos serviços',
    'hub.label': 'Nossos serviços',
    'hub.studio.chip': 'um só estúdio',
    'hub.step.brief': 'Briefing',
    'hub.step.design': 'Design',
    'hub.step.build': 'Código',
    'hub.step.launch': 'No ar',
    'hub.step.care': 'Suporte',
    'hub.studio.foot': 'Cada parte feita, e cuidada, pelas mesmas pessoas.',
    'hub.web': 'Criação de sites',
    'hub.web.phone': 'Celular',
    'hub.web.computer': 'Computador',
    'hub.web.checked': 'Testado',
    'hub.brand': 'Branding',
    'hub.booking': 'Agendamento online',
    'hub.booking.day': 'Sábado, 12:00',
    'hub.booking.done': 'Agendado',
    'hub.seo': 'SEO',
    'hub.seo.query': 'o que você oferece',
    'hub.seo.result': 'Serviços, explicados',
    'hub.seo.url': 'seu-negocio.example',
    'hub.systems': 'Sistemas personalizados',
    'hub.systems.row': 'Pedido',
    'hub.systems.new': 'Novo',
    'hub.systems.booked': 'Agendado',
    'hub.systems.done': 'Concluído',
    'hub.email': 'E-mail e automação',
    'hub.email.one': 'Chega um formulário',
    'hub.email.two': 'Resposta enviada',
    'hub.email.three': 'Entra na agenda',
    'hub.care': 'Manutenção do site',
    'hub.care.backup': 'Backup',
    'hub.care.updates': 'Atualizações',
    'hub.care.installed': 'Instaladas',
    'home.doors.h2': 'Em que ponto *você está*?',
    'home.doors.first.h': 'Preciso do meu primeiro site',
    'home.doors.first.b': 'O que um site para pequenas empresas inclui, o que você vai precisar enviar e a partir de quanto custa.',
    'home.doors.first.meta': 'Criação de sites · a partir de {price}',
    'home.doors.redo.h': 'Meu site precisa ser repensado',
    'home.doors.redo.b': 'Revisamos o site que você tem, mantemos o que funciona e redirecionamos os links antigos, para nada se perder.',
    'home.doors.redo.meta': 'SEO · revisão e redirecionamentos',
    'home.doors.care.h': 'Preciso de alguém para cuidar dele',
    'home.doors.care.b': 'Quem cuida da hospedagem, das atualizações e dos backups depois do lançamento, e quanto custa por mês.',
    'home.doors.care.meta': 'Manutenção do site · {price} por mês',
    'home.fact.price.v': 'Sites a partir de {price}',
    'home.fact.price.b': 'Veja o que está incluído no preço inicial.',
    'home.fact.proposal.v': 'Preço por escrito, antes',
    'home.fact.proposal.b': 'Você aprova a proposta antes de qualquer trabalho começar.',
    'home.fact.time.v': '2 a 4 semanas',
    'home.fact.time.b': 'Para um site simples, depois que recebemos seus textos e fotos.',
    'home.fact.care.v': '{price} por mês, opcional',
    'home.fact.care.b': 'Mês a mês. Encerre com 30 dias de aviso.',
    'closing.lead': 'Conte em poucas linhas. Normalmente respondemos em um dia útil.',

    'home.proof.weight': 'peso total da página',
    'home.proof.cookies': 'cookies',
    'home.proof.note': 'Esta página, medida em {date}',
    'home.proof.requests': 'requisições de rede',
    'home.proof.thirdParty': 'requisições a terceiros',


    'home.services.h2': 'O que resolvemos *para você*.',
    'home.services.link': 'Todos os serviços',

    'home.position.h2': 'Feito para o jeito que os *seus* clientes compram.',

    'home.position.one.h': 'Fácil para seus clientes usarem',
    'home.position.two.h': 'Encontrado pelo que você faz',
    'home.position.three.h': 'Você sabe o que é seu',


    /* --- Services ------------------------------------------------------- */
    /* Serviços é para os serviços (2026-10-20); quanto custa é a página
       Preços. Título, abertura e o texto ampliado aprovados pelo David. */
    'services.title': 'Serviços para pequenas empresas — DesignActiv',
    'services.h1': 'Seu site, sua marca e seu e-mail, *resolvidos*.',
    'services.lead': 'Seis serviços para pequenas empresas. Para cada um: o que você recebe, como funciona e quanto custa.',

    'pricing.title': 'Preços: criação e manutenção de sites — DesignActiv',
    'pricing.h1': 'Preços claros. *Sem surpresas* depois.',
    'pricing.lead': 'Um preço inicial para o site, um mensal opcional para cuidar dele, e os extras com preço por serviço.',
    'pricing.faq.h2': 'Antes de *decidir*.',
    'services.deliverables': 'O que você recebe',
    'services.what.h': 'O que é',
    'services.how.h': 'Como trabalhamos',
    'services.need.h': 'O que precisamos de você',
    'services.price.link': 'Detalhes do preço',
    'svc.web.price': 'A partir de {price}',
    'svc.brand.price': 'A partir de {price}',
    'svc.seo.price': 'Configuração básica incluída',
    'svc.email.price': 'A partir de {price}',
    'svc.hosting.price': '{price} por mês',

    'svc.web.name': 'Design e desenvolvimento web',
    'svc.web.what1': 'Seu site, criado e desenvolvido por uma só equipe, a partir do que o seu negócio faz e de quem precisa encontrar você.',
    'svc.web.how': 'Combinamos o trabalho, o preço e a data numa proposta por escrito. Depois criamos o design direto numa página funcionando, para você avaliar o site real no seu celular. Publicamos no seu domínio, com o primeiro ano de hospedagem.',
    'svc.web.need': 'Uma descrição curta do seu negócio; depois, seus textos, fotos e logotipo, e o acesso ao seu domínio, se você tiver um.',
    'svc.web.g1': 'Design para celular e computador',
    'svc.web.g2': 'Formulário de contato que chega até você',
    'svc.web.g3': 'Editor simples, se você quiser',
    'svc.web.g4': 'Testes com teclado e leitor de tela',
    'svc.web.g5': 'Lançamento e guia de entrega',

    'svc.brand.name': 'Branding',
    'svc.brand.what1': 'Logotipo, cores e tipografia com cara de um só negócio, e regras simples para continuarem assim.',
    'svc.brand.how': 'Partimos de para quem é o seu negócio, mostramos um caminho e ajustamos com você. Depois entregamos tudo organizado para você usar sem depender de nós.',
    'svc.brand.need': 'Seu logotipo atual, se tiver, e algumas marcas de que você gosta.',
    'svc.brand.g1': 'Seu logotipo, com regras de uso',
    'svc.brand.g2': 'Cores e tipografia fáceis de ler',
    'svc.brand.g3': 'Arquivos para web e impressão',
    'svc.brand.g4': 'Um guia que a sua gráfica consegue seguir',

    'svc.seo.name': 'SEO',
    'svc.seo.what1': 'Títulos claros, estrutura organizada, site rápido e redirecionamentos, para o cliente cair na página certa.',
    'svc.seo.how': 'Se você já tem um site, revisamos primeiro e mantemos o que funciona. Definimos títulos e descrições página por página e conferimos a velocidade depois do lançamento. Não prometemos posição nos resultados de busca.',
    'svc.seo.need': 'Os serviços pelos quais você quer ser encontrado e a região em que atende.',
    'svc.seo.g1': 'Revisão do seu site atual',
    'svc.seo.g2': 'Títulos e descrições das páginas',
    'svc.seo.g3': 'Títulos e links que fazem sentido',
    'svc.seo.g4': 'Redirecionamentos do site antigo',
    'svc.seo.g5': 'Testes de velocidade depois do lançamento',

    'svc.email.name': 'E-mail e automação',
    'svc.email.what1': 'E-mail profissional no seu domínio e pequenas automações: confirmação de agendamento, resposta de formulário, um pedido que chega onde você vai ver.',
    'svc.email.how': 'Configuramos as caixas de e-mail, testamos no celular e no computador e ligamos os formulários do site à caixa que você usa. Fluxos maiores têm proposta própria.',
    'svc.email.need': 'Quem precisa de e-mail, para onde vão os pedidos e o acesso ao seu domínio.',
    'svc.email.g1': 'E-mail no seu domínio, testado',
    'svc.email.g2': 'Respostas e confirmações automáticas',
    'svc.email.g3': 'Pedidos enviados para a caixa que você usa',
    'svc.email.g4': 'Instruções curtas para a sua equipe',

    'svc.hosting.name': 'Manutenção do site',
    'svc.hosting.what1': 'Depois do lançamento, hospedamos o site e cuidamos de atualizações, backups e monitoramento. Quando precisar mudar algo, é só mandar um e-mail.',
    'svc.hosting.how': 'O primeiro ano de hospedagem está no projeto. Depois, a Manutenção do site é um plano mensal opcional: hospedagem, atualizações, backups, monitoramento, suporte por e-mail e uma pequena alteração por mês. Encerre com 30 dias de aviso.',
    'svc.hosting.need': 'Nada para começar. Quando quiser uma alteração, mande um e-mail dizendo o quê e onde.',
    'svc.hosting.g1': 'Hospedagem, a partir do segundo ano',
    'svc.hosting.g2': 'Monitoramento de disponibilidade',
    'svc.hosting.g3': 'Atualizações de segurança e backups',
    'svc.hosting.g4': 'Uma pequena alteração por mês',
    'svc.hosting.g5': 'Suporte por e-mail',

    'svc.systems.name': 'Sistemas personalizados',
    'svc.systems.what1': 'Software feito para o jeito que o seu negócio funciona: agendamento online, um portal para seus clientes, uma ferramenta para sua equipe ou um pequeno produto SaaS, ligado ao que você já usa.',
    'svc.systems.how': 'Combinamos o que ele precisa fazer, o preço e as datas numa proposta por escrito, antes de qualquer trabalho começar. Você testa uma versão funcionando enquanto construímos, e no lançamento recebe um guia de entrega que diz o que é seu.',
    'svc.systems.need': 'Quem vai usar, o que ele precisa fazer e as ferramentas que você já usa, como agenda, e-mail ou planilhas.',
    'svc.systems.getH': 'O que pode ser',
    'svc.systems.g1': 'Agendamento online',
    'svc.systems.g2': 'Um portal para seus clientes',
    'svc.systems.g3': 'Uma ferramenta de gestão para sua equipe',
    'svc.systems.g4': 'Um produto SaaS',
    'svc.systems.g5': 'Integrações e automações',
    'svc.systems.price': 'Orçado por projeto',

    /* --- Work ----------------------------------------------------------- */
    'work.title': 'Trabalhos — DesignActiv',
    'work.h1': 'Trabalhos que lançaríamos *com orgulho*.',
    'work.callout': 'é este que você está vendo',
    'work.lead': 'Projetos-conceito para os tipos de negócio com que trabalhamos, desenhados e construídos como se fossem reais. Os negócios são inventados; o trabalho é nosso.',
    'work.card.cta': 'Ver o projeto',

    'work.this.h': 'Este site',
    'work.this.b': 'Nosso próprio site: abre rápido, é fácil de ler e deixa claro o que oferecemos e quanto custa.',
    'work.this.list.1': 'Abre rápido, porque é leve',
    'work.this.list.2': 'Fácil de ler, e funciona com teclado ou leitor de tela',
    'work.this.list.3': 'Sem cookies nem rastreadores',
    'work.this.list.4': 'Serviços e preços fáceis de encontrar',
    'work.this.details': 'Detalhes técnicos',
    'work.this.measured': 'Medido em {date}',

    'case.title': '{name}, um projeto-conceito — DesignActiv',
    'case.concept': 'Projeto-conceito',
    'case.back': 'Todos os trabalhos',
    'case.type': 'Negócio',
    'case.services': 'Serviços',
    'case.brief': 'O pedido',
    'case.designed': 'O que desenhamos',
    'case.how': 'Como funciona',
    'case.note': 'Um conceito: o negócio é inventado; o design e a construção são nossos. As fotografias são de banco de imagens licenciado.',
    'case.brand': 'A marca',
    'case.home': 'A página inicial',
    'case.next': 'Próximo projeto',
    'case.cta': 'Começar um projeto assim',

    /* --- About ---------------------------------------------------------- */
    'about.title': 'Sobre nós — DesignActiv',
    'about.h1': 'Pequena o bastante para *conhecer* seu projeto.',
    'about.lead': 'Uma pequena agência web. A pessoa com quem você fala no início fica com você da proposta à entrega.',
    'about.week.h': 'Um projeto típico, *semana a semana*.',
    'about.week.lead': 'Um site simples leva de duas a quatro semanas depois que recebemos seus textos e fotos.',
    'about.week.1.k': 'Semana 1',
    'about.week.1.h': 'Proposta',
    'about.week.1.b': 'Você conta sobre o seu negócio. Enviamos as páginas, o preço e a data de lançamento por escrito.',
    'about.week.2.k': 'Semana 2',
    'about.week.2.h': 'Design',
    'about.week.2.b': 'Você revisa o design como uma página funcionando no seu próprio celular, e diz o que mudar.',
    'about.week.3.k': 'Semana 3',
    'about.week.3.h': 'Construção',
    'about.week.3.b': 'Todas as páginas com seus textos e fotos no lugar, conferidas no celular e no computador.',
    'about.week.4.k': 'Semana 4',
    'about.week.4.h': 'Lançamento e entrega',
    'about.week.4.b': 'O site entra no ar no seu domínio. Você recebe seus acessos e um guia de entrega.',
    'about.where.h': 'Remoto, em dois idiomas',
    'about.where.b': 'Trabalhamos a distância, em português e inglês.',
    'about.how.h': 'Como trabalhamos',
    'about.how.1.h': 'É seu',
    'about.how.1.b': 'A proposta diz quais contas de domínio, código e hospedagem são suas.',
    'about.how.2.h': 'Uma proposta clara',
    'about.how.2.b': 'Combinamos o trabalho, o preço e a data antes de começar. Qualquer extra é orçado antes.',
    'about.how.3.h': 'Pensado para ser acessível',
    'about.how.3.b': 'Pensado para leitura fácil, teclado e leitores de tela. Conferimos as páginas combinadas antes do lançamento.',

    /* --- Contact -------------------------------------------------------- */
    'contact.title': 'Contato — DesignActiv',
    'contact.h1': 'Conte sobre o seu *projeto*.',
    'contact.callout': 'curto já está ótimo',
    'contact.lead': 'Poucas linhas já bastam para começar. Você recebe uma resposta, normalmente em um dia útil.',
    'contact.form.name': 'Seu nome',
    'contact.form.email': 'E-mail',
    'contact.form.company': 'Empresa ou nome do negócio',
    'contact.form.companyHint': 'Opcional',
    'contact.form.topic': 'Sobre o que é?',
    'contact.form.topic.website': 'Um site novo ou uma reformulação',
    'contact.form.topic.systems': 'Um sistema personalizado, agendamento ou SaaS',
    'contact.form.topic.care': 'Manutenção do site',
    'contact.form.topic.extras': 'Identidade visual, e-mail ou automação',
    'contact.form.topic.other': 'Outra coisa',
    'contact.form.message': 'O que isso deve ajudar seus clientes, ou sua equipe, a fazer?',
    'contact.form.messageHint': 'Por exemplo: “Queremos que os clientes vejam nossos serviços e peçam um orçamento pelo celular.”',
    'contact.form.submit': 'Enviar mensagem',
    'contact.form.privacy': 'Usamos o que você enviar para responder, não para marketing.',
    'contact.form.privacyLink': 'Como tratamos seus dados',
    'contact.form.sending': 'Enviando…',
    'contact.form.trap': 'Deixe este campo vazio',
    'contact.form.noscript': 'Este formulário precisa de JavaScript. Escreva para',

    'contact.err.name': 'Diga seu nome, por favor.',
    'contact.err.email': 'Precisamos de um e-mail para responder.',
    'contact.err.emailFormat': 'Esse e-mail parece incompleto — confira, por favor.',
    'contact.err.message': 'Conte um pouco sobre o projeto, por favor.',
    'contact.err.one': 'Um campo precisa de atenção antes de enviarmos.',
    'contact.err.many': '{n} campos precisam de atenção antes de enviarmos.',
    'contact.ok': 'Obrigado — sua mensagem foi enviada. Vamos responder por e-mail, normalmente em um dia útil.',
    'contact.fail': 'Desculpe, o envio falhou. Escreva direto para {email}.',
    'contact.mailtoOpening': 'Abrindo seu aplicativo de e-mail. Se nada acontecer, escreva para {email}.',
    'contact.mailSubject': 'Contato pelo site',
    'contact.unconfigured': 'Este formulário ainda não está conectado — escreva para {email}.',

    'contact.next.h': 'O que acontece depois',
    'contact.next.1': 'Respondemos por e-mail, normalmente em um dia útil.',
    'contact.next.2': 'Se fizer sentido, você recebe uma proposta por escrito com o preço e uma data.',
    'contact.next.3': 'O trabalho só começa quando você aprova a proposta.',
    'contact.direct.h': 'Ou escreva direto para nós',
    'contact.direct.whatsapp': 'Fale com a gente no WhatsApp',
    'contact.direct.phone': 'Ligue para nós',
    'contact.direct.b': 'Escreva em português ou inglês; também lemos alemão.',

    /* --- Footer --------------------------------------------------------- */
    'footer.blurb': 'Uma agência web para pequenas empresas, em português e inglês.',
    'footer.nav': 'Páginas',
    'footer.legalNav': 'Jurídico',
    'footer.legal': 'Aviso legal',
    'footer.privacy': 'Privacidade',
    'footer.rights': 'Todos os direitos reservados.',
    'footer.built': 'Este site não usa cookies e não carrega nada de outras empresas.',

    /* --- Legal ---------------------------------------------------------- */
    'legal.title': 'Aviso legal — DesignActiv',
    'legal.h1': 'Aviso legal',
    'legal.lead':
      'A DesignActiv é uma pequena agência web. Esta página traz os dados que a lei alemã exige que um site comercial publique.',
    'legal.basis': 'Informações conforme o § 5 DDG',
    'legal.todo.h': 'Esta página não está completa.',
    'legal.todo.b': 'O nome e o endereço postal da pessoa responsável pela DesignActiv, e um número de IVA quando houver, ainda não estão publicados aqui. Serão incluídos assim que a empresa for registrada.',
    'legal.contact.h': 'Contato',
    'legal.responsible.h': 'Responsável pelo conteúdo',
    'legal.vat.h': 'Número de IVA',

    /* --- Privacy -------------------------------------------------------- */
    'privacy.title': 'Privacidade — DesignActiv',
    'privacy.h1': 'Privacidade',
    'privacy.lead':
      'Como este site trata dados pessoais, e os direitos que você tem sobre eles pelo GDPR.',
    'privacy.summary.h': 'A versão curta',
    'privacy.summary.b': 'Este site não usa cookies, não usa ferramentas de análise de tráfego e não carrega nada de outros domínios. Fontes, estilos, scripts e imagens vêm todos deste domínio. Ele guarda no seu próprio navegador três preferências que você escolhe (tema, animação e moeda). Se você não nos escrever, não ficamos sabendo nada sobre você além do que seu navegador informa ao nosso servidor para poder entregar esta página.',
    'privacy.hosting.h': 'Hospedagem e registros de acesso',
    'privacy.hosting.b': 'Este site é hospedado pela Cloudflare. Para entregá-lo e mantê-lo seguro, a Cloudflare registra dados de acesso padrão — endereço IP, horário, página solicitada, página de origem e navegador. A Cloudflare, Inc. tem sede nos Estados Unidos e é certificada pelo EU-U.S. Data Privacy Framework, que é a base dessa transferência (art. 45 do GDPR). Base legal do tratamento: art. 6(1)(f) do GDPR, nosso interesse legítimo em operar o site.',
    'privacy.form.h': 'O formulário de contato',
    'privacy.form.b': 'O formulário de contato não envia nada por este site: ele abre o seu próprio aplicativo de e-mail com a sua mensagem, e você a envia de lá. Se você nos escrever, tratamos o nome, o e-mail, a empresa ou nome do negócio (se você informar), o assunto e a mensagem enviados para poder responder. Base legal: art. 6(1)(b) e (f) do GDPR. Guardamos a correspondência pelo tempo necessário para resolver a solicitação e cumprir prazos legais de retenção, e não a usamos para marketing.',
    'privacy.storage.h': 'Preferências guardadas no seu navegador',
    'privacy.storage.b': 'Se você trocar o tema, a animação ou a moeda dos preços, a escolha fica salva no armazenamento local do seu navegador (designactiv-theme, designactiv-motion, designactiv-currency) para que a próxima página se lembre dela. Ela fica no seu dispositivo, nunca é enviada para nós nem para ninguém, e você pode apagá-la limpando os dados deste site no navegador. Guardar uma preferência que você pediu não exige consentimento, porque é estritamente necessário para uma função que você solicitou (art. 5(3) da Diretiva ePrivacy).',
    'privacy.fonts.h': 'Fontes e outras empresas',
    'privacy.fonts.b':
      'Além da hospedagem, nenhuma outra empresa recebe seus dados por este site. As fontes são servidas a partir deste domínio, e não do Google Fonts, então seu endereço IP nunca é repassado a outro provedor para exibir texto. Não há mapas incorporados, vídeos, chats, pixels ou botões de redes sociais.',
    'privacy.rights.h': 'Seus direitos',
    'privacy.rights.b': 'Você tem direito de acesso, retificação, exclusão, limitação, portabilidade e oposição conforme os arts. 15 a 21 do GDPR, e o direito de apresentar uma reclamação a uma autoridade de proteção de dados. Escreva para nós e resolvemos.',
    'privacy.todo.h': 'Esta página não está completa.',
    'privacy.todo.b': 'O nome e o endereço do controlador, e a autoridade de controle competente, ainda não estão indicados aqui; serão incluídos quando a empresa for registrada. Este texto ainda não passou por revisão jurídica.',
    'privacy.updated': 'Última atualização',

    /* --- 404 ------------------------------------------------------------ */
    'nf.title': 'Página não encontrada — DesignActiv',
    'nf.h1': 'Essa página não está aqui.',
    'nf.lead':
      'O link pode estar desatualizado ou a página pode ter mudado. Na página inicial, você encontra nossos serviços, preços e formas de contato.',
    'nf.home': 'Ir para a página inicial',

    /* Ver a nota em inglês. Os preços nunca são digitados aqui: ficam em
       src/data/pricing.ts e entram como {price}. */
    'home.process.h2': 'Do primeiro contato ao ar em *2 a 4 semanas*.',
    'home.process.s1.h': 'Proposta e preço',
    'home.process.s2.h': 'Revisão do design',
    'home.process.s3.h': 'Criação e testes',
    'home.process.s4.h': 'Entrega',

    'services.pricing.h2': 'Um preço para criar. Outro para *cuidar*.',
    'services.pricing.lead': 'Você recebe o trabalho, o preço e a data por escrito antes de começar. Qualquer extra é orçado antes.',
    'services.pricing.from': 'A partir de',
    'services.currency.label': 'Mostrar preços em',
    'services.pricing.includes': 'O que está incluído',
    'services.pricing.perMonth': 'por mês',

    'services.design.kind': 'Projeto avulso',
    'services.design.name': 'Criação de site',
    'services.design.note': 'O preço inicial de um site simples de pequeno negócio; agendamento, integrações ou prazo apertado aumentam o valor.',
    'services.design.i1': 'Design para celular e computador',
    'services.design.i2': 'Até cinco páginas',
    'services.design.i3': 'Formulário de contato e SEO básico',
    'services.design.i4': 'Domínio e primeiro ano de hospedagem',
    'services.design.i5': 'Testes, lançamento e entrega',

    'services.care.kind': 'Depois do lançamento · opcional',
    'services.care.name': 'Manutenção do site',
    'services.care.note': 'Opcional. Sem ela, alterações futuras são orçadas quando surgirem.',
    'services.care.i1': 'Hospedagem a partir do segundo ano',
    'services.care.i2': 'Monitoramento de disponibilidade',
    'services.care.i3': 'Atualizações de segurança e backups',
    'services.care.i4': 'Uma pequena alteração por mês',
    'services.care.i5': 'Suporte por e-mail',
    'services.care.cta': 'Perguntar sobre a manutenção',
    'services.care.small': 'Uma pequena alteração é uma foto nova, preços ou horários atualizados, ou um parágrafo de texto.',

    'services.addons.h': 'Preço por *serviço*',
    'services.addons.lead': 'Preços iniciais de cada serviço. O seu é combinado na proposta.',
    'pricing.row.web': 'A partir de {design} para até cinco páginas. Cada página extra custa {page}, e cada idioma extra, a partir de {language}.',
    'pricing.row.brand': 'Identidade nova a partir de {identity}. Atualização da marca que você já tem a partir de {brand}.',
    'pricing.row.seo': 'A configuração básica está incluída na Criação de site. Trabalho contínuo é orçado na proposta.',
    'pricing.row.email': 'E-mail no seu domínio a partir de {email}. Automação a partir de {automation}.',
    'pricing.row.care': '{care} por mês, opcional. O primeiro ano de hospedagem está no projeto.',
    'pricing.row.systems': 'Orçado por projeto, na sua proposta, depois que entendermos o que ele precisa fazer.',
    'pricing.row.link': 'O que está incluído',

    'services.faq.h2': 'Perguntas, *sem rodeios*.',
    'services.faq.q1': 'Em quanto tempo meu site fica no ar?',
    'services.faq.q2': 'O que preciso ter pronto?',
    'services.faq.q3': 'Posso atualizar o site sozinho?',
    'services.faq.q4': 'Já tenho um site. Vocês refazem?',
    'services.faq.a1': 'Normalmente de 2 a 4 semanas para um site simples, contadas a partir do dia em que recebemos seus textos e fotos. A proposta traz a data exata.',
    'services.faq.a2': 'Para começar, uma descrição curta do seu negócio. Depois de aprovar a proposta: seus textos, fotos e logotipo, e o acesso ao seu domínio, se você tiver um. Se faltar alguma coisa, avise e isso entra na proposta.',
    'services.faq.a3': 'Sim. Se você quiser, incluímos um editor simples para textos, preços e fotos, com o valor na proposta. Se preferir não mexer, a Manutenção do site inclui uma pequena alteração por mês.',
    'services.faq.a4': 'Sim. Refazemos o site e redirecionamos os links antigos, para que nada do que você já tem se perca. A proposta traz o preço.',
    'pricing.faq.q1': 'Quanto custa um site no total?',
    'pricing.faq.a1': 'Um site simples de pequeno negócio começa em {price}, com até cinco páginas. Páginas extras, idiomas, agendamento ou integrações aumentam o valor, e você recebe o preço completo por escrito antes de começarmos. Os preços são definidos em euros; os valores em reais são uma estimativa arredondada.',
    'pricing.faq.q2': 'Há custos mensais?',
    'pricing.faq.a2': 'Só se você quiser a Manutenção do site, por {price} ao mês. O primeiro ano de hospedagem está incluído no projeto; depois, você continua com a Manutenção do site ou leva o site para a sua própria hospedagem.',
    'pricing.faq.q3': 'Fico preso a vocês?',
    'pricing.faq.a3': 'Não. A Manutenção do site é mensal e termina com 30 dias de aviso por e-mail. O guia de entrega diz quais contas de domínio, código e hospedagem são suas e como levar o site.',
    'pricing.faq.q4': 'Meu site pode ter mais de um idioma?',
    'pricing.faq.a4': 'Sim. Cada idioma extra começa em {price} e é combinado na proposta.',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

/* --- Parity guard ---------------------------------------------------------
   UIKey is derived from `en` alone, and `pt` has no type constraining it to
   match. So an English key added without its Portuguese sibling typechecks,
   falls through the ?? below at runtime, and renders ENGLISH TEXT ON /pt/ —
   silently, with no error and a green build. The throw in t() never fires for
   this case, because it only triggers when BOTH languages lack the key.

   The file header claims the side-by-side layout makes a gap "visible here
   immediately". That is a reading convention, and it is not one that survives
   adding forty keys in an afternoon.

   Two guards, because they catch it at different moments:

   1. The type assertion below fails in an editor and under `npm run check`.
      It costs nothing and gives the fastest feedback, but only to someone
      running TypeScript — and `npm run build` is bare `astro build`.

   2. The runtime block fails the BUILD. Every page imports this module, so it
      executes during `astro build` and takes the whole thing down. That is
      the one that actually holds, and it is the same idiom scripts/measure.mjs
      uses to enforce the zero-third-party rule: a loud throw beats a
      convention nobody re-reads. */

type PtCoversEn = (typeof ui)['pt'] extends Record<UIKey, string> ? true : never;
type EnCoversPt = (typeof ui)['en'] extends Record<keyof (typeof ui)['pt'], string>
  ? true
  : never;

/* If either of these errors, a key exists in one language and not the other.
   The error names the type, not the key — the runtime guard below names the
   key. */
const _ptCoversEn: PtCoversEn = true;
const _enCoversPt: EnCoversPt = true;
void _ptCoversEn;
void _enCoversPt;

{
  const en = Object.keys(ui.en);
  const pt = Object.keys(ui.pt);
  const missingInPt = en.filter((k) => !(k in ui.pt));
  const missingInEn = pt.filter((k) => !(k in ui.en));

  /* Accent marks (src/i18n/accent.ts) are part of the sentence's design, so
     a key whose two languages carry a different number of them is a copy
     error: one language would lose its serif word, or gain a stray one. */
  const accentMismatch = en.filter(
    (k) => k in ui.pt && accentCount(ui.en[k as UIKey]) !== accentCount((ui.pt as Record<string, string>)[k]),
  );
  if (accentMismatch.length) {
    throw new Error(`i18n accent marks differ between en and pt: ${accentMismatch.join(', ')}`);
  }

  if (missingInPt.length || missingInEn.length) {
    const lines = [
      `i18n parity broken: ${missingInPt.length + missingInEn.length} key(s) exist in one language only.`,
    ];
    if (missingInPt.length) {
      lines.push(`  missing from pt (would render English on /pt/): ${missingInPt.join(', ')}`);
    }
    if (missingInEn.length) {
      lines.push(`  missing from en (unreachable, t() cannot name them): ${missingInEn.join(', ')}`);
    }
    throw new Error(lines.join('\n'));
  }
}

/** Translator bound to a language. Missing keys fail loudly in the build
 *  rather than rendering an empty element. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey, vars?: Record<string, string | number>): string {
    const dict = ui[lang] as Record<string, string>;
    const value = dict[key] ?? (ui[DEFAULT_LANG] as Record<string, string>)[key];
    if (value === undefined) throw new Error(`Missing translation: ${lang}.${key}`);
    return vars
      ? value.replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? `{${name}}`))
      : value;
  };
}

/** The canonical path for a page in a language. */
export function route(page: PageKey, lang: Lang): string {
  return ROUTES[page][lang];
}

/** The same page in the other language — for the switcher and hreflang. */
export function alternate(page: PageKey, lang: Lang): { lang: Lang; href: string } {
  const other: Lang = lang === 'en' ? 'pt' : 'en';
  return { lang: other, href: ROUTES[page][other] };
}
