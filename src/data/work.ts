import type { Lang } from '../i18n/ui';
import { ROUTES } from '../i18n/ui';
import images from './work-images.json';

/* The Work page's concept case studies (David, 2026-12-15). They replace the
   one-screen example sites: each is a made-up business given a full brand
   and site, designed as if it were a real project, and presented the way a
   studio presents its work (cover, brand sheet, the whole home page, the
   main flow on a phone, one more screen).

   They are CONCEPTS, and every page that shows one says so: the businesses
   are made up, their addresses end in .example, and there are no reviews,
   ratings, client counts or results anywhere. The photographs are licensed
   stock (scripts/work-src/photos/CREDITS.md); prices inside the designs are
   the businesses' own, not DesignActiv's.

   Every picture of a concept site is an image rendered by
   scripts/render-work.mjs from scripts/work-src/<slug>/, never live HTML, so
   nothing in it can be clicked or selected. Their sizes come from
   work-images.json, which the same script writes.

   The copy is per language and typed, so a missing Portuguese line fails the
   type check. */

export const WORK_SLUGS = ['osteria-lume', 'studio-mare', 'clara-dental'] as const;
export type WorkSlug = (typeof WORK_SLUGS)[number];

/** The images every case study has, in the order the page shows them. */
export type ShotName = 'cover' | 'brand' | 'home' | 'flow' | 'extra';

export interface CaseCopy {
  /** The kind of business, as a visitor would say it. */
  type: string;
  /** The services the project used, as the Services page names them. */
  services: string[];
  /** One line for the Work index and the page's lead. */
  summary: string;
  /** What the business needed: two or three sentences. */
  brief: string;
  /** What we designed: three points. */
  designed: [string, string, string];
  /** The main flow, in words. */
  how: string;
  /** The brand sheet's caption. */
  brandCaption: string;
  /** Notes beside the whole home page, top to bottom. */
  homeNotes: { h: string; b: string }[];
  /** The phone flow: a heading and one caption per phone, left to right. */
  flowH: string;
  flow: [string, string, string];
  /** The extra screen: a heading and its caption. */
  extraH: string;
  extraCaption: string;
  /** A description of each image, for screen readers and search. */
  alt: Record<ShotName, string>;
}

export interface CaseStudy {
  slug: WorkSlug;
  name: string;
  /** The rendered image behind each shot (work-images.json keys). */
  files: Record<ShotName, string>;
  copy: Record<Lang, CaseCopy>;
}

export const CASES: Record<WorkSlug, CaseStudy> = {
  'osteria-lume': {
    slug: 'osteria-lume',
    name: 'Osteria Lume',
    files: { cover: 'cover', brand: 'brand', home: 'home', flow: 'flow', extra: 'menu' },
    copy: {
      en: {
        type: 'Restaurant',
        services: ['Branding', 'Web design', 'Online booking'],
        summary: 'A small Italian osteria: a brand, a site that leads with tonight’s menu, and table reservations.',
        brief:
          'A small osteria with thirty-four seats and a menu that changes every day. It needed a name people remember, a site that shows tonight’s dishes instead of last season’s PDF, and reservations that don’t depend on someone answering the phone during service.',
        designed: [
          'A brand built on the lamp in the name: a flame mark, the colours of flour, terracotta and lamplight, and a serif that reads like a written menu.',
          'A site in Portuguese and English where the day’s menu comes straight after the welcome.',
          'Table reservations in three steps, with a confirmation email and a reminder the day before.',
        ],
        how:
          'A guest opens tonight’s menu, taps Reserve, picks the number of people, a night and a free time, and sees the booking on screen and in their inbox. The kitchen writes the menu once each morning, and the home page and the menu page both show it.',
        brandCaption:
          'The flame in a ring, set in Cormorant Garamond and Karla, in the colours of flour, ink, terracotta, lamplight and olive. The table card is the brand at its smallest.',
        homeNotes: [
          { h: 'What and when, first', b: 'The first screen gives the food, the hours and the address, with the booking button beside them.' },
          { h: 'Tonight’s menu', b: 'The day’s dishes and prices, from the same list as the menu page, so they change in one place.' },
          { h: 'Booking in the page', b: 'Guests, date and a free time without leaving the home page.' },
          { h: 'A drawn map', b: 'The address, the hours and a map drawn for the site, so the page loads nothing from a map service.' },
        ],
        flowH: 'A table in three steps',
        flow: [
          'Tonight’s menu, with the booking button always in reach.',
          'Guests, night and time on one screen. Full nights and closed days are shown, not hidden.',
          'Confirmed, with the details, a calendar link and the way to change it.',
        ],
        extraH: 'The menu page',
        extraCaption: 'Written each morning. Allergens are numbered beside each dish, and the set menu closes the page.',
        alt: {
          cover:
            'Osteria Lume’s website on a desktop screen, the headline “Rolled this morning, served tonight.” over a photo of the dining room, beside a phone showing the reservation screen.',
          brand:
            'Osteria Lume’s brand sheet: the flame-in-a-ring logo in gold on dark brown, the two typefaces, five colour swatches, and a “Riservato” table card.',
          home:
            'The whole Osteria Lume home page: the welcome over the dining room, the osteria’s story, tonight’s menu with prices, a terracotta reservation panel, the fresh pasta, wine and groups, and a map with the opening hours.',
          flow:
            'Three phone screens: tonight’s pasta with a Reserve a table button; Saturday 13 at 20:30 chosen for two; and the confirmation, “See you Saturday, Marta.”',
          extra:
            'Osteria Lume’s menu page for Friday 12 December: starters, pasta, mains and desserts, each with a price and allergen numbers.',
        },
      },
      pt: {
        type: 'Restaurante',
        services: ['Branding', 'Criação de site', 'Reservas online'],
        summary: 'Uma pequena osteria italiana: uma marca, um site que abre com o menu do dia e reservas de mesa.',
        brief:
          'Uma osteria pequena, com trinta e quatro lugares e um menu que muda todos os dias. Precisava de um nome que ficasse na memória, de um site que mostrasse os pratos da noite em vez do PDF da estação passada, e de reservas que não dependessem de alguém atender o telefone no meio do serviço.',
        designed: [
          'Uma marca construída a partir da lamparina do nome: uma chama como símbolo, as cores da farinha, da terracota e da luz da lamparina, e uma serifa que lembra um menu escrito à mão.',
          'Um site em português e inglês, em que o menu do dia vem logo depois das boas-vindas.',
          'Reservas de mesa em três passos, com e-mail de confirmação e lembrete na véspera.',
        ],
        how:
          'O cliente abre o menu da noite, toca em Reservar, escolhe quantas pessoas, a noite e um horário livre, e vê a reserva na tela e no seu e-mail. A cozinha escreve o menu uma vez por manhã, e a página inicial e a página do menu mostram o mesmo.',
        brandCaption:
          'A chama dentro do anel, com as fontes Cormorant Garamond e Karla, nas cores da farinha, da tinta, da terracota, da luz e da oliva. O cartão de mesa é a marca no seu menor tamanho.',
        homeNotes: [
          { h: 'O quê e quando, primeiro', b: 'A primeira tela mostra a comida, o horário e o endereço, com o botão de reserva ao lado.' },
          { h: 'O menu da noite', b: 'Os pratos e preços do dia, da mesma lista da página do menu, para mudarem num só lugar.' },
          { h: 'Reserva na própria página', b: 'Pessoas, data e um horário livre sem sair da página inicial.' },
          { h: 'Um mapa desenhado', b: 'O endereço, o horário e um mapa desenhado para o site, que não carrega nada de um serviço de mapas.' },
        ],
        flowH: 'Uma mesa em três passos',
        flow: [
          'O menu da noite, com o botão de reserva sempre à mão.',
          'Pessoas, noite e horário numa só tela. Noites lotadas e dias fechados aparecem, não ficam escondidos.',
          'Confirmada, com os detalhes, um link para a agenda e o jeito de alterar.',
        ],
        extraH: 'A página do menu',
        extraCaption: 'Escrita toda manhã. Os alérgenos vêm numerados ao lado de cada prato, e o menu fixo fecha a página.',
        alt: {
          cover:
            'O site da Osteria Lume numa tela de computador, com o título “Rolled this morning, served tonight.” sobre uma foto do salão, ao lado de um celular com a tela de reserva.',
          brand:
            'A folha de marca da Osteria Lume: o logo da chama no anel em dourado sobre marrom escuro, as duas fontes, cinco cores e um cartão de mesa “Riservato”.',
          home:
            'A página inicial inteira da Osteria Lume: as boas-vindas sobre o salão, a história da casa, o menu da noite com preços, um painel de reservas em terracota, a massa fresca, vinhos e grupos, e um mapa com o horário.',
          flow:
            'Três telas de celular: as massas da noite com o botão Reserve a table; sábado, 13, às 20:30 escolhido para duas pessoas; e a confirmação, “See you Saturday, Marta.”',
          extra:
            'A página do menu da Osteria Lume para sexta, 12 de dezembro: entradas, massas, pratos principais e sobremesas, cada um com preço e números de alérgenos.',
        },
      },
    },
  },
  'studio-mare': {
    slug: 'studio-mare',
    name: 'Studio Maré',
    files: { cover: 'cover', brand: 'brand', home: 'home', flow: 'flow', extra: 'prices' },
    copy: {
      en: {
        type: 'Hair salon',
        services: ['Branding', 'Web design', 'Online booking', 'Email & automation'],
        summary: 'A hair studio by the river: a calm brand, every price online, and booking with a reminder by email.',
        brief:
          'A three-chair studio whose phone rang through every appointment. Customers wanted to see the free times and the prices before booking; the stylists wanted fewer no-shows, and fewer calls while their hands were full.',
        designed: [
          'A brand drawn from the name: an arch with the tide across it, the colours of shell, sea and foam, and a narrow serif that feels like a salon sign.',
          'A site where every service shows its time and its price, and the next free time is on the first screen.',
          'Online booking by service, stylist and time, with a confirmation and a reminder email the day before.',
        ],
        how:
          'A customer picks a service, then a stylist or anyone free, then a time, and books. The day before, an email reminds them, with a link to move or cancel; a moved booking frees the time for someone else.',
        brandCaption:
          'An arch with the tide across it, set in Instrument Serif and Inter, in shell, sand, deep sea, the tide, foam and one coral. The arch also frames every photograph.',
        homeNotes: [
          { h: 'The next free time, first', b: 'The first screen shows the next free time beside the photograph, so booking starts there.' },
          { h: 'Time and price, together', b: 'Every service says how long it takes and what it costs, before anyone books.' },
          { h: 'Free this week', b: 'A short list of open times, each one a tap away from booked.' },
          { h: 'The stylists', b: 'Who does what, so customers book the right person.' },
        ],
        flowH: 'Booked in three taps',
        flow: [
          'A service, with its time and its price.',
          'A stylist or anyone free, a day and a time. Days with fewer times show fewer dots.',
          'The day before, a reminder by email, with the details and a link to move it.',
        ],
        extraH: 'The price list',
        extraCaption: 'Every service with its time and price, and a Book button on each line. Colour starts with a free consultation.',
        alt: {
          cover:
            'Studio Maré’s website on a desktop screen, the headline “Unhurried hair, done with care.” beside an arch-shaped photo of the salon, next to a phone showing the booking times.',
          brand:
            'Studio Maré’s brand sheet: the arch-and-wave logo on deep blue-green, the two typefaces, six colour swatches, and an appointment card.',
          home:
            'The whole Studio Maré home page: the welcome with the next free time, three services with times and prices, a dark booking panel with this week’s free times, the price list, the three stylists, and a map with the opening hours.',
          flow:
            'Three phone screens: Cut and finish chosen, 60 minutes, €48; Saturday 13 at 10:30 with Joana; and the reminder email, “See you tomorrow, Inês.”',
          extra:
            'Studio Maré’s price list: cuts, colour and treatments with their times and prices, a Book button on each line, and a free colour consultation.',
        },
      },
      pt: {
        type: 'Salão de cabeleireiro',
        services: ['Branding', 'Criação de site', 'Agendamento online', 'E-mail e automação'],
        summary: 'Um estúdio de cabelo à beira do rio: uma marca calma, todos os preços online e agendamento com lembrete por e-mail.',
        brief:
          'Um estúdio de três cadeiras cujo telefone tocava durante todos os atendimentos. Os clientes queriam ver os horários livres e os preços antes de marcar; as cabeleireiras queriam menos faltas, e menos ligações com as mãos ocupadas.',
        designed: [
          'Uma marca tirada do nome: um arco com a maré atravessando, as cores da concha, do mar e da espuma, e uma serifa estreita que lembra a placa de um salão.',
          'Um site em que cada serviço mostra a duração e o preço, e o próximo horário livre aparece logo na primeira tela.',
          'Agendamento online por serviço, profissional e horário, com confirmação e um lembrete por e-mail na véspera.',
        ],
        how:
          'O cliente escolhe o serviço, depois uma profissional ou quem estiver livre, depois o horário, e marca. Na véspera, um e-mail lembra o horário, com um link para remarcar ou cancelar; um horário remarcado fica livre para outra pessoa.',
        brandCaption:
          'Um arco com a maré atravessando, com as fontes Instrument Serif e Inter, em concha, areia, fundo do mar, maré, espuma e um coral. O arco também emoldura todas as fotografias.',
        homeNotes: [
          { h: 'O próximo horário livre, primeiro', b: 'A primeira tela mostra o próximo horário livre ao lado da foto, e o agendamento começa ali.' },
          { h: 'Duração e preço, juntos', b: 'Cada serviço diz quanto tempo leva e quanto custa, antes de alguém marcar.' },
          { h: 'Livres esta semana', b: 'Uma lista curta de horários abertos, cada um a um toque de ficar marcado.' },
          { h: 'As profissionais', b: 'Quem faz o quê, para o cliente marcar com a pessoa certa.' },
        ],
        flowH: 'Marcado em três toques',
        flow: [
          'Um serviço, com a duração e o preço.',
          'Uma profissional ou quem estiver livre, o dia e o horário. Dias com menos horários mostram menos pontos.',
          'Na véspera, um lembrete por e-mail, com os detalhes e um link para remarcar.',
        ],
        extraH: 'A tabela de preços',
        extraCaption: 'Cada serviço com duração e preço, e um botão de agendar em cada linha. A coloração começa com uma consulta gratuita.',
        alt: {
          cover:
            'O site do Studio Maré numa tela de computador, com o título “Unhurried hair, done with care.” ao lado de uma foto do salão em forma de arco, junto a um celular com os horários de agendamento.',
          brand:
            'A folha de marca do Studio Maré: o logo do arco com a onda sobre verde-azulado escuro, as duas fontes, seis cores e um cartão de agendamento.',
          home:
            'A página inicial inteira do Studio Maré: as boas-vindas com o próximo horário livre, três serviços com duração e preço, um painel escuro com os horários livres da semana, a tabela de preços, as três profissionais e um mapa com o horário.',
          flow:
            'Três telas de celular: Cut & finish escolhido, 60 minutos, €48; sábado, 13, às 10:30 com a Joana; e o e-mail de lembrete, “See you tomorrow, Inês.”',
          extra:
            'A tabela de preços do Studio Maré: cortes, coloração e tratamentos com duração e preço, um botão Book em cada linha e uma consulta de coloração gratuita.',
        },
      },
    },
  },
  'clara-dental': {
    slug: 'clara-dental',
    name: 'Clara Dental',
    files: { cover: 'cover', brand: 'brand', home: 'home', flow: 'flow', extra: 'desk' },
    copy: {
      en: {
        type: 'Dental clinic',
        services: ['Branding', 'Web design', 'Custom systems'],
        summary: 'A family dental clinic: appointment requests online, forms done at home, and a front desk that answers them in one place.',
        brief:
          'A clinic with two dentists and a hygienist, where new patients filled in forms on a clipboard in the waiting room and requests arrived by phone, email and message. It needed a calmer first impression for nervous patients, and one place to answer every request.',
        designed: [
          'A bright, calm brand: a disc opened to the light, teal and mint with one warm accent, and one clear typeface for everything.',
          'A site that explains each treatment with its price before anyone books, and takes appointment requests in a minute.',
          'A patient area for forms and plans, and a front-desk screen where reception sees every request and offers a time.',
        ],
        how:
          'A patient asks for an appointment and says when suits them. Reception sees the request on the front desk, offers a time by email, and the patient confirms with one tap. Before the visit they fill in their health history and consent at home, and the dentist reads it before they arrive.',
        brandCaption:
          'A disc with a quarter opened to the light, set in Sora, in white, mist, ink, the clinic’s teal, mint and one warm sun. The reminder card is the brand on the fridge door.',
        homeNotes: [
          { h: 'Calm, first', b: 'The first screen says what a visit is like, with the next free check-up beside the photograph.' },
          { h: 'Prices before the chair', b: 'Six treatments, each with what it involves, how long it takes and what it costs.' },
          { h: 'The first visit, in three steps', b: 'Ask for a time, do the forms at home, then the visit and a written plan.' },
          { h: 'The patient area', b: 'Appointments, forms, plans and invoices in one place, signed in with an email link.' },
        ],
        flowH: 'From request to the chair',
        flow: [
          'A request in a minute: what it’s for, new or returning, and which days suit.',
          'The health history at home, saved as they go, so the visit starts on time.',
          'Confirmed, with every form ticked and what to bring.',
        ],
        extraH: 'The front desk',
        extraCaption: 'Every request in one list, with the forms each patient has done. Reception offers a time by email, and the patient confirms with one tap.',
        alt: {
          cover:
            'Clara Dental’s website on a desktop screen, the headline “A calmer visit to the dentist.” beside a photo of a treatment room and the next free check-up, next to a phone showing the appointment request form.',
          brand:
            'Clara Dental’s brand sheet: the white logo on teal, the Sora typeface, six colour swatches, and a reminder card.',
          home:
            'The whole Clara Dental home page: the welcome with the next free check-up, opening hours and same-day help, six treatments with prices, the first visit in three steps, the patient area, and a map with the opening hours.',
          flow:
            'Three phone screens: an appointment request with check-up and cleaning chosen; the health history form; and the confirmation, “See you Thursday, Marta.”, with every form done.',
          extra:
            'Clara Dental’s front-desk screen: nine appointment requests with their status and forms, and Marta Ribeiro’s request open with three times to offer.',
        },
      },
      pt: {
        type: 'Clínica odontológica',
        services: ['Branding', 'Criação de site', 'Sistemas personalizados'],
        summary: 'Uma clínica odontológica familiar: pedidos de consulta online, fichas preenchidas em casa e uma recepção que responde a tudo num só lugar.',
        brief:
          'Uma clínica com dois dentistas e uma higienista, onde os pacientes novos preenchiam fichas numa prancheta na sala de espera e os pedidos chegavam por telefone, e-mail e mensagem. Precisava de uma primeira impressão mais tranquila para quem tem medo de dentista, e de um só lugar para responder a cada pedido.',
        designed: [
          'Uma marca clara e tranquila: um disco aberto para a luz, verde-azulado e menta com um só toque quente, e uma única fonte, clara, para tudo.',
          'Um site que explica cada tratamento, com o preço, antes de qualquer marcação, e recebe pedidos de consulta em um minuto.',
          'Uma área do paciente para fichas e planos, e uma tela de recepção onde a equipe vê todos os pedidos e oferece um horário.',
        ],
        how:
          'O paciente pede uma consulta e diz quando pode. A recepção vê o pedido no painel, oferece um horário por e-mail, e o paciente confirma com um toque. Antes da consulta, ele preenche o histórico de saúde e o consentimento em casa, e o dentista lê tudo antes da chegada.',
        brandCaption:
          'Um disco com um quarto aberto para a luz, com a fonte Sora, em branco, névoa, tinta, o verde-azulado da clínica, menta e um sol quente. O cartão de lembrete é a marca na porta da geladeira.',
        homeNotes: [
          { h: 'Calma, primeiro', b: 'A primeira tela diz como é a consulta, com a próxima avaliação livre ao lado da foto.' },
          { h: 'O preço antes da cadeira', b: 'Seis tratamentos, cada um com o que envolve, quanto tempo leva e quanto custa.' },
          { h: 'A primeira consulta, em três passos', b: 'Pedir um horário, preencher as fichas em casa, e depois a consulta e um plano por escrito.' },
          { h: 'A área do paciente', b: 'Consultas, fichas, planos e faturas num só lugar, com acesso por um link no e-mail.' },
        ],
        flowH: 'Do pedido à cadeira',
        flow: [
          'Um pedido em um minuto: para quê, se é paciente novo e que dias servem.',
          'O histórico de saúde em casa, salvo enquanto preenche, para a consulta começar na hora.',
          'Confirmada, com todas as fichas feitas e o que levar.',
        ],
        extraH: 'A recepção',
        extraCaption: 'Todos os pedidos numa lista, com as fichas que cada paciente já preencheu. A recepção oferece um horário por e-mail, e o paciente confirma com um toque.',
        alt: {
          cover:
            'O site da Clara Dental numa tela de computador, com o título “A calmer visit to the dentist.” ao lado da foto de um consultório e da próxima avaliação livre, junto a um celular com o formulário de pedido de consulta.',
          brand:
            'A folha de marca da Clara Dental: o logo branco sobre verde-azulado, a fonte Sora, seis cores e um cartão de lembrete.',
          home:
            'A página inicial inteira da Clara Dental: as boas-vindas com a próxima avaliação livre, o horário e o atendimento no mesmo dia, seis tratamentos com preços, a primeira consulta em três passos, a área do paciente e um mapa com o horário.',
          flow:
            'Três telas de celular: um pedido de consulta com avaliação e limpeza escolhidas; a ficha de histórico de saúde; e a confirmação, “See you Thursday, Marta.”, com todas as fichas feitas.',
          extra:
            'A tela da recepção da Clara Dental: nove pedidos de consulta com o estado e as fichas, e o pedido de Marta Ribeiro aberto com três horários para oferecer.',
        },
      },
    },
  },
};

/** The case study's URL in a language. */
export function casePath(slug: WorkSlug, lang: Lang): string {
  return `${ROUTES.work[lang]}/${slug}`;
}

export interface Shot {
  src: string;
  srcset: string;
  width: number;
  height: number;
}

type Manifest = Record<string, Record<string, { width: number; height: number; widths: number[] }>>;

/** A rendered image, with every width the render script wrote. */
export function shot(slug: WorkSlug, name: ShotName): Shot {
  const file = CASES[slug].files[name];
  const m = (images as Manifest)[slug]?.[file];
  if (!m) throw new Error(`No rendered image ${slug}/${file}: run node scripts/render-work.mjs ${slug}`);
  const base = `/assets/work/${slug}/${file}`;
  const mid = m.widths[Math.min(1, m.widths.length - 1)];
  return {
    src: `${base}-${mid}.webp`,
    srcset: m.widths.map((w) => `${base}-${w}.webp ${w}w`).join(', '),
    width: m.width,
    height: m.height,
  };
}

/** The project after this one, wrapping round; null when there is only one. */
export function nextCase(slug: WorkSlug): WorkSlug | null {
  if (WORK_SLUGS.length < 2) return null;
  const i = WORK_SLUGS.indexOf(slug);
  return WORK_SLUGS[(i + 1) % WORK_SLUGS.length];
}
