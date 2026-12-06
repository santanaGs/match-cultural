"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { LocateFixed, Search } from "lucide-react";
import { EventMap } from "@/components/map";
import { Button, Input, Title } from "@/components/ui";
import { DEFAULT_LOCATION, PLACES } from "@/lib/data";
import { useStore } from "@/lib/store";
import type { GeoPoint } from "@/lib/types";

export default function LocalizacaoPage() {
  const router = useRouter();
  const location = useStore((s) => s.prefs.location) ?? DEFAULT_LOCATION;
  const setPrefs = useStore((s) => s.setPrefs);
  const [query, setQuery] = useState(location.label);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const listId = useId();

  const matches = PLACES.filter((p) =>
    p.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  function choose(place: GeoPoint) {
    setPrefs({ location: place });
    setQuery(place.label);
    setOpen(false);
  }

  function useMyLocation() {
    if (!("geolocation" in navigator)) {
      setStatus("Seu navegador não permite localização.");
      return;
    }
    setStatus("Buscando sua localização…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const place = {
          label: "Minha localização",
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        choose(place);
        setStatus("");
      },
      () => setStatus("Não foi possível obter a localização. Busque por bairro."),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  return (
    <main className="safe-top mx-auto flex min-h-dvh max-w-[430px] flex-col px-4 pb-8">
      <Title className="pt-12">Sua localização</Title>
      <p className="mt-3 text-[15px] leading-snug">
        Usamos sua localização para mostrar eventos perto de você.
      </p>
      <div className="mt-5 h-[233px] overflow-hidden rounded-card border border-line">
        <EventMap center={location} you={location} interactive={false} className="size-full" />
      </div>
      <Button variant="blue" className="mt-3" onClick={useMyLocation}>
        <LocateFixed className="size-6" /> Usar minha localização
      </Button>
      {status && (
        <p role="status" className="mt-2 text-[14px] font-semibold">
          {status}
        </p>
      )}
      <label htmlFor="busca-local" className="mt-3 text-[15px] leading-snug">
        Busque eventos por cidade ou bairro.
      </label>
      <div className="relative mt-2">
        <Search className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <Input
          id="busca-local"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          autoComplete="off"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
        />
        {open && matches.length > 0 && (
          <ul
            id={listId}
            role="listbox"
            className="absolute inset-x-0 top-12 z-10 max-h-56 overflow-auto rounded-[8px] border border-line bg-surface shadow-lg"
          >
            {matches.map((p) => (
              <li key={p.label} role="option" aria-selected={p.label === location.label}>
                <button
                  type="button"
                  className="w-full px-3 py-2.5 text-left text-[15px] hover:bg-cream"
                  onClick={() => choose(p)}
                >
                  {p.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-auto pt-8">
        <Button onClick={() => router.push("/onboarding/distancia")}>Continuar</Button>
      </div>
    </main>
  );
}
