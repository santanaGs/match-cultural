"use client";

import { useMemo } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  DEFAULT_LOCATION,
  PAST_ATTENDED,
  seedConversations,
  seedEvents,
} from "./data";
import type {
  CategoryId,
  ChatMessage,
  Conversation,
  CultureEvent,
  Preferences,
  Rating,
  Role,
  User,
} from "./types";
import { isPast } from "./utils";

/** Seed events are rebuilt on every load so their dates stay relative to today. */
const SEED_EVENTS = seedEvents();
const SEED_OWNER = "maria@matchcultural.app";

export interface EventDraft {
  recurring: boolean;
  title: string;
  category: CategoryId;
  date: string;
  time: string;
  weekday: number | null;
  venue: string;
  itinerant: boolean;
  /** Set when editing an existing event */
  editingId?: string;
}

export const EMPTY_DRAFT: EventDraft = {
  recurring: false,
  title: "",
  category: "musica",
  date: "",
  time: "",
  weekday: null,
  venue: "",
  itinerant: false,
};

interface Account {
  name: string;
  email: string;
}

interface Report {
  eventId: string;
  reason: string;
  details: string;
  at: string;
}

interface State {
  user: User | null;
  accounts: Account[];
  prefs: Preferences;
  attending: string[];
  pastAttended: string[];
  ratings: Record<string, Rating>;
  reports: Report[];
  createdEvents: CultureEvent[];
  cancelledEvents: string[];
  views: Record<string, number>;
  shares: Record<string, number>;
  conversations: Conversation[];
  draft: EventDraft;

  signUp: (name: string, email: string) => void;
  logIn: (email: string) => void;
  logOut: () => void;
  setRole: (role: Role) => void;
  setPrefs: (patch: Partial<Preferences>) => void;
  toggleAttend: (eventId: string, value?: boolean) => void;
  rate: (eventId: string, rating: Rating) => void;
  report: (eventId: string, reason: string, details: string) => void;
  setDraft: (patch: Partial<EventDraft>) => void;
  publishEvent: (event: CultureEvent) => void;
  cancelOwnEvent: (eventId: string) => void;
  countView: (eventId: string) => void;
  countShare: (eventId: string) => void;
  sendMessage: (conversationId: string, text: string) => void;
  markRead: (conversationId: string) => void;
  openConversationFor: (event: CultureEvent) => string;
}

const initialPrefs: Preferences = {
  likes: [],
  location: DEFAULT_LOCATION,
  maxDistanceKm: 10,
  priceMode: "ate",
  maxPrice: 50,
  onboarded: false,
};

function uid(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function nameFromEmail(email: string) {
  const base = email.split("@")[0].replace(/[._\-\d]+/g, " ").trim();
  if (!base) return "Visitante";
  return base
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      user: null,
      accounts: [],
      prefs: initialPrefs,
      attending: [],
      pastAttended: PAST_ATTENDED,
      ratings: {},
      reports: [],
      createdEvents: [],
      cancelledEvents: [],
      views: {},
      shares: {},
      conversations: seedConversations(),
      draft: EMPTY_DRAFT,

      signUp: (name, email) =>
        set((s) => ({
          accounts: [
            ...s.accounts.filter((a) => a.email !== email),
            { name: name.trim() || nameFromEmail(email), email },
          ],
          user: { name: name.trim() || nameFromEmail(email), email, role: null },
        })),

      logIn: (email) => {
        const account = get().accounts.find(
          (a) => a.email.toLowerCase() === email.toLowerCase(),
        );
        set({
          user: {
            name: account?.name ?? nameFromEmail(email),
            email,
            role: null,
          },
        });
      },

      logOut: () => set({ user: null }),

      setRole: (role) =>
        set((s) => (s.user ? { user: { ...s.user, role } } : {})),

      setPrefs: (patch) => set((s) => ({ prefs: { ...s.prefs, ...patch } })),

      toggleAttend: (eventId, value) =>
        set((s) => {
          const has = s.attending.includes(eventId);
          const want = value ?? !has;
          if (want === has) return {};
          return {
            attending: want
              ? [...s.attending, eventId]
              : s.attending.filter((id) => id !== eventId),
          };
        }),

      rate: (eventId, rating) =>
        set((s) => ({
          ratings: {
            ...s.ratings,
            [eventId]: {
              ...rating,
              author: s.user?.name ?? "Visitante",
              at: new Date().toISOString(),
            },
          },
        })),

      report: (eventId, reason, details) =>
        set((s) => ({
          reports: [
            ...s.reports,
            { eventId, reason, details, at: new Date().toISOString() },
          ],
        })),

      setDraft: (patch) => set((s) => ({ draft: { ...s.draft, ...patch } })),

      publishEvent: (event) =>
        set((s) => {
          const replacing = s.draft.editingId;
          return {
            createdEvents: [
              ...s.createdEvents.filter((e) => e.id !== replacing),
              event,
            ],
            cancelledEvents:
              replacing && !s.createdEvents.some((e) => e.id === replacing)
                ? [...s.cancelledEvents, replacing]
                : s.cancelledEvents,
            draft: EMPTY_DRAFT,
          };
        }),

      cancelOwnEvent: (eventId) =>
        set((s) => ({
          cancelledEvents: [...s.cancelledEvents, eventId],
          createdEvents: s.createdEvents.filter((e) => e.id !== eventId),
        })),

      countView: (eventId) =>
        set((s) => ({
          views: { ...s.views, [eventId]: (s.views[eventId] ?? 0) + 1 },
        })),

      countShare: (eventId) =>
        set((s) => ({
          shares: { ...s.shares, [eventId]: (s.shares[eventId] ?? 0) + 1 },
        })),

      sendMessage: (conversationId, text) => {
        const msg: ChatMessage = {
          id: uid("msg"),
          from: "me",
          text,
          at: new Date().toISOString(),
        };
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === conversationId
              ? { ...c, messages: [...c.messages, msg] }
              : c,
          ),
        }));
        // Mock: the other side answers after a short delay.
        setTimeout(() => {
          const reply: ChatMessage = {
            id: uid("msg"),
            from: "them",
            text: "Obrigado pela mensagem! Já te respondo 🙂",
            at: new Date().toISOString(),
          };
          set((s) => ({
            conversations: s.conversations.map((c) =>
              c.id === conversationId
                ? { ...c, messages: [...c.messages, reply] }
                : c,
            ),
          }));
        }, 1800);
      },

      markRead: (conversationId) =>
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === conversationId && c.unread ? { ...c, unread: 0 } : c,
          ),
        })),

      openConversationFor: (event) => {
        const existing = get().conversations.find(
          (c) => c.perspective === "publico" && c.eventId === event.id,
        );
        if (existing) return existing.id;
        const id = uid("conv");
        const short = event.title.length > 18 ? `${event.title.slice(0, 18)}..` : event.title;
        set((s) => ({
          conversations: [
            {
              id,
              perspective: "publico",
              contactName: event.organizerName,
              contactSubtitle: `Responsável - ${event.title}`,
              inboxTitle: `${event.organizerName.split(" ")[0]} - ${short}`,
              eventId: event.id,
              unread: 0,
              messages: [],
            },
            ...s.conversations,
          ],
        }));
        return id;
      },
    }),
    {
      name: "match-cultural",
      version: 1,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

/** Every event the app knows about (seed + created), minus cancelled ones. */
export function useAllEvents(): CultureEvent[] {
  const created = useStore((s) => s.createdEvents);
  const cancelled = useStore((s) => s.cancelledEvents);
  const views = useStore((s) => s.views);
  const shares = useStore((s) => s.shares);
  const attending = useStore((s) => s.attending);
  return useMemo(() => {
    const all = [...SEED_EVENTS, ...created].filter(
      (e) => !cancelled.includes(e.id),
    );
    return all.map((e) =>
      e.metrics
        ? {
            ...e,
            metrics: {
              views: e.metrics.views + (views[e.id] ?? 0),
              confirmed:
                e.metrics.confirmed + (attending.includes(e.id) ? 1 : 0),
              shares: e.metrics.shares + (shares[e.id] ?? 0),
            },
          }
        : e,
    );
  }, [created, cancelled, views, shares, attending]);
}

export function useEvent(id: string | undefined): CultureEvent | undefined {
  const all = useAllEvents();
  return all.find((e) => e.id === id);
}

/** Events owned by the current divulgador (the demo seeds belong to every divulgador). */
export function useOwnEvents(): CultureEvent[] {
  const all = useAllEvents();
  const email = useStore((s) => s.user?.email);
  return all.filter(
    (e) =>
      e.ownerEmail &&
      (e.ownerEmail === email || e.ownerEmail === SEED_OWNER) &&
      !isPast(e.startsAt),
  );
}

export function useUnreadCount(): number {
  const role = useStore((s) => s.user?.role);
  const conversations = useStore((s) => s.conversations);
  return conversations
    .filter((c) => c.perspective === role)
    .reduce((n, c) => n + (c.unread > 0 ? 1 : 0), 0);
}

export { uid };
