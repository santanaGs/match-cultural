export type Role = "publico" | "divulgador";

export type OrganizerType = "Sesc" | "Divulgador" | "Prefeitura";

export type CategoryId =
  | "teatro"
  | "samba"
  | "exposicao"
  | "standup"
  | "musica"
  | "cinema"
  | "literatura";

export interface Category {
  id: CategoryId;
  name: string;
  /** Short label shown on the swipe card chip (e.g. "Palco") */
  group: string;
  description: string;
  /** Tailwind classes for the chip on the swipe card */
  chipClass: string;
  /** Photo from the Figma swipe cards (public/swipe) */
  photo: string;
}

export interface GeoPoint {
  label: string;
  lat: number;
  lng: number;
}

export interface CultureEvent {
  id: string;
  title: string;
  category: CategoryId;
  organizerType: OrganizerType;
  organizerName: string;
  venue: string;
  lat: number;
  lng: number;
  /** ISO date-time of the next occurrence */
  startsAt: string;
  /** 0 = gratuito */
  price: number;
  /** "Evento Confirmado" seal — verified by the team */
  verified: boolean;
  description: string;
  /** Weekly recurrence: 0 = Sunday … 6 = Saturday */
  weekday?: number;
  itinerant?: boolean;
  photos?: string[];
  /** For past editions of a recurring event: id of the current event */
  seriesOf?: string;
  /** Set for events created by the logged-in divulgador */
  ownerEmail?: string;
  metrics?: { views: number; confirmed: number; shares: number };
}

export interface ChatMessage {
  id: string;
  from: "me" | "them";
  text: string;
  at: string;
}

export interface Conversation {
  id: string;
  /** Which profile sees this conversation */
  perspective: Role;
  contactName: string;
  contactSubtitle: string;
  /** Short label used in the inbox, e.g. "Sesc - Show de Música" */
  inboxTitle: string;
  eventId?: string;
  messages: ChatMessage[];
  unread: number;
}

export type PriceMode = "gratis" | "ate" | "qualquer";

export interface Preferences {
  likes: CategoryId[];
  location: GeoPoint | null;
  maxDistanceKm: number;
  priceMode: PriceMode;
  maxPrice: number;
  onboarded: boolean;
}

export interface User {
  name: string;
  email: string;
  role: Role | null;
}

export interface Rating {
  score: number;
  comment: string;
  /** Who rated and when (filled in by the store) */
  author?: string;
  at?: string;
}

/** A review shown to the divulgador, from someone who attended the event. */
export interface Review {
  id: string;
  /** Event (or recurring series) the review belongs to */
  eventId: string;
  author: string;
  score: number;
  comment: string;
  at: string;
}
