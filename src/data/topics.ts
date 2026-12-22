import { route, type Lang, type UIKey } from '../i18n/ui';
import type { WorkSlug } from './work';

/* What an enquiry is about (2026-12-20). One stable key per need, the same
   in every language, so a link can say what it is about before the visitor
   reaches the form: a case study, a service or a price row opens Contact
   with its own topic chosen, and the choice survives the language switch.

   The keys are the <select>'s values on Contact and the only values
   site.js accepts from the address (?topic=): anything else is ignored.
   'other' comes first and is the default, so a visitor who arrives with no
   topic is not told they asked about a website. */
export const TOPICS = ['other', 'web', 'redesign', 'brand', 'booking', 'systems', 'seo', 'email', 'care'] as const;
export type Topic = (typeof TOPICS)[number];

/** The label of each topic, as the form shows it and the email names it. */
export const TOPIC_LABEL: Record<Topic, UIKey> = {
  other: 'contact.form.topic.other',
  web: 'contact.form.topic.web',
  redesign: 'contact.form.topic.redesign',
  brand: 'contact.form.topic.brand',
  booking: 'contact.form.topic.booking',
  systems: 'contact.form.topic.systems',
  seo: 'contact.form.topic.seo',
  email: 'contact.form.topic.email',
  care: 'contact.form.topic.care',
};

/** The Contact page with a topic, and the example the visitor came from. */
export function contactHref(lang: Lang, topic: Topic, example?: WorkSlug): string {
  return `${route('contact', lang)}?topic=${topic}${example ? `&example=${example}` : ''}`;
}
