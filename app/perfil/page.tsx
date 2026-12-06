"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { BadgeCheck } from "lucide-react";
import { Avatar, Screen } from "@/components/app";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui";
import { CATEGORIES } from "@/lib/data";
import { useStore } from "@/lib/store";

function Row({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex h-[49px] items-center justify-between gap-3 rounded-[8px] border border-line bg-surface px-6 text-[20px] font-bold"
    >
      <span className="truncate">{children}</span>
      <span aria-hidden>&gt;</span>
    </Link>
  );
}

export default function PerfilPage() {
  const router = useRouter();
  const user = useStore((s) => s.user);
  const likes = useStore((s) => s.prefs.likes);
  const logOut = useStore((s) => s.logOut);
  if (!user) return null;

  const divulgador = user.role === "divulgador";
  const liked = CATEGORIES.filter((c) => likes.includes(c.id));

  function sair() {
    logOut();
    router.replace("/login");
  }

  return (
    <Screen>
      <div className="flex items-center gap-4 pt-7">
        <Avatar name={user.name} size={71} ring={divulgador ? "green" : "blue"} />
        <div>
          <p className="text-[26px] font-extrabold leading-tight">Seu perfil</p>
          <p className="text-[24px] font-semibold leading-tight">{user.name}</p>
        </div>
      </div>

      <div className="mt-2 flex flex-wrap gap-1.5">
        {divulgador ? (
          <span className="inline-flex h-7 items-center gap-1.5 rounded-[6px] border border-ink bg-green px-3 text-[15px] font-bold text-white">
            <BadgeCheck className="size-4" /> Divulgador Verificado
          </span>
        ) : (
          liked.map((c) => (
            <span
              key={c.id}
              className="inline-flex h-7 min-w-[94px] items-center justify-center rounded-[6px] border border-ink bg-yellow px-3 text-[15px] font-bold"
            >
              {c.name}
            </span>
          ))
        )}
      </div>

      <div className="mt-4 flex flex-col gap-4">
        {divulgador ? (
          <>
            <Row href="/divulgar">Meus eventos</Row>
            <Row href="/divulgar/novo">Divulgar novo evento</Row>
            <Row href="/divulgar/avaliacoes">Avaliações dos eventos</Row>
          </>
        ) : (
          <>
            <Row href="/onboarding/gostos">Editar gostos</Row>
            <Row href="/onboarding/localizacao">Editar localização</Row>
            <Row href="/onboarding/valor">Filtro de valores</Row>
            <Row href="/meus-eventos">Meus eventos</Row>
          </>
        )}
        <ThemeToggle />
        <Link href="/escolha" className="text-center text-[15px] font-bold underline">
          Trocar modo ({divulgador ? "curtir eventos" : "divulgar eventos"})
        </Link>
      </div>

      <div className="mt-auto pt-10">
        <Button variant="red" onClick={sair}>
          Sair
        </Button>
      </div>
    </Screen>
  );
}
