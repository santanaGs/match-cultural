"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, Pencil, Send, Star, Users } from "lucide-react";
import { DateBadge, MeAvatar, Screen } from "@/components/app";
import { ButtonLink, Title, VerifiedTag } from "@/components/ui";
import { scoreLabel, summarize, useOwnReviews, type ReviewSummary } from "@/lib/reviews";
import { useOwnEvents, useStore } from "@/lib/store";
import type { CultureEvent } from "@/lib/types";
import { WEEKDAYS_SHORT, dayBadge, fullDate, shareEvent, whenLabel } from "@/lib/utils";

function Metric({ icon, value, label }: { icon: React.ReactNode; value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-1.5">
        {icon}
        <span className="text-[15px] font-extrabold">{value}</span>
      </div>
      <span className="text-[12px] font-semibold">{label}</span>
    </div>
  );
}

function OwnEventCard({ event, reviews }: { event: CultureEvent; reviews: ReviewSummary }) {
  const router = useRouter();
  const cancelOwnEvent = useStore((s) => s.cancelOwnEvent);
  const countShare = useStore((s) => s.countShare);
  const setDraft = useStore((s) => s.setDraft);
  const [confirming, setConfirming] = useState(false);
  const m = event.metrics ?? { views: 0, confirmed: 0, shares: 0 };
  const d = new Date(event.startsAt);
  const hhmm = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;

  function edit() {
    setDraft({
      editingId: event.id,
      recurring: event.weekday !== undefined,
      title: event.title,
      category: event.category,
      date: d.toISOString().slice(0, 10),
      time: hhmm,
      weekday: event.weekday ?? null,
      venue: event.itinerant ? "" : event.venue,
      itinerant: !!event.itinerant,
    });
    router.push("/divulgar/novo");
  }

  const btn = "flex h-[26px] items-center justify-center gap-2 rounded-[6px] border border-ink/60 text-[14px] font-bold";

  return (
    <div className="rounded-card border border-line bg-surface p-2.5">
      <div className="flex gap-3">
        <Link href={`/eventos/${event.id}`} aria-label={`Ver ${event.title}`}>
          <DateBadge iso={event.startsAt} size="sm" />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <Link href={`/eventos/${event.id}`} className="truncate text-[17px] font-bold leading-tight">
              {event.title}
            </Link>
            <button type="button" onClick={edit} className="flex shrink-0 flex-col items-center text-[12px] font-bold">
              <span className="grid size-[25px] place-items-center rounded-full bg-yellow">
                <Pencil className="size-3.5" />
              </span>
              Editar
            </button>
          </div>
          <p className="text-[15px] leading-tight">
            {whenLabel(event.startsAt)} - {event.itinerant ? "Local Itinerante" : event.venue}
          </p>
        </div>
      </div>
      <div className="mt-2 grid grid-cols-[149fr_183fr] gap-1.5">
        <span className="flex h-[26px] items-center justify-center rounded-[6px] border border-ink/60 bg-yellow text-[14px] font-bold">
          {event.weekday !== undefined
            ? `Toda semana: ${WEEKDAYS_SHORT[event.weekday]}`
            : `${dayBadge(event.startsAt) === "HOJE" ? "HOJE" : WEEKDAYS_SHORT[d.getDay()]} ${fullDate(event.startsAt)}`}
        </span>
        {event.verified ? (
          <VerifiedTag compact={false} />
        ) : (
          <span className="flex h-7 items-center justify-center rounded-[6px] border border-ink/60 bg-[#e9e2d0] text-[14px] font-bold">
            Em análise
          </span>
        )}
      </div>
      <div className="my-3 grid grid-cols-3">
        <Metric icon={<Eye className="size-7 text-blue" />} value={m.views} label="Visualizações" />
        <Metric icon={<Users className="size-7 text-green" />} value={m.confirmed} label="Confirmados" />
        <Metric icon={<Send className="size-6 text-orange" fill="currentColor" />} value={m.shares} label="Compartilharam" />
      </div>
      <Link
        href={`/divulgar/avaliacoes/${event.id}`}
        className="mb-2 flex h-[30px] items-center justify-between rounded-[6px] border border-line bg-cream px-3 text-[14px] font-bold"
      >
        <span className="flex items-center gap-1.5">
          <Star className="size-4 text-yellow" fill="currentColor" aria-hidden />
          {reviews.count
            ? `${scoreLabel(reviews.average)} · ${reviews.count} ${reviews.count === 1 ? "avaliação" : "avaliações"}`
            : "Sem avaliações ainda"}
        </span>
        <span>Ver avaliações &gt;</span>
      </Link>
      <div className="grid grid-cols-[149fr_183fr] gap-1.5">
        {confirming ? (
          <button type="button" className={`${btn} bg-red text-white`} onClick={() => cancelOwnEvent(event.id)}>
            Confirmar cancelamento
          </button>
        ) : (
          <button type="button" className={`${btn} bg-surface`} onClick={() => setConfirming(true)}>
            Cancelar
          </button>
        )}
        <button
          type="button"
          className={`${btn} bg-peach`}
          onClick={async () => {
            const r = await shareEvent(event);
            if (r !== "cancelled") countShare(event.id);
          }}
        >
          Compartilhar <Send className="size-4" fill="currentColor" />
        </button>
      </div>
    </div>
  );
}

export default function DivulgarPage() {
  const reviews = useOwnReviews();
  const events = useOwnEvents().sort(
    (a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
  );
  return (
    <Screen>
      <div className="flex justify-end pt-4">
        <MeAvatar />
      </div>
      <Title>Meus Eventos</Title>
      <ul className="mt-4 flex flex-col gap-4">
        {events.map((e) => (
          <li key={e.id}>
            <OwnEventCard event={e} reviews={summarize(reviews.filter((r) => r.eventId === e.id))} />
          </li>
        ))}
      </ul>
      {events.length === 0 && (
        <p className="mt-6 text-center text-[15px]">Você ainda não divulgou nenhum evento.</p>
      )}
      <ButtonLink href="/divulgar/novo" className="mt-6">
        Divulgar novo evento
      </ButtonLink>
    </Screen>
  );
}
