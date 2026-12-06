"use client";

import { useRouter } from "next/navigation";
import {
  Drama,
  Drum,
  GlassWater,
  Guitar,
  Mic,
  Music,
  PartyPopper,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui";
import { useStore } from "@/lib/store";
import type { Role } from "@/lib/types";

const TILES: Array<[LucideIcon, string, string]> = [
  [Music, "#ffc20e", "#e30613"],
  [Drama, "#e30613", "#2b1a0e"],
  [Drum, "#0fa04b", "#2b1a0e"],
  [Guitar, "#ff6a1a", "#2b1a0e"],
  [GlassWater, "#05aeef", "#0fa04b"],
  [PartyPopper, "#3a1f0e", "#ffc20e"],
  [Mic, "#e30613", "#2b1a0e"],
];

function Strip({ reverse }: { reverse?: boolean }) {
  const tiles = reverse ? [...TILES].reverse() : TILES;
  return (
    <div className="grid grid-cols-7" aria-hidden>
      {tiles.map(([Icon, bg, fg], i) => (
        <div key={i} className="grid aspect-square place-items-center" style={{ background: bg }}>
          <Icon className="size-8" style={{ color: fg }} strokeWidth={2} />
        </div>
      ))}
    </div>
  );
}

export default function EscolhaPage() {
  const router = useRouter();
  const setRole = useStore((s) => s.setRole);
  const onboarded = useStore((s) => s.prefs.onboarded);

  function pick(role: Role) {
    setRole(role);
    if (role === "divulgador") router.replace("/divulgar");
    else router.replace(onboarded ? "/eventos" : "/onboarding/gostos");
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-[430px] flex-col">
      <Strip />
      <main className="flex flex-1 flex-col items-center justify-center gap-10 px-11">
        <h1 className="text-center text-[24px] font-bold leading-snug">
          Como você quer usar o<br />Match Cultural ?
        </h1>
        <div className="flex w-full flex-col gap-4">
          <Button variant="blue" onClick={() => pick("publico")}>
            Curtir Eventos
          </Button>
          <Button variant="green" onClick={() => pick("divulgador")}>
            Divulgar Eventos
          </Button>
        </div>
      </main>
      <Strip reverse />
    </div>
  );
}
