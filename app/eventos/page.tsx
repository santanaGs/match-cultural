"use client";

import Link from "next/link";
import { useState } from "react";
import { Earth } from "lucide-react";
import { EventCard, MeAvatar, Screen } from "@/components/app";
import { Chip, Title } from "@/components/ui";
import { useFeed, type FeedFilter } from "@/lib/feed";
import { useStore } from "@/lib/store";
import { priceSummary } from "@/lib/utils";

export default function FeedPage() {
  const [filter, setFilter] = useState<FeedFilter>("todos");
  const events = useFeed(filter);
  const prefs = useStore((s) => s.prefs);

  return (
    <Screen>
      <div className="flex items-center justify-between pt-4">
        <Title>Perto de você</Title>
        <MeAvatar />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        <Chip active={filter === "todos"} onClick={() => setFilter("todos")}>
          Todos
        </Chip>
        <Chip active={filter === "hoje"} onClick={() => setFilter("hoje")}>
          Hoje
        </Chip>
        <Chip active={filter === "fds"} onClick={() => setFilter("fds")} className="text-[14px]">
          Fim de Semana
        </Chip>
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <Link
          href="/onboarding/valor"
          className="flex h-[33px] items-center rounded-[8px] border border-line bg-surface px-3 text-[15px] font-bold"
        >
          Valor: {priceSummary(prefs)} &gt;
        </Link>
        <Link
          href="/eventos/mapa"
          className="flex h-[34px] items-center gap-1.5 rounded-[8px] border border-line bg-surface px-2 text-[15px] font-bold"
        >
          <Earth className="size-6" /> Mapa de eventos
        </Link>
      </div>
      <ul className="mt-4 flex flex-col gap-2">
        {events.map((e) => (
          <li key={e.id}>
            <EventCard event={e} href={`/eventos/${e.id}`} />
          </li>
        ))}
      </ul>
      {events.length === 0 && (
        <div className="mt-10 text-center">
          <p className="text-[17px] font-bold">Nenhum evento encontrado.</p>
          <p className="mt-1 text-[15px]">
            Tente aumentar a{" "}
            <Link href="/onboarding/distancia" className="font-bold underline">
              distância
            </Link>{" "}
            ou o{" "}
            <Link href="/onboarding/valor" className="font-bold underline">
              valor
            </Link>
            .
          </p>
        </div>
      )}
    </Screen>
  );
}
