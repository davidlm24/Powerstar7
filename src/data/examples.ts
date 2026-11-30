import type { Lang } from '../i18n/ui';

/* Example sites (David, 2026-11-27; these four since 2026-11-28): what a
   DesignActiv site could look like for four kinds of business: a hair
   salon, a restaurant, a dental clinic and a law firm. They replaced the
   three client projects from the Powerstar7 years, which were old and
   partly moved on.

   These are EXAMPLES, and the page says so wherever one appears: the names
   are made up, every address ends in .example (a domain reserved for
   examples, so it can never be someone's real site), the photographs are
   generated pictures (scripts/example-photos.mjs), and there are no reviews,
   ratings, awards or results claimed in them. Each one is built around the
   thing its customers come to do (book, reserve, ask for an appointment or a
   consultation), because that is the feature a site like it needs.

   ExampleSite.astro draws them in HTML and CSS around one photograph each,
   so they scale with their frame. The copy is per language and typed, so a
   missing Portuguese line fails the type check. The menu and service prices
   are the example businesses' own, not DesignActiv's. */

export const EXAMPLE_KEYS = ['salon', 'restaurant', 'dental', 'law'] as const;
export type ExampleKey = (typeof EXAMPLE_KEYS)[number];

export interface ExampleCopy {
  /** The kind of business, as a visitor would say it. */
  type: string;
  /** The one thing the site is built around. */
  feature: string;
  /** One line about what the site does for its customers (Work page). */
  line: string;
  /** Three things a site like this includes (Work page). */
  includes: [string, string, string];
  /** The example site's own text. */
  site: Record<string, string>;
}

export const EXAMPLE_META: Record<ExampleKey, { name: string; host: string }> = {
  salon: { name: 'Studio Maré', host: 'studio-mare.example' },
  restaurant: { name: 'Osteria Lume', host: 'osteria-lume.example' },
  dental: { name: 'Clara Dental', host: 'clara-dental.example' },
  law: { name: 'Reis Prado Advogados', host: 'reis-prado.example' },
};

export const EXAMPLES: Record<Lang, Record<ExampleKey, ExampleCopy>> = {
  en: {
    salon: {
      type: 'Hair salon',
      feature: 'online booking',
      line: 'Customers see the free times and book a cut without calling.',
      includes: ['Online booking with your opening hours', 'Every service with its time and price', 'Reminders by email'],
      site: {
        nav1: 'Services', nav2: 'Prices', nav3: 'Book',
        h: 'Hair, done with', hAccent: 'care',
        sub: 'Cuts, colour and treatments in a calm studio.',
        listH: 'Prices',
        r1: 'Cut & finish', r1p: '€48',
        r2: 'Colour', r2p: 'from €85',
        r3: 'Treatment', r3p: '€35',
        cta: 'Book online',
        addr: 'Rua do Cais 12', hours: 'Tue–Sat · 9:00–19:00',
      },
    },
    restaurant: {
      type: 'Restaurant',
      feature: 'table reservations',
      line: 'Guests pick a night and a time, and the table is theirs.',
      includes: ['Table reservations', 'The menu, in your languages', 'Opening hours and holidays'],
      site: {
        nav1: 'Menu', nav2: 'Wine', nav3: 'Reserve',
        h: 'Pasta made', hAccent: 'this morning',
        sub: 'Seasonal Italian cooking, open Tuesday to Sunday.',
        menuH: 'Tonight',
        d1: 'Tagliatelle al ragù', p1: '€16',
        d2: 'Risotto ai funghi', p2: '€17',
        hours: 'Tue–Sun · 18:00–23:00',
        cta: 'Reserve a table',
      },
    },
    dental: {
      type: 'Dental clinic',
      feature: 'appointment requests',
      line: 'Patients see the treatments and the opening hours, and ask for an appointment in a minute.',
      includes: ['Appointment requests by form', 'Treatments explained in plain words', 'Opening hours and directions'],
      site: {
        nav1: 'Treatments', nav2: 'Team', nav3: 'Contact',
        note: 'New patients welcome',
        h: 'A calmer visit to the', hAccent: 'dentist',
        sub: 'Check-ups, cleaning and whitening, explained before we start.',
        cta: 'Book a check-up',
        s1: 'Check-up', s1b: 'A full check and a clear plan',
        s2: 'Cleaning', s2b: 'Scale and polish, gently done',
        s3: 'Whitening', s3b: 'Options explained before you choose',
        hours1: 'Mon–Fri · 8:00–18:00',
        hours2: 'Sat · 9:00–13:00',
      },
    },
    law: {
      type: 'Law firm',
      feature: 'consultation requests',
      line: 'Clients see what the firm handles and ask for a first consultation.',
      includes: ['Consultation requests by form', 'Practice areas in plain language', 'The team, and who handles what'],
      site: {
        nav1: 'Practice areas', nav2: 'The firm', nav3: 'Contact',
        h: 'Clear advice for your', hAccent: 'business',
        sub: 'Contracts, employment and company matters, in plain language.',
        cta: 'Request a consultation',
        a1: 'Contracts', a1b: 'Drafting and review',
        a2: 'Employment', a2b: 'Hiring, policies and disputes',
        a3: 'Company setup', a3b: 'Formation and governance',
        note: 'Consultations by appointment',
      },
    },
  },
  pt: {
    salon: {
      type: 'Salão de beleza',
      feature: 'agendamento online',
      line: 'O cliente vê os horários livres e marca sem precisar ligar.',
      includes: ['Agendamento online com o seu horário', 'Cada serviço com duração e preço', 'Lembretes por e-mail'],
      site: {
        nav1: 'Serviços', nav2: 'Preços', nav3: 'Agendar',
        h: 'Cabelo, feito com', hAccent: 'cuidado',
        sub: 'Cortes, cor e tratamentos num estúdio tranquilo.',
        listH: 'Preços',
        r1: 'Corte e finalização', r1p: '€48',
        r2: 'Coloração', r2p: 'a partir de €85',
        r3: 'Tratamento', r3p: '€35',
        cta: 'Agendar online',
        addr: 'Rua do Cais 12', hours: 'Ter–Sáb · 9:00–19:00',
      },
    },
    restaurant: {
      type: 'Restaurante',
      feature: 'reserva de mesa',
      line: 'O cliente escolhe a noite e o horário, e a mesa é dele.',
      includes: ['Reserva de mesa', 'O cardápio, nos seus idiomas', 'Horário e feriados'],
      site: {
        nav1: 'Cardápio', nav2: 'Vinhos', nav3: 'Reservar',
        h: 'Massa feita', hAccent: 'hoje de manhã',
        sub: 'Cozinha italiana da estação, de terça a domingo.',
        menuH: 'Hoje à noite',
        d1: 'Tagliatelle al ragù', p1: '€16',
        d2: 'Risotto ai funghi', p2: '€17',
        hours: 'Ter–Dom · 18:00–23:00',
        cta: 'Reservar mesa',
      },
    },
    dental: {
      type: 'Clínica odontológica',
      feature: 'pedido de consulta',
      line: 'O paciente vê os tratamentos e o horário, e pede uma consulta em um minuto.',
      includes: ['Pedido de consulta por formulário', 'Tratamentos explicados em palavras simples', 'Horário e como chegar'],
      site: {
        nav1: 'Tratamentos', nav2: 'Equipe', nav3: 'Contato',
        note: 'Aceitamos novos pacientes',
        h: 'Uma ida mais tranquila ao', hAccent: 'dentista',
        sub: 'Consultas, limpeza e clareamento, explicados antes de começar.',
        cta: 'Agendar consulta',
        s1: 'Consulta', s1b: 'Avaliação completa e um plano claro',
        s2: 'Limpeza', s2b: 'Limpeza profissional, com cuidado',
        s3: 'Clareamento', s3b: 'Opções explicadas antes de você escolher',
        hours1: 'Seg–Sex · 8:00–18:00',
        hours2: 'Sáb · 9:00–13:00',
      },
    },
    law: {
      type: 'Escritório de advocacia',
      feature: 'pedido de consulta',
      line: 'O cliente vê as áreas de atuação e pede uma primeira consulta.',
      includes: ['Pedido de consulta por formulário', 'Áreas de atuação em linguagem simples', 'A equipe, e quem cuida de quê'],
      site: {
        nav1: 'Áreas de atuação', nav2: 'O escritório', nav3: 'Contato',
        h: 'Orientação clara para a sua', hAccent: 'empresa',
        sub: 'Contratos, trabalhista e societário, em linguagem simples.',
        cta: 'Solicitar consulta',
        a1: 'Contratos', a1b: 'Elaboração e revisão',
        a2: 'Trabalhista', a2b: 'Contratações, políticas e disputas',
        a3: 'Societário', a3b: 'Abertura e governança',
        note: 'Atendimento com hora marcada',
      },
    },
  },
};
