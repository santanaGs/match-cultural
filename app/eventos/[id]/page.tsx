"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Send } from "lucide-react";
import { EventNotFound, EventTags, Screen, TopBar } from "@/components/app";
import { CategoryArt } from "@/components/category-art";
import { Button, ButtonLink, Card } from "@/components/ui";
import { useEvent, useStore } from "@/lib/store";
import { fullDate, isToday, priceLabel, shareEvent, whenLabel } from "@/lib/utils";

export default function EventoPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const event = useEvent(id);
  const role = useStore((s) => s.user?.role);
  const attending = useStore((s) => s.attending.includes(id));
  const toggleAttend = useStore((s) => s.toggleAttend);
  const countView = useStore((s) => s.countView);
  const countShare = useStore((s) => s.countShare);
  const openConversationFor = useStore((s) => s.openConversationFor);
  const [slide, setSlide] = useState(0);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (id && role === "publico") countView(id);
  }, [id, role, countView]);

  if (!event) return <EventNotFound />;

  const photos = event.photos?.length ? event.photos : [undefined];
  const backHref = role === "divulgador" ? "/divulgar" : "/eventos";

  async function share() {
    if (!event) return;
    const r = await shareEvent(event);
    if (r !== "cancelled") countShare(event.id);
    if (r === "copied") setNotice("Link copiado!");
  }

  function confirm() {
    toggleAttend(id, true);
    router.push(`/eventos/${id}/confirmado`);
  }

  function talk() {
    if (!event) return;
    const convId = openConversationFor(event);
    router.push(`/mensagens/${convId}`);
  }

  return (
    <Screen>
      <TopBar />
      <div className="flex items-center justify-between">
        <Link href={backHref} className="text-[14px] font-bold underline underline-offset-2">
          &lt; {role === "divulgador" ? "Meus eventos" : "Eventos"}
        </Link>
        {role === "publico" && (
          <Link href={`/eventos/${id}/denunciar`} className="text-[14px] font-bold text-red underline underline-offset-2">
            Denunciar Evento
          </Link>
        )}
      </div>

      <div className="relative mt-3 h-[180px] overflow-hidden rounded-card border border-line">
        <CategoryArt category={event.category} photo={photos[slide]} className="size-full" />
        {photos.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Foto anterior"
              onClick={() => setSlide((s) => (s - 1 + photos.length) % photos.length)}
              className="absolute left-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-on-accent"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Próxima foto"
              onClick={() => setSlide((s) => (s + 1) % photos.length)}
              className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-on-accent"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>

      <div className="mt-2">
        <EventTags event={event} verifiedCompact={false} />
      </div>
      <h1 className="mt-3 text-[26px] font-extrabold leading-tight">{event.title}</h1>

      <Card className="mt-3 p-3 text-[15px] leading-relaxed">
        <p>
          <b>Data:</b> {fullDate(event.startsAt)}
          {isToday(event.startsAt) ? " (Hoje)" : ""} · {whenLabel(event.startsAt).split(", ")[1]}
          {event.weekday !== undefined ? " · toda semana" : ""}
        </p>
        <p>
          <b>Local:</b> {event.venue}
        </p>
        <p>
          <b>Valor:</b> {priceLabel(event.price)}
        </p>
        <p>
          <b>Como participar:</b> Confirma presença no nosso App
        </p>
        <p>
          <b>Divulgado por:</b> {event.organizerName}
        </p>
        {event.description && <p className="mt-1 text-ink-soft">{event.description}</p>}
      </Card>

      {role === "publico" && (
        <>
          <div className="mt-2 flex gap-3">
            <ButtonLink
              href={`/eventos/${id}/como-chegar`}
              variant="white"
              className="flex-[184] font-sans text-[20px] font-extrabold"
            >
              Como chegar
            </ButtonLink>
            <Button
              variant="white"
              onClick={talk}
              className="flex-[164] font-sans text-[15px] font-extrabold leading-tight"
            >
              Falar com
              <br />
              Divulgador
            </Button>
          </div>
          <div className="mt-6 flex flex-col gap-2">
            {attending ? (
              <Button variant="white" onClick={() => toggleAttend(id, false)}>
                Cancelar presença
              </Button>
            ) : (
              <Button onClick={confirm}>Confirma Presença</Button>
            )}
            <Button variant="peach" onClick={share}>
              Compartilha evento <Send className="size-7" fill="currentColor" />
            </Button>
          </div>
        </>
      )}
      {role === "divulgador" && (
        <Button variant="peach" className="mt-6" onClick={share}>
          Compartilha evento <Send className="size-7" fill="currentColor" />
        </Button>
      )}
      {notice && (
        <p role="status" className="mt-2 text-center text-[14px] font-bold">
          {notice}
        </p>
      )}
    </Screen>
  );
}
