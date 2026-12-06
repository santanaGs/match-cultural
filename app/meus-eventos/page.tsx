"use client";

import Link from "next/link";
import { useState } from "react";
import { Send, Star } from "lucide-react";
import { EventCard, Screen, TopBar } from "@/components/app";
import { Title } from "@/components/ui";
import { useAllEvents, useStore } from "@/lib/store";
import type { CultureEvent } from "@/lib/types";
import { isPast, shareEvent } from "@/lib/utils";

const smallBtn =
  "flex h-7 items-center justify-center gap-2 rounded-[6px] border px-3 text-[15px] font-bold";

export default function MeusEventosPage() {
  const all = useAllEvents();
  const attending = useStore((s) => s.attending);
  const pastAttended = useStore((s) => s.pastAttended);
  const ratings = useStore((s) => s.ratings);
  const toggleAttend = useStore((s) => s.toggleAttend);
  const countShare = useStore((s) => s.countShare);
  const [notice, setNotice] = useState("");

  const byDate = (a: CultureEvent, b: CultureEvent) =>
    new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime();
  const upcoming = all.filter((e) => attending.includes(e.id) && !isPast(e.startsAt)).sort(byDate);
  const past = all
    .filter((e) => (attending.includes(e.id) || pastAttended.includes(e.id)) && isPast(e.startsAt))
    .sort(byDate)
    .reverse();

  async function share(e: CultureEvent) {
    const r = await shareEvent(e);
    if (r !== "cancelled") countShare(e.id);
    if (r === "copied") setNotice("Link copiado!");
  }

  return (
    <Screen>
      <TopBar back="Perfil" backHref="/perfil" />
      <Title>Meus Eventos</Title>
      {notice && (
        <p role="status" className="mt-1 text-[14px] font-bold">
          {notice}
        </p>
      )}
      <ul className="mt-2 flex flex-col gap-1.5">
        {upcoming.map((e) => (
          <li key={e.id}>
            <EventCard
              event={e}
              href={`/eventos/${e.id}`}
              footer={
                <div className="grid grid-cols-2 gap-1.5">
                  <button type="button" onClick={() => toggleAttend(e.id, false)} className={`${smallBtn} border-ink/60 bg-surface`}>
                    Cancelar Presença
                  </button>
                  <button type="button" onClick={() => share(e)} className={`${smallBtn} border-ink/60 bg-peach`}>
                    Compartilhar <Send className="size-4" fill="currentColor" />
                  </button>
                </div>
              }
            />
          </li>
        ))}
      </ul>
      {upcoming.length === 0 && (
        <p className="mt-4 text-[15px]">
          Você ainda não confirmou presença em nenhum evento.{" "}
          <Link href="/eventos" className="font-bold underline">
            Ver eventos perto de você
          </Link>
        </p>
      )}

      <h2 className="mt-6 text-[24px] font-extrabold">Avaliar eventos passados</h2>
      <ul className="mt-2 flex flex-col gap-1.5">
        {past.map((e) => {
          const rating = ratings[e.id];
          return (
            <li key={e.id}>
              <EventCard
                event={e}
                subtitle={`${new Date(e.startsAt).toLocaleDateString("pt-BR")} - ${e.venue}`}
                footer={
                  rating ? (
                    <p className="flex items-center gap-1 pl-[84px] text-[15px] font-bold">
                      Sua nota:
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          className="size-4 text-yellow"
                          fill={i < rating.score ? "currentColor" : "none"}
                        />
                      ))}
                    </p>
                  ) : (
                    <Link
                      href={`/meus-eventos/${e.id}/avaliar`}
                      className={`${smallBtn} ml-[84px] border-ink/60 bg-blue`}
                    >
                      Avaliar evento
                    </Link>
                  )
                }
              />
            </li>
          );
        })}
      </ul>
      {past.length === 0 && <p className="mt-2 text-[15px]">Nenhum evento passado ainda.</p>}
    </Screen>
  );
}
