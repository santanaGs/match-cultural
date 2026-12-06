"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Send } from "lucide-react";
import { EventCard, EventNotFound, Screen, SuccessCheck, TopBar } from "@/components/app";
import { Button, ButtonLink } from "@/components/ui";
import { useEvent, useStore } from "@/lib/store";
import { shareEvent } from "@/lib/utils";

export default function ConfirmadoPage() {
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
    <Screen>
      <TopBar />
      <div className="mt-2">
        <SuccessCheck />
      </div>
      <h1 className="mt-8 text-center text-[28px] font-extrabold">Presença confirmada !</h1>
      <p className="mt-1 text-center text-[19px] leading-snug">
        Vamos lembrar você <b>1 dia antes</b>
        <br />e no <b>dia do evento</b>
      </p>
      <div className="mt-8">
        <EventCard event={event} href={`/eventos/${event.id}`} />
      </div>
      <div className="mt-3 flex flex-col gap-3">
        <ButtonLink href="/meus-eventos" variant="blue">
          Ver meus eventos
        </ButtonLink>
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
