"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Bus, Car, Footprints, MapPinned } from "lucide-react";
import { EventNotFound, Screen, TopBar } from "@/components/app";
import { EventMap } from "@/components/map";
import { ButtonLink, Card, Chip, Title } from "@/components/ui";
import { DEFAULT_LOCATION } from "@/lib/data";
import { useEvent, useStore } from "@/lib/store";
import { distanceKm, kmLabel } from "@/lib/utils";

type Mode = "walking" | "driving" | "transit";

const MODES: Record<Mode, { label: string; speedKmh: number; verb: string }> = {
  walking: { label: "A pé", speedKmh: 5, verb: "a pé" },
  driving: { label: "Carro", speedKmh: 22, verb: "de carro" },
  transit: { label: "Transporte", speedKmh: 14, verb: "de transporte" },
};

function duration(km: number, speed: number) {
  // Street routes are ~30% longer than a straight line.
  const min = Math.max(1, Math.round(((km * 1.3) / speed) * 60));
  return min < 60 ? `${min} min` : `${Math.floor(min / 60)}h${String(min % 60).padStart(2, "0")}`;
}

export default function ComoChegarPage() {
  const { id } = useParams<{ id: string }>();
  const event = useEvent(id);
  const from = useStore((s) => s.prefs.location) ?? DEFAULT_LOCATION;
  const [mode, setMode] = useState<Mode>("walking");

  if (!event) return <EventNotFound />;

  const km = distanceKm(from, event);
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${from.lat},${from.lng}&destination=${event.lat},${event.lng}&travelmode=${mode}`;

  return (
    <Screen>
      <TopBar back="Detalhes" backHref={`/eventos/${id}`} />
      <Title>Como chegar</Title>
      <div className="mt-2 h-[180px] overflow-hidden rounded-card border border-line">
        <EventMap
          center={event}
          you={from}
          route
          className="size-full"
          pins={[{ id: event.id, lat: event.lat, lng: event.lng, color: "#e30613", label: event.venue }]}
        />
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2.5">
        <Chip active={mode === "walking"} onClick={() => setMode("walking")}>
          <Footprints className="size-5" /> A pé
        </Chip>
        <Chip active={mode === "driving"} onClick={() => setMode("driving")}>
          <Car className="size-5" /> Carro
        </Chip>
        <Chip active={mode === "transit"} onClick={() => setMode("transit")} className="px-1 text-[14px]">
          <Bus className="size-5" /> Transporte
        </Chip>
      </div>
      <Card className="mt-4 px-3 py-2.5 text-[15px] leading-snug">
        <p className="font-bold">
          {duration(km, MODES[mode].speedKmh)} {MODES[mode].verb} - {kmLabel(km)}
        </p>
        <p>{event.venue}, a partir da sua localização</p>
      </Card>
      <div className="mt-auto flex flex-col gap-2 pt-8">
        <ButtonLink href={`/eventos/${id}`} variant="white">
          Voltar aos detalhes
        </ButtonLink>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[8px] border border-blue bg-blue font-display text-[22px] text-white"
        >
          Abrir no Maps <MapPinned className="size-7" />
        </a>
      </div>
    </Screen>
  );
}
