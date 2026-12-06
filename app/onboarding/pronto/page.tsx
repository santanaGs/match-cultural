"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PartyPopper } from "lucide-react";
import { OnboardingHeader } from "@/components/onboarding-header";
import { Button } from "@/components/ui";
import { CATEGORIES } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function ProntoPage() {
  const router = useRouter();
  const likes = useStore((s) => s.prefs.likes);
  const onboarded = useStore((s) => s.prefs.onboarded);
  const liked = CATEGORIES.filter((c) => likes.includes(c.id));

  return (
    <main className="safe-top mx-auto flex min-h-dvh max-w-[430px] flex-col px-4 pb-8">
      <OnboardingHeader step={5} total={5} />
      <h1 className="mt-4 text-[28px] font-extrabold">Perfil Montado !</h1>
      <div className="relative mt-3 flex h-[min(509px,58dvh)] flex-col overflow-hidden rounded-[14px] border border-ink/20 bg-[linear-gradient(160deg,#05aeef_0%,#0fa04b_60%,#0a4f27_100%)] text-white shadow-lg">
        <div className="grid flex-1 place-items-center">
          <PartyPopper className="size-32 text-yellow" strokeWidth={1.4} />
        </div>
        <div className="flex flex-wrap gap-2 px-3">
          {liked.length ? (
            liked.map((c) => (
              <span key={c.id} className="rounded-[6px] border border-ink bg-yellow px-3 py-1 text-[15px] font-bold text-on-accent">
                {c.name}
              </span>
            ))
          ) : (
            <span className="rounded-[6px] border border-ink bg-surface px-3 py-1 text-[15px] font-bold text-ink">
              Vamos te mostrar de tudo um pouco
            </span>
          )}
        </div>
        <p className="p-3 pb-5 font-display text-[30px] leading-tight">
          Perfil Montado !<br />
          <span className="font-sans text-[18px] font-semibold">Agora vamos te localizar.</span>
        </p>
      </div>
      <div className="mt-6 px-[22px]">
        <Button onClick={() => router.push(onboarded ? "/perfil" : "/onboarding/localizacao")}>
          Continuar
        </Button>
      </div>
      {liked.length === 0 && (
        <Link href="/onboarding/gostos" className="mt-4 text-center text-[15px] font-bold underline">
          Refazer escolha de gostos
        </Link>
      )}
    </main>
  );
}
