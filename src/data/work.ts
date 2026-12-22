import type { Lang } from '../i18n/ui';
import type { Topic } from './topics';
import { LANGS, ROUTES } from '../i18n/ui';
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

   The copy is per language and typed, so a missing line fails the type check. */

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
  /** The enquiry this project leads to, as its button says it. */
  cta: string;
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
  /** What that button asks about: the topic Contact opens on (topics.ts). */
  topic: Topic;
  /** The rendered image behind each shot (work-images.json keys). */
  files: Record<ShotName, string>;
  copy: Record<Lang, CaseCopy>;
}

export const CASES: Record<WorkSlug, CaseStudy> = {
  'osteria-lume': {
    slug: 'osteria-lume',
    name: 'Osteria Lume',
    topic: 'booking',
    files: { cover: 'cover', brand: 'brand', home: 'home', flow: 'flow', extra: 'menu' },
    copy: {
      en: {
        type: 'Restaurant',
        services: ['Branding', 'Web design', 'Online booking'],
        summary: 'A small Italian restaurant, with tonight’s menu on its site and online table booking.',
        cta: 'Ask about table reservations',
        brief:
          'A restaurant with 34 seats and a menu that changes every day. Its site had to show tonight’s dishes, not last season’s PDF. And guests needed a way to book without calling in the middle of service.',
        designed: [
          'A logo with a small flame, because lume is an old word for a lamp. Warm colours, and lettering that feels like a printed menu.',
          'A site in Portuguese and English, with tonight’s dishes and prices on the home page.',
          'Online table booking, with a confirmation email and a reminder the day before.',
        ],
        how:
          'A guest opens tonight’s menu, taps Reserve, picks the number of people, a night and a free time, and sees the booking on screen and in their inbox. The kitchen writes the menu once each morning, and the home page and the menu page both show it.',
        brandCaption:
          'The logo, the lettering, five colours and a card for reserved tables, so everything looks like it belongs together.',
        homeNotes: [
          { h: 'The basics first', b: 'The kind of food, the opening hours, the address and a button to book, all on the first screen.' },
          { h: 'Tonight’s menu', b: 'The day’s dishes and prices. The restaurant changes them once, and the menu page changes too.' },
          { h: 'Booking on the home page', b: 'Guests choose how many people, the day and a free time without opening another page.' },
          { h: 'How to get there', b: 'The address, the opening hours and a simple map in the restaurant’s own colours.' },
        ],
        flowH: 'Booking a table on a phone',
        flow: [
          'Tonight’s menu, with the booking button always in reach.',
          'People, day and time on one screen. Days that are full or closed are marked.',
          'Booked. The details are all there, with a button to add it to the calendar and a link to change or cancel.',
        ],
        extraH: 'The menu page',
        extraCaption: 'Written each morning. The small numbers beside each dish show its allergens.',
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
            'Osteria Lume’s menu page for Friday 12 December: starters and pasta with prices and allergen numbers, and the start of the mains and desserts.',
        },
      },
      pt: {
        type: 'Restaurante',
        services: ['Identidade visual', 'Criação de sites', 'Reservas online'],
        summary: 'Um pequeno restaurante italiano, com o cardápio do dia no site e reserva de mesa online.',
        cta: 'Conversar sobre reservas',
        brief:
          'Um restaurante com 34 lugares e um cardápio que muda todos os dias. O site precisava mostrar os pratos do dia, e não um PDF antigo. E os clientes precisavam reservar sem ligar bem na hora do movimento.',
        designed: [
          'Um logo com uma pequena chama, que vem do nome: lume é luz, fogo. Cores quentes e letras com jeito de cardápio impresso.',
          'Um site em português e inglês, com os pratos e os preços do dia na página inicial.',
          'Reserva de mesa online, com confirmação por e-mail e lembrete na véspera.',
        ],
        how:
          'O cliente abre o cardápio do dia, toca em Reservar e escolhe quantas pessoas, o dia e um horário livre. A reserva aparece na tela e chega por e-mail. A cozinha atualiza o cardápio uma vez por manhã, e ele muda no site todo.',
        brandCaption:
          'O logo, as letras, cinco cores e o cartão de mesa reservada, tudo com a cara do mesmo restaurante.',
        homeNotes: [
          { h: 'O essencial primeiro', b: 'O tipo de comida, o horário, o endereço e o botão de reserva, tudo na primeira tela.' },
          { h: 'O cardápio do dia', b: 'Os pratos e os preços. O restaurante atualiza num lugar só, e a página do cardápio muda junto.' },
          { h: 'Reserva na página inicial', b: 'O cliente escolhe quantas pessoas, o dia e um horário livre sem abrir outra página.' },
          { h: 'Como chegar', b: 'O endereço, o horário e um mapa simples, nas cores do restaurante.' },
        ],
        flowH: 'Como reservar pelo celular',
        flow: [
          'O cardápio do dia, com o botão de reserva sempre à mão.',
          'Pessoas, dia e horário numa tela só. Os dias lotados ou fechados vêm marcados.',
          'Reserva feita. Os detalhes estão todos ali, com um botão para pôr na agenda e um link para alterar ou cancelar.',
        ],
        extraH: 'A página do cardápio',
        extraCaption: 'O cardápio é escrito toda manhã. Os números ao lado de cada prato indicam o que pode causar alergia.',
        alt: {
          cover:
            'O site da Osteria Lume numa tela de computador, com o título “Rolled this morning, served tonight.” sobre uma foto do salão, ao lado de um celular com a tela de reserva.',
          brand:
            'A folha de marca da Osteria Lume: o logo da chama no anel em dourado sobre marrom escuro, as duas fontes, cinco cores e um cartão de mesa “Riservato”.',
          home:
            'A página inicial inteira da Osteria Lume: as boas-vindas sobre o salão, a história da casa, o cardápio do dia com preços, um painel de reservas em terracota, a massa fresca, vinhos e grupos, e um mapa com o horário.',
          flow:
            'Três telas de celular: as massas da noite com o botão Reserve a table; sábado, 13, às 20:30 escolhido para duas pessoas; e a confirmação, “See you Saturday, Marta.”',
          extra:
            'A página do cardápio da Osteria Lume de sexta-feira, 12 de dezembro: entradas e massas com preços e números de alérgenos, e o começo dos pratos principais e das sobremesas.',
        },
      },
      es: {
        type: 'Restaurante',
        services: ['Identidad visual', 'Diseño web', 'Reservas online'],
        summary: 'Un pequeño restaurante italiano, con la carta de hoy en su web y reserva de mesa online.',
        cta: 'Preguntar por un sistema de reservas',
        brief: 'Un restaurante de 34 plazas con una carta que cambia cada día. La web tenía que mostrar los platos de cada noche, no el PDF de la temporada pasada. Y los clientes necesitaban poder reservar sin llamar en pleno servicio.',
        designed: [
          'Un logo con una pequeña llama, porque lume es una forma antigua de decir lámpara. Colores cálidos y letras con aire de carta impresa.',
          'Una web en portugués e inglés, con los platos y precios de la noche en la página de inicio.',
          'Reserva de mesa online, con confirmación por correo y un recordatorio el día antes.',
        ],
        how: 'El cliente abre la carta de hoy, pulsa el botón de reservar, elige cuántas personas son, el día y una hora libre, y ve la reserva en pantalla y en su correo. La cocina escribe la carta una vez cada mañana, y sale en la página de inicio y en la página de la carta.',
        brandCaption: 'El logo, la tipografía, cinco colores y una tarjeta para las mesas reservadas, todo con un mismo aire.',
        homeNotes: [
          { h: 'Lo esencial, primero', b: 'El tipo de cocina, el horario, la dirección y un botón para reservar, todo en la primera pantalla.' },
          { h: 'La carta de hoy', b: 'Los platos y precios del día. El restaurante los cambia una vez, y la página de la carta también cambia.' },
          { h: 'Reservas en la página de inicio', b: 'El cliente elige cuántas personas son, el día y una hora libre sin abrir otra página.' },
          { h: 'Cómo llegar', b: 'La dirección, el horario y un mapa sencillo con los colores del restaurante.' },
        ],
        flowH: 'Reservar mesa desde el móvil',
        flow: [
          'La carta de hoy, con el botón de reservar siempre a mano.',
          'Personas, día y hora en una sola pantalla. Los días completos o de cierre, marcados.',
          'Reserva hecha. Están todos los datos, con un botón para añadirla al calendario y un enlace para cambiarla o cancelarla.',
        ],
        extraH: 'La página de la carta',
        extraCaption: 'Se escribe cada mañana. Los números pequeños junto a cada plato indican sus alérgenos.',
        alt: {
          cover: 'La web de Osteria Lume en una pantalla de ordenador, con el titular “Rolled this morning, served tonight.” sobre una foto del comedor, junto a un móvil con la pantalla de reserva.',
          brand: 'La hoja de marca de Osteria Lume: el logo de la llama en un anillo, dorado sobre marrón oscuro, las dos tipografías, cinco colores y una tarjeta de mesa “Riservato”.',
          home: 'La página de inicio completa de Osteria Lume: la bienvenida sobre una foto del comedor, la historia de la casa, la carta de hoy con precios, un panel de reservas en terracota, la pasta fresca, el vino y los grupos, y un mapa con el horario.',
          flow: 'Tres pantallas de móvil: la pasta de esta noche con el botón “Reserve a table”; el sábado 13 a las 20:30, elegido para dos; y la confirmación, “See you Saturday, Marta.”',
          extra: 'La página de la carta de Osteria Lume, del viernes 12 de diciembre: entrantes y pasta con precios y números de alérgenos, y el principio de los segundos y los postres.',
        },
      },
    },
  },
  'studio-mare': {
    slug: 'studio-mare',
    name: 'Studio Maré',
    topic: 'booking',
    files: { cover: 'cover', brand: 'brand', home: 'home', flow: 'flow', extra: 'prices' },
    copy: {
      en: {
        type: 'Hair salon',
        services: ['Branding', 'Web design', 'Online booking', 'Email & automation'],
        summary: 'A hair salon by the river, with every price on its site and online booking that sends a reminder.',
        cta: 'Ask about online booking',
        brief:
          'A salon with three chairs, and a phone that rang through every haircut. Customers wanted to see prices and free times before booking. The stylists wanted fewer no-shows, and fewer calls while their hands were full.',
        designed: [
          'A logo with a wave running through an arch, because maré means tide. Soft sea colours, and lettering like a salon sign.',
          'A site that answers what people usually call to ask: the price, how long it takes, and when there’s a free time.',
          'Online booking, with a confirmation by email and a reminder the day before.',
        ],
        how:
          'A customer picks a service, then a stylist or anyone free, then a time, and books. The day before, an email reminds them, with a link to move or cancel; a moved booking frees the time for someone else.',
        brandCaption:
          'The logo, the lettering, six colours and an appointment card. The arch from the logo frames the photos too.',
        homeNotes: [
          { h: 'The next free time', b: 'It’s on the first screen, so customers see straight away when there’s a chair free.' },
          { h: 'Time and price, together', b: 'Every service says how long it takes and what it costs, before anyone books.' },
          { h: 'Free this week', b: 'A short list of free times, each with its own Book button.' },
          { h: 'The stylists', b: 'Who does what, so customers book the right person.' },
        ],
        flowH: 'From booking to reminder',
        flow: [
          'The customer picks a service. The price and how long it takes are right there.',
          'Then a stylist, or anyone who’s free, and a day and time.',
          'The day before, a reminder arrives by email, with a button to move or cancel. A moved booking frees the old time for someone else.',
        ],
        extraH: 'The price list',
        extraCaption: 'Each line has its own Book button, so nobody has to go back and find the service again.',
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
            'Studio Maré’s price list: cuts and colour with their times and prices, and a Book button on each line.',
        },
      },
      pt: {
        type: 'Salão de cabeleireiro',
        services: ['Identidade visual', 'Criação de sites', 'Agendamento online', 'E-mail e automação'],
        summary: 'Um salão à beira do rio, com todos os preços no site, agendamento online e lembrete por e-\u2060mail.',
        cta: 'Conversar sobre agendamento online',
        brief:
          'Um salão de três cadeiras com um telefone que tocava sem parar. Os clientes queriam ver preços e horários livres antes de marcar. As cabeleireiras queriam menos faltas e menos ligações no meio de um corte.',
        designed: [
          'Um logo com uma onda passando por um arco, por causa do nome. Cores suaves, que lembram o mar, e letras com jeito de placa de salão.',
          'Um site que responde ao que as pessoas costumam ligar para perguntar: o preço, a duração e os horários livres.',
          'Agendamento online, com confirmação por e-mail e um lembrete na véspera.',
        ],
        how:
          'O cliente escolhe o serviço, depois uma profissional ou quem estiver livre, depois o horário, e marca. Na véspera, um e-mail lembra o horário, com um link para remarcar ou cancelar; um horário remarcado fica livre para outra pessoa.',
        brandCaption:
          'O logo, as letras, seis cores e um cartão com o horário marcado. O arco do logo também emoldura as fotos.',
        homeNotes: [
          { h: 'O próximo horário livre', b: 'Fica na primeira tela, para o cliente ver logo quando tem vaga.' },
          { h: 'Duração e preço, juntos', b: 'Cada serviço diz quanto tempo leva e quanto custa, antes de alguém marcar.' },
          { h: 'Horários livres da semana', b: 'Uma lista curta, com um botão de agendar em cada horário.' },
          { h: 'As profissionais', b: 'Quem faz o quê, para o cliente marcar com a pessoa certa.' },
        ],
        flowH: 'Do agendamento ao lembrete',
        flow: [
          'O cliente escolhe o serviço. O preço e a duração aparecem ali mesmo.',
          'Depois escolhe a profissional, ou quem estiver livre, o dia e o horário.',
          'Na véspera, chega um lembrete por e-mail, com um botão para remarcar ou cancelar. Se a pessoa remarcar, o horário antigo fica livre para outra.',
        ],
        extraH: 'A tabela de preços',
        extraCaption: 'Cada linha tem um botão de agendar. Ninguém precisa procurar o serviço de novo.',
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
            'A tabela de preços do Studio Maré: cortes e coloração com duração e preço, e um botão Book em cada linha.',
        },
      },
      es: {
        type: 'Peluquería',
        services: ['Identidad visual', 'Diseño web', 'Reservas online', 'Correo y automatización'],
        summary: 'Una peluquería junto al río, con todos los precios en su web y citas online con recordatorio.',
        cta: 'Preguntar por un sistema de citas',
        brief: 'Una peluquería con tres sillones y un teléfono que sonaba en mitad de cada corte. Los clientes querían ver precios y horas libres antes de pedir cita; las peluqueras, menos plantones y menos llamadas cuando tenían las manos ocupadas.',
        designed: [
          'Un logo con una ola que cruza un arco, porque maré significa marea. Colores marinos suaves y letras como las de un rótulo de peluquería.',
          'Una web que responde a lo que la gente suele preguntar por teléfono: el precio, cuánto se tarda y cuándo hay hueco.',
          'Citas online, con confirmación por correo y un recordatorio el día antes.',
        ],
        how: 'El cliente elige un servicio, luego una peluquera o cualquiera que esté libre, después la hora, y reserva. El día antes, un correo se lo recuerda, con un enlace para cambiar o cancelar la cita; si la cambia, el hueco queda libre para otra persona.',
        brandCaption: 'El logo, la tipografía, seis colores y una tarjeta de cita. El arco del logo también enmarca las fotos.',
        homeNotes: [
          { h: 'El próximo hueco', b: 'Está en la primera pantalla: el cliente ve enseguida cuándo hay un sillón libre.' },
          { h: 'Duración y precio, juntos', b: 'Cada servicio dice cuánto dura y cuánto cuesta, antes de que nadie reserve.' },
          { h: 'Huecos de esta semana', b: 'Una lista corta de horas, cada una con su botón de reserva.' },
          { h: 'Las peluqueras', b: 'Qué hace cada una, para reservar con la persona adecuada.' },
        ],
        flowH: 'De la cita al recordatorio',
        flow: [
          'El cliente elige un servicio. El precio y la duración están ahí mismo.',
          'Luego, una peluquera o cualquiera que esté libre, y el día y la hora.',
          'El día antes llega un recordatorio por correo, con un botón para cambiar o cancelar la cita. Si la cambia, el hueco anterior queda libre para otra persona.',
        ],
        extraH: 'La lista de precios',
        extraCaption: 'Cada línea tiene su botón para reservar: nadie tiene que volver a buscar el servicio.',
        alt: {
          cover: 'La web de Studio Maré en una pantalla de ordenador, con el titular “Unhurried hair, done with care.” al lado de una foto de la peluquería recortada en arco, junto a un móvil con las horas para reservar.',
          brand: 'La hoja de marca de Studio Maré: el logo del arco y la ola sobre un azul verdoso oscuro, las dos tipografías, seis colores y una tarjeta de cita.',
          home: 'La página de inicio completa de Studio Maré: la bienvenida con el próximo hueco, tres servicios con su duración y precio, un panel de reservas oscuro con los huecos de esta semana, la lista de precios, las tres peluqueras y un mapa con el horario.',
          flow: 'Tres pantallas de móvil: “Cut & finish” elegido, “60 min · €48”; el sábado 13 a las 10:30 con Joana; y el correo de recordatorio, “See you tomorrow, Inês.”',
          extra: 'La lista de precios de Studio Maré: cortes y color con su duración y precio, y un botón “Book” en cada línea.',
        },
      },
    },
  },
  'clara-dental': {
    slug: 'clara-dental',
    name: 'Clara Dental',
    topic: 'systems',
    files: { cover: 'cover', brand: 'brand', home: 'home', flow: 'flow', extra: 'desk' },
    copy: {
      en: {
        type: 'Dental clinic',
        services: ['Branding', 'Web design', 'Custom systems'],
        summary: 'A family dental clinic that takes appointment requests online and answers them all from one screen.',
        cta: 'Ask about a system like this',
        brief:
          'New patients filled in forms on a clipboard in the waiting room, and requests came in by phone, email and message. The clinic wanted to put nervous patients at ease, and to answer every request from one place.',
        designed: [
          'A bright, calm look: teal and mint with a touch of yellow, and lettering that’s easy to read.',
          'A site that explains each treatment and its price, and lets patients ask for an appointment online.',
          'An area where patients fill in their forms, and a screen where reception answers every request.',
        ],
        how:
          'A patient asks for an appointment, says which days suit them and fills in the forms at home. Reception offers a time by email, and the patient confirms with one tap. The dentist reads the forms before the visit.',
        brandCaption:
          'The logo, the lettering, six colours and a reminder card for the next visit.',
        homeNotes: [
          { h: 'A calm start', b: 'The first screen says what to expect, and shows the next free check-up.' },
          { h: 'Prices up front', b: 'Six treatments, each with what it involves, how long it takes and what it costs.' },
          { h: 'The first visit, in three steps', b: 'Ask for a time, do the forms at home, then the visit and a written plan.' },
          { h: 'The patient area', b: 'Appointments, forms, treatment plans and invoices in one place, with no password to remember.' },
        ],
        flowH: 'From request to appointment',
        flow: [
          'The patient says what it’s for, if they’re new, and which days suit them. It takes about a minute.',
          'Health questions, answered at home and saved along the way. The dentist reads them before the visit.',
          'Appointment confirmed: the day, the time, the forms already done and what to bring.',
        ],
        extraH: 'The reception screen',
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
        services: ['Identidade visual', 'Criação de sites', 'Sistemas personalizados'],
        summary: 'Uma clínica odontológica para toda a família, que recebe pedidos de consulta online e responde a todos numa só tela.',
        cta: 'Conversar sobre um sistema assim',
        brief:
          'Os pacientes novos preenchiam fichas numa prancheta na sala de espera, e os pedidos de consulta chegavam por telefone, e-mail e mensagem. A clínica queria deixar mais tranquilo quem tem medo de dentista e responder a tudo num só lugar.',
        designed: [
          'Um visual claro e tranquilo: verde-azulado e menta com um toque de amarelo, e letras fáceis de ler.',
          'Um site que explica cada tratamento, com o preço, e recebe pedidos de consulta online.',
          'Uma área onde o paciente preenche as fichas e uma tela onde a recepção responde a cada pedido.',
        ],
        how:
          'O paciente pede uma consulta, diz em que dias pode e preenche as fichas em casa. A recepção oferece um horário por e-mail, e o paciente confirma com um toque. O dentista lê as fichas antes da consulta.',
        brandCaption:
          'O logo, as letras, seis cores e um cartão de lembrete para a próxima consulta.',
        homeNotes: [
          { h: 'Um começo tranquilo', b: 'A primeira tela conta o que esperar e mostra a próxima vaga para avaliação.' },
          { h: 'Preços claros desde o início', b: 'Seis tratamentos: como são feitos, quanto tempo levam e quanto custam.' },
          { h: 'A primeira consulta, em três passos', b: 'Pedir um horário, preencher as fichas em casa, e depois a consulta e um plano por escrito.' },
          { h: 'A área do paciente', b: 'Consultas, fichas, planos de tratamento e recibos num só lugar, sem senha para decorar.' },
        ],
        flowH: 'Do pedido à consulta',
        flow: [
          'O paciente diz o motivo, se é a primeira vez e em que dias pode. Leva cerca de um minuto.',
          'Perguntas sobre a saúde, respondidas em casa e salvas automaticamente. O dentista lê tudo antes da consulta.',
          'Consulta confirmada: o dia, o horário, as fichas já preenchidas e o que levar.',
        ],
        extraH: 'A tela da recepção',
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
            'A tela da recepção da Clara Dental: nove pedidos de consulta com a situação e as fichas de cada um, e o pedido de Marta Ribeiro aberto com três horários para oferecer.',
        },
      },
      es: {
        type: 'Clínica dental',
        services: ['Identidad visual', 'Diseño web', 'Sistemas a medida'],
        summary: 'Una clínica dental familiar que recibe solicitudes de cita online y las responde todas desde una sola pantalla.',
        cta: 'Preguntar por un sistema así',
        brief: 'Los pacientes nuevos rellenaban los formularios en papel en la sala de espera, y las solicitudes de cita llegaban por teléfono, correo y mensaje. La clínica quería tranquilizar a los pacientes nerviosos y responder a todo desde un solo lugar.',
        designed: [
          'Un aspecto luminoso y tranquilo: verde azulado y menta con un toque de amarillo, y letras fáciles de leer.',
          'Una web que explica cada tratamiento y su precio, y permite pedir cita online.',
          'Un área de pacientes para los formularios y una pantalla donde recepción responde a cada solicitud.',
        ],
        how: 'El paciente pide cita, dice qué días le van bien y rellena los formularios en casa. Recepción le propone día y hora por correo, y el paciente confirma con un toque. La dentista lee los formularios antes de la visita.',
        brandCaption: 'El logo, la tipografía, seis colores y una tarjeta para recordar la próxima visita.',
        homeNotes: [
          { h: 'Un inicio tranquilo', b: 'En la primera pantalla, cómo es la visita y el próximo hueco para una revisión.' },
          { h: 'Precios a la vista', b: 'Seis tratamientos: en qué consiste cada uno, cuánto dura y cuánto cuesta.' },
          { h: 'La primera visita, en tres pasos', b: 'Pedir cita, rellenar los formularios en casa y, después, la visita y un plan por escrito.' },
          { h: 'El área de pacientes', b: 'Citas, formularios, planes de tratamiento y facturas en un solo lugar, sin contraseñas que recordar.' },
        ],
        flowH: 'De la solicitud a la cita',
        flow: [
          'El paciente dice el motivo, si es nuevo y qué días le van bien. Tarda un minuto, más o menos.',
          'Preguntas de salud, que se responden en casa y se guardan sobre la marcha. La dentista las lee antes de la visita.',
          'Cita confirmada: el día, la hora, los formularios ya rellenados y qué hay que llevar.',
        ],
        extraH: 'La pantalla de recepción',
        extraCaption: 'Todas las solicitudes en una lista, con los formularios que ha rellenado cada paciente. Recepción propone día y hora por correo, y el paciente confirma con un toque.',
        alt: {
          cover: 'La web de Clara Dental en una pantalla de ordenador, con el titular “A calmer visit to the dentist.” al lado de una foto de la consulta y del próximo hueco para una revisión, junto a un móvil con el formulario para pedir cita.',
          brand: 'La hoja de marca de Clara Dental: el logo blanco sobre verde azulado, la tipografía Sora, seis colores y una tarjeta recordatorio.',
          home: 'La página de inicio completa de Clara Dental: la bienvenida con el próximo hueco para una revisión, el horario y la atención en el mismo día, seis tratamientos con precios, la primera visita en tres pasos, el área de pacientes y un mapa con el horario.',
          flow: 'Tres pantallas de móvil: una solicitud de cita con revisión y limpieza elegidas; el formulario del historial médico; y la confirmación, “See you Thursday, Marta.”, con todos los formularios hechos.',
          extra: 'La pantalla de recepción de Clara Dental: nueve solicitudes de cita con su estado y sus formularios, y la de Marta Ribeiro abierta, con tres opciones de día y hora para proponerle.',
        },
      },
    },
  },
};

/** The case study's URL in a language. */
export function casePath(slug: WorkSlug, lang: Lang): string {
  return `${ROUTES.work[lang]}/${slug}`;
}

/** Its URL in every language. */
export const casePaths = (slug: WorkSlug) =>
  Object.fromEntries(LANGS.map((lang) => [lang, casePath(slug, lang)])) as Record<Lang, string>;

export interface Shot {
  /** The narrowest file, for a thumbnail in the menus. */
  small: string;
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
    small: `${base}-${m.widths[0]}.webp`,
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
