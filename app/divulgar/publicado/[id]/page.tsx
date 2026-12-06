"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Send } from "lucide-react";
import { EventCard, EventNotFound, Screen, SuccessCheck, TopBar } from "@/components/app";
import { Button, ButtonLink } from "@/components/ui";
import { useEvent, useStore } from "@/lib/store";
import { shareEvent, whenLabel } from "@/lib/utils";

export default function PublicadoPage() {
  const { id } = useParams<{ id: string }>();
  const event = useEvent(id);
  const countShare = useStore((s) => s.countShare);
  const [notice, setNotice] = useState("");

  if (!event) return <EventNotFound />;

  async function share() {
    if (!event) return;
    const r = await shareEvent(event);
    if (r !== "cancelled") countShare(event.id);
    if (r === "copied") setNotice("Link copiado!");
  }

  return (
    <Screen nav={false}>
      <TopBar />
      <div className="mt-2">
        <SuccessCheck />
      </div>
      <h1 className="mt-8 text-center text-[28px] font-extrabold">Evento publicado !</h1>
      <p className="mt-1 text-center text-[15px] leading-snug">
        Ele já aparece para quem tem interesse e está por perto. O selo “Evento Confirmado” chega
        depois da nossa verificação
      </p>
      <div className="mt-8">
        <EventCard
          event={{ ...event, verified: false }}
          href={`/eventos/${event.id}`}
          subtitle={`${whenLabel(event.startsAt)} - ${event.venue}`}
        />
      </div>
      <div className="mt-auto flex flex-col gap-3 pt-8">
        <ButtonLink href="/divulgar">Ver meus eventos</ButtonLink>
        <Button variant="peach" onClick={share}>
          Compartilha evento <Send className="size-7" fill="currentColor" />
        </Button>
      </div>
      {notice && (
        <p role="status" className="mt-2 text-center text-[14px] font-bold">
          {notice}
        </p>
      )}
    </Screen>
  );
}
