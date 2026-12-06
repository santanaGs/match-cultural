"use client";

import { useMemo } from "react";
import { useAllEvents, useStore } from "./store";
import type { CultureEvent } from "./types";
import { eventDistance, isPast, isToday, isWeekend, matchesPrice } from "./utils";

export type FeedFilter = "todos" | "hoje" | "fds";

/** Upcoming events filtered by the user's distance/price preferences, liked categories first. */
export function useFeed(filter: FeedFilter = "todos"): CultureEvent[] {
  const events = useAllEvents();
  const prefs = useStore((s) => s.prefs);
  return useMemo(() => {
    return events
      .filter((e) => !isPast(e.startsAt))
      .filter((e) => matchesPrice(e, prefs))
      .filter((e) => {
        const km = eventDistance(e, prefs.location);
        return km === null || km <= prefs.maxDistanceKm;
      })
      .filter((e) =>
        filter === "hoje" ? isToday(e.startsAt) : filter === "fds" ? isWeekend(e.startsAt) : true,
      )
      .sort((a, b) => {
        const la = prefs.likes.includes(a.category) ? 0 : 1;
        const lb = prefs.likes.includes(b.category) ? 0 : 1;
        if (la !== lb) return la - lb;
        return new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime();
      });
  }, [events, prefs, filter]);
}
