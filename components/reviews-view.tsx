"use client";

import { useRouter } from "next/navigation";
import { MessageSquareQuote, Star } from "lucide-react";
import { Avatar, EventCard, Screen, TopBar } from "@/components/app";
import { Card, Chip, Stars, Title } from "@/components/ui";
import { scoreLabel, summarize, useOwnReviews, type ReviewSummary } from "@/lib/reviews";
import { useOwnEvents } from "@/lib/store";
import { agoLabel, whenLabel } from "@/lib/utils";

function SummaryCard({ summary }: { summary: ReviewSummary }) {
  const max = Math.max(1, ...Object.values(summary.distribution));
  return (
    <Card className="flex items-center gap-4 p-4">
      <div className="flex shrink-0 flex-col items-center">
        <span className="font-display text-[56px] leading-none">{scoreLabel(summary.average)}</span>
        <Stars score={summary.average} className="mt-1" />
        <span className="mt-1 text-[13px] font-semibold">
          {summary.count} {summary.count === 1 ? "avaliação" : "avaliações"}
        </span>
      </div>
      <ul className="flex flex-1 flex-col gap-1" aria-label="Distribuição das notas">
        {([5, 4, 3, 2, 1] as const).map((n) => {
          const count = summary.distribution[n];
          return (
            <li key={n} className="flex items-center gap-2 text-[13px] font-bold">
              <span className="flex w-6 items-center gap-0.5">
                {n}
                <Star className="size-3 text-yellow" fill="currentColor" aria-hidden />
              </span>
              <span className="h-2.5 flex-1 overflow-hidden rounded-full border border-ink/70 bg-cream">
                <span
                  className="block h-full rounded-full bg-yellow"
                  style={{ width: `${(count / max) * 100}%` }}
                />
              </span>
              <span className="w-4 text-right" aria-label={`${count} com nota ${n}`}>
                {count}
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/** Reviews left by the public for the divulgador's events; optionally filtered to one event. */
export function ReviewsView({ eventId }: { eventId?: string }) {
  const router = useRouter();
  const events = useOwnEvents();
  const all = useOwnReviews();
  const event = eventId ? events.find((e) => e.id === eventId) : undefined;
  const reviews = eventId ? all.filter((r) => r.eventId === eventId) : all;
  const summary = summarize(reviews);
  const titleOf = (id: string) => events.find((e) => e.id === id)?.title ?? "";

  return (
    <Screen>
      <TopBar back="Meus eventos" backHref="/divulgar" />
      <Title>Avaliações</Title>
      <p className="mt-1 text-[15px] leading-snug">
        Veja o que o público achou dos seus eventos.
      </p>

      {/* Event filter */}
      <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        <Chip
          active={!eventId}
          className={!eventId ? "shrink-0 bg-green text-white" : "shrink-0"}
          onClick={() => router.replace("/divulgar/avaliacoes")}
        >
          Todos
        </Chip>
        {events.map((e) => (
          <Chip
            key={e.id}
            active={eventId === e.id}
            className={eventId === e.id ? "shrink-0 bg-green text-white" : "shrink-0"}
            onClick={() => router.replace(`/divulgar/avaliacoes/${e.id}`)}
          >
            {e.title}
          </Chip>
        ))}
      </div>

      {event && (
        <div className="mt-3">
          <EventCard
            event={event}
            href={`/eventos/${event.id}`}
            subtitle={`${whenLabel(event.startsAt)} - ${event.itinerant ? "Local Itinerante" : event.venue}`}
          />
        </div>
      )}
      {eventId && !event && (
        <p className="mt-6 text-center text-[17px] font-bold">Evento não encontrado.</p>
      )}

      {reviews.length > 0 ? (
        <>
          <div className="mt-3">
            <SummaryCard summary={summary} />
          </div>
          <h2 className="mt-5 text-[20px] font-extrabold">O que disseram</h2>
          <ul className="mt-2 flex flex-col gap-2">
            {reviews.map((r) => (
              <li key={r.id}>
                <Card className="p-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={r.author} size={40} ring="blue" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-[16px] font-extrabold">{r.author}</span>
                        <span className="shrink-0 text-[13px] font-semibold text-ink-soft">
                          {agoLabel(r.at)}
                        </span>
                      </div>
                      <Stars score={r.score} />
                    </div>
                  </div>
                  {r.comment ? (
                    <p className="mt-2 text-[15px] leading-snug">{r.comment}</p>
                  ) : (
                    <p className="mt-2 text-[14px] italic text-ink-soft">Avaliou sem comentário.</p>
                  )}
                  {!eventId && (
                    <span className="mt-2 inline-flex h-6 items-center rounded-[6px] border border-ink/60 bg-yellow px-2.5 text-[12px] font-bold">
                      {titleOf(r.eventId)}
                    </span>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        </>
      ) : (
        (!eventId || event) && (
          <Card className="mt-4 flex flex-col items-center px-6 py-8 text-center">
            <span className="grid size-14 place-items-center rounded-full bg-yellow">
              <MessageSquareQuote className="size-7" />
            </span>
            <p className="mt-3 text-[18px] font-extrabold">Ainda sem avaliações</p>
            <p className="mt-1 text-[15px] leading-snug">
              Assim que o público for ao evento e avaliar, as notas e comentários aparecem aqui.
            </p>
          </Card>
        )
      )}
    </Screen>
  );
}
