"use client";

import { useMemo } from "react";
import { seedReviews } from "./data";
import { useAllEvents, useOwnEvents, useStore } from "./store";
import type { Review } from "./types";

const SEED_REVIEWS = seedReviews();

export interface ReviewSummary {
  count: number;
  average: number;
  /** distribution[n] = how many reviews gave score n (1..5) */
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
}

/**
 * Reviews of the divulgador's own events: demo seeds plus ratings sent from the
 * "Avaliar evento" screen. A rating of a past edition counts for its series.
 */
export function useOwnReviews(): Review[] {
  const all = useAllEvents();
  const own = useOwnEvents();
  const ratings = useStore((s) => s.ratings);
  const ownKey = own.map((e) => e.id).join("|");

  return useMemo(() => {
    const ownIds = new Set(ownKey.split("|"));
    const fromUsers: Review[] = Object.entries(ratings).flatMap(([eventId, r]) => {
      const event = all.find((e) => e.id === eventId);
      const target = event?.seriesOf ?? eventId;
      if (!ownIds.has(target)) return [];
      return [
        {
          id: `u-${eventId}`,
          eventId: target,
          author: r.author ?? "Visitante",
          score: r.score,
          comment: r.comment,
          at: r.at ?? event?.startsAt ?? new Date(0).toISOString(),
        },
      ];
    });
    return [...SEED_REVIEWS, ...fromUsers]
      .filter((r) => ownIds.has(r.eventId))
      .sort((a, b) => b.at.localeCompare(a.at));
  }, [all, ownKey, ratings]);
}

export function summarize(reviews: Review[]): ReviewSummary {
  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let total = 0;
  for (const r of reviews) {
    const s = Math.min(5, Math.max(1, Math.round(r.score))) as 1 | 2 | 3 | 4 | 5;
    distribution[s] += 1;
    total += r.score;
  }
  return {
    count: reviews.length,
    average: reviews.length ? total / reviews.length : 0,
    distribution,
  };
}

export function scoreLabel(average: number) {
  return average.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}
