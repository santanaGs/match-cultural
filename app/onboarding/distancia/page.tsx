"use client";

import { useRouter } from "next/navigation";
import { Button, Card, RangeSlider, Title } from "@/components/ui";
import { DEFAULT_LOCATION } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function DistanciaPage() {
  const router = useRouter();
  const km = useStore((s) => s.prefs.maxDistanceKm);
  const location = useStore((s) => s.prefs.location) ?? DEFAULT_LOCATION;
  const onboarded = useStore((s) => s.prefs.onboarded);
  const setPrefs = useStore((s) => s.setPrefs);

  return (
    <main className="safe-top mx-auto flex min-h-dvh max-w-[430px] flex-col px-4 pb-8">
      <Title className="pt-12">Filtro de distância</Title>
      <p className="mt-1 text-[15px]">Até onde você topa ir para curti um evento?</p>
      <Card className="mt-5 flex h-[205px] flex-col p-4">
        <p className="text-[15px] font-bold leading-tight">
          Distância máxima:
          <br />
          Até {km} Km
        </p>
        <div className="my-auto">
          <RangeSlider label="Distância máxima em km" min={1} max={30} value={km} onChange={(v) => setPrefs({ maxDistanceKm: v })} />
        </div>
        <div className="flex justify-between text-[15px] font-bold">
          <span>1 Km</span>
          <span>30 Km</span>
        </div>
      </Card>
      <p className="mt-3 text-[15px] leading-snug">
        Vamos mostrar eventos até {km} Km de {location.label}.
      </p>
      <div className="mt-auto flex flex-col gap-3 pt-8">
        <Button onClick={() => router.push(onboarded ? "/perfil" : "/onboarding/valor")}>
          Continuar
        </Button>
        <Button variant="blue" onClick={() => router.push("/onboarding/localizacao")}>
          Mudar localização
        </Button>
      </div>
    </main>
  );
}
