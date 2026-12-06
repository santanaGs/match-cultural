import type {
  Category,
  Conversation,
  CultureEvent,
  GeoPoint,
  Review,
} from "./types";

/** Swipe cards, in the order of the Figma prototype ("1 de 5" = Samba e Pagode). */
export const CATEGORIES: Category[] = [
  {
    id: "samba",
    name: "Samba e Pagode",
    group: "Música",
    description: "Rodas de samba, shows e festas.",
    chipClass: "bg-blue text-on-accent",
    photo: "/swipe/samba.jpg",
  },
  {
    id: "teatro",
    name: "Teatro",
    group: "Palco",
    description: "Peças, musicais e espetáculos.",
    chipClass: "bg-green text-on-accent",
    photo: "/swipe/teatro.jpg",
  },
  {
    id: "exposicao",
    name: "Exposições",
    group: "Artes",
    description: "Museus, galerias e mostras.",
    chipClass: "bg-orange text-white",
    photo: "/swipe/exposicao.jpg",
  },
  {
    id: "cinema",
    name: "Cinema",
    group: "Telona",
    description: "Sessões e mostras de filmes.",
    chipClass: "bg-yellow text-on-accent",
    photo: "/swipe/cinema.jpg",
  },
  {
    id: "standup",
    name: "Stand-up",
    group: "Comédia",
    description: "Shows de humor e improviso.",
    chipClass: "bg-red text-white",
    photo: "/swipe/standup.jpg",
  },
];

/** Extra categories that exist on events but are not part of the swipe */
export const CATEGORY_LABEL: Record<string, string> = {
  teatro: "Teatro",
  samba: "Samba",
  exposicao: "Exposições",
  standup: "Stand-up",
  musica: "Música",
  cinema: "Cinema",
  literatura: "Literatura",
};

export const EVENT_TYPES = [
  { id: "musica", label: "Música" },
  { id: "samba", label: "Samba e Pagode" },
  { id: "teatro", label: "Teatro" },
  { id: "exposicao", label: "Exposição" },
  { id: "standup", label: "Stand-up" },
  { id: "cinema", label: "Cinema" },
  { id: "literatura", label: "Literatura / Sarau" },
] as const;

export const PLACES: GeoPoint[] = [
  { label: "São Paulo - Paulista", lat: -23.5614, lng: -46.6559 },
  { label: "São Paulo - Pinheiros", lat: -23.5672, lng: -46.6919 },
  { label: "São Paulo - Vila Madalena", lat: -23.5531, lng: -46.6914 },
  { label: "São Paulo - Centro", lat: -23.5475, lng: -46.6361 },
  { label: "São Paulo - Belenzinho", lat: -23.5427, lng: -46.5866 },
  { label: "São Paulo - Moema", lat: -23.6009, lng: -46.6625 },
  { label: "São Paulo - Mooca", lat: -23.5587, lng: -46.5996 },
  { label: "São Paulo - Liberdade", lat: -23.5587, lng: -46.6345 },
];

export const DEFAULT_LOCATION = PLACES[0];

function atOffset(days: number, hour: number): string {
  const d = new Date();
  d.setHours(hour, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

/** Next date (today included) that falls on `weekday` (0 = Sunday) */
export function nextWeekday(weekday: number, hour: number): string {
  const d = new Date();
  const diff = (weekday - d.getDay() + 7) % 7;
  return atOffset(diff, hour);
}

export function seedEvents(): CultureEvent[] {
  return [
    {
      id: "show-instrumental",
      title: "Show de Música instrumental",
      category: "musica",
      organizerType: "Sesc",
      organizerName: "Sesc Belenzinho",
      venue: "Sesc Belenzinho",
      lat: -23.5427,
      lng: -46.5866,
      startsAt: atOffset(0, 19),
      price: 0,
      verified: true,
      description:
        "Quarteto instrumental com repertório de choro, jazz e música brasileira. Entrada por ordem de chegada.",
    },
    {
      id: "roda-samba",
      title: "Roda de Samba na praça",
      category: "samba",
      organizerType: "Divulgador",
      organizerName: "Maria Rita",
      venue: "Praça Central",
      lat: -23.5571,
      lng: -46.682,
      startsAt: nextWeekday(6, 19),
      price: 0,
      verified: true,
      weekday: 6,
      description:
        "Roda de samba aberta, com músicos do bairro. Leve sua cadeira e chegue cedo!",
      ownerEmail: "maria@matchcultural.app",
      metrics: { views: 50, confirmed: 37, shares: 15 },
    },
    {
      id: "cine-ar-livre",
      title: "Mostra de Cine ao ar livre",
      category: "cinema",
      organizerType: "Prefeitura",
      organizerName: "Prefeitura de São Paulo",
      venue: "Praça Roosevelt",
      lat: -23.5487,
      lng: -46.6455,
      startsAt: nextWeekday(6, 20),
      price: 0,
      verified: true,
      description:
        "Sessão gratuita de curtas nacionais em telão. Traga uma canga para sentar.",
    },
    {
      id: "expo-foto",
      title: "Exposição de fotografia",
      category: "exposicao",
      organizerType: "Sesc",
      organizerName: "Sesc Paulista",
      venue: "Sesc Paulista",
      lat: -23.5703,
      lng: -46.6447,
      startsAt: nextWeekday(0, 14),
      price: 20,
      verified: true,
      description:
        "Retratos da cidade por fotógrafos periféricos. Meia-entrada para estudantes.",
    },
    {
      id: "sarau",
      title: "Sarau na biblioteca",
      category: "literatura",
      organizerType: "Divulgador",
      organizerName: "Maria Rita",
      venue: "Local itinerante",
      lat: -23.5466,
      lng: -46.6424,
      startsAt: nextWeekday(5, 21),
      price: 0,
      verified: false,
      itinerant: true,
      description: "Microfone aberto para poesia, slam e música acústica.",
      ownerEmail: "maria@matchcultural.app",
      metrics: { views: 0, confirmed: 0, shares: 0 },
    },
    {
      id: "teatro-municipal",
      title: "O Auto da Compadecida",
      category: "teatro",
      organizerType: "Prefeitura",
      organizerName: "Theatro Municipal",
      venue: "Theatro Municipal",
      lat: -23.5452,
      lng: -46.6388,
      startsAt: atOffset(3, 20),
      price: 30,
      verified: true,
      description: "Montagem clássica com elenco jovem. Classificação livre.",
    },
    {
      id: "standup-augusta",
      title: "Stand-up na Augusta",
      category: "standup",
      organizerType: "Divulgador",
      organizerName: "Coletivo Riso Solto",
      venue: "Rua Augusta, 1200",
      lat: -23.5535,
      lng: -46.6533,
      startsAt: atOffset(2, 21),
      price: 40,
      verified: false,
      description: "Noite de comédia com cinco humoristas da nova geração.",
    },
    {
      id: "choro-mercadao",
      title: "Choro no Mercadão",
      category: "musica",
      organizerType: "Prefeitura",
      organizerName: "Prefeitura de São Paulo",
      venue: "Mercado Municipal",
      lat: -23.5418,
      lng: -46.6293,
      startsAt: atOffset(4, 11),
      price: 0,
      verified: true,
      description: "Grupo de choro tocando clássicos de Pixinguinha.",
    },
    {
      id: "teatro-ibirapuera",
      title: "Teatro de rua no Ibirapuera",
      category: "teatro",
      organizerType: "Prefeitura",
      organizerName: "Prefeitura de São Paulo",
      venue: "Parque Ibirapuera",
      lat: -23.5874,
      lng: -46.6576,
      startsAt: atOffset(5, 16),
      price: 0,
      verified: true,
      description: "Espetáculo itinerante para toda a família.",
    },
    {
      id: "roda-samba-passada",
      title: "Roda de Samba na praça",
      category: "samba",
      organizerType: "Divulgador",
      organizerName: "Maria Rita",
      venue: "Praça Central",
      lat: -23.5571,
      lng: -46.682,
      startsAt: atOffset(-33, 19),
      price: 0,
      verified: true,
      description: "Edição passada da roda de samba.",
      seriesOf: "roda-samba",
    },
  ];
}

export const PAST_ATTENDED = ["roda-samba-passada"];

/** Reviews left by people who went to past editions of the divulgador's events. */
export function seedReviews(): Review[] {
  const ago = (days: number) => atOffset(-days, 22);
  return [
    { id: "r1", eventId: "roda-samba", author: "Ana Souza", score: 5, comment: "Clima incrível e músicos ótimos. Volto sábado que vem!", at: ago(5) },
    { id: "r2", eventId: "roda-samba", author: "João Pedro", score: 4, comment: "Muito bom, mas faltou lugar pra sentar.", at: ago(5) },
    { id: "r3", eventId: "roda-samba", author: "Carla Mendes", score: 5, comment: "Melhor roda de samba da região!", at: ago(12) },
    { id: "r4", eventId: "roda-samba", author: "Bruno Lima", score: 5, comment: "", at: ago(12) },
    { id: "r5", eventId: "roda-samba", author: "Visitante", score: 3, comment: "Som um pouco alto, mas a energia é ótima.", at: ago(19) },
    { id: "r6", eventId: "roda-samba", author: "Patrícia Alves", score: 4, comment: "Organização nota 10, só começou um pouco atrasado.", at: ago(26) },
  ];
}

function timeAgo(hour: number, minute: number, daysAgo = 0): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

export function seedConversations(): Conversation[] {
  return [
    {
      id: "maria-roda",
      perspective: "publico",
      contactName: "Maria Rita",
      contactSubtitle: "Divulgadora - Roda de Samba na praça",
      inboxTitle: "Maria - Roda de Samba",
      eventId: "roda-samba",
      unread: 1,
      messages: [
        { id: "m1", from: "me", text: "Oi! Preciso chegar cedo?", at: timeAgo(10, 5) },
        { id: "m2", from: "them", text: "Pode chegar direto, é só aparecer", at: timeAgo(10, 20) },
      ],
    },
    {
      id: "sesc-show",
      perspective: "publico",
      contactName: "Sesc Belenzinho",
      contactSubtitle: "Responsável do Sesc - Show de Música Instrumental",
      inboxTitle: "Sesc - Show de Música",
      eventId: "show-instrumental",
      unread: 0,
      messages: [
        { id: "m1", from: "me", text: "O evento é realmente 100% gratuito ?", at: timeAgo(19, 40) },
        { id: "m2", from: "them", text: "Sim 100% gratuito o evento, só chegar !", at: timeAgo(20, 11) },
      ],
    },
    {
      id: "rafael-roda",
      perspective: "divulgador",
      contactName: "Rafael Lima",
      contactSubtitle: "Roda de Samba - Interessado na roda de samba",
      inboxTitle: "Rafael - Roda de Samba",
      eventId: "roda-samba",
      unread: 1,
      messages: [
        { id: "m1", from: "them", text: "Bom dia tem lugar para sentar?", at: timeAgo(10, 15) },
        { id: "m2", from: "me", text: "Bom dia Rafael, tem sim!", at: timeAgo(10, 18) },
      ],
    },
    {
      id: "visitante-sarau",
      perspective: "divulgador",
      contactName: "Visitante",
      contactSubtitle: "Sarau na biblioteca - Interessado no sarau",
      inboxTitle: "Visitante - Sarau na biblioteca",
      eventId: "sarau",
      unread: 0,
      messages: [
        { id: "m1", from: "them", text: "Quanto tempo dura?", at: timeAgo(18, 30, 1) },
      ],
    },
  ];
}
