"use client";

import Link from "next/link";
import { useState } from "react";
import { ClipboardList } from "lucide-react";
import { EventCard, MeAvatar, Screen } from "@/components/app";
import { EventMap } from "@/components/map";
import { ButtonLink, Title } from "@/components/ui";
import { DEFAULT_LOCATION } from "@/lib/data";
import { useFeed } from "@/lib/feed";
import { useStore } from "@/lib/store";

export default function MapaPage() {
  const events = useFeed();
  const location = useStore((s) => s.prefs.location) ?? DEFAULT_LOCATION;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = events.find((e) => e.id === selectedId) ?? events[0];

  return (
    <Screen>
      <div className="flex justify-end pt-4">
        <MeAvatar />
      </div>
      <div className="flex items-end justify-between">
        <Title>Mapa de eventos</Title>
        <Link
          href="/eventos"
          className="flex h-[33px] items-center gap-2 rounded-[8px] border border-line bg-surface px-4 text-[14px] font-bold"
        >
          <ClipboardList className="size-6" /> Lista
        </Link>
      </div>
      <div className="mt-2 h-[384px] overflow-hidden rounded-card border border-line">
        <EventMap
          center={location}
          you={location}
          className="size-full"
          pins={events.map((e) => ({
            id: e.id,
            lat: e.lat,
            lng: e.lng,
            color: e.price === 0 ? "#0fa04b" : "#ff6a1a",
            label: e.title,
            active: e.id === selected?.id,
          }))}
          onPinClick={setSelectedId}
        />
      </div>
      <div className="mt-3 flex items-center gap-6 px-3 text-[14px] font-bold">
        <span className="flex items-center gap-2">
          <span className="size-4 rounded-full border border-ink bg-green" /> Gratuito
        </span>
        <span className="flex items-center gap-2">
          <span className="size-4 rounded-full border border-ink bg-orange" /> Pago
        </span>
      </div>
      {selected ? (
        <div className="mt-4">
          <EventCard
            event={selected}
            footer={
              <ButtonLink
                href={`/eventos/${selected.id}`}
                variant="blue"
                className="h-7 font-sans text-[15px] font-bold text-ink"
              >
                Ver detalhes
              </ButtonLink>
            }
          />
        </div>
      ) : (
        <p className="mt-6 text-center text-[15px] font-semibold">
          Nenhum evento no raio escolhido.
        </p>
      )}
    </Screen>
  );
}
