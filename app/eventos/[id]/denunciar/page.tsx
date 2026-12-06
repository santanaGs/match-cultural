"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { EventNotFound, Screen, TopBar } from "@/components/app";
import { Button, Input, Title } from "@/components/ui";
import { useEvent, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const REASONS = [
  "Evento falso ou enganoso",
  "Informações erradas",
  "Conteúdo ofensivo",
  "Evento duplicado",
  "Outro motivo",
];

export default function DenunciarPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const event = useEvent(id);
  const report = useStore((s) => s.report);
  const [reason, setReason] = useState<string | null>(null);
  const [details, setDetails] = useState("");
  const [sent, setSent] = useState(false);

  if (!event) return <EventNotFound />;

  function submit() {
    if (!reason) return;
    report(id, reason, details);
    setSent(true);
    setTimeout(() => router.push(`/eventos/${id}`), 1600);
  }

  return (
    <Screen>
      <TopBar back="Detalhes" backHref={`/eventos/${id}`} />
      <Title>Denunciar evento</Title>
      <p className="mt-3 text-[15px] leading-snug">
        <b>{event.title}.</b> Conte o que está errado e nossa equipe vai analisar.
      </p>
      <div role="radiogroup" aria-label="Motivo da denúncia" className="mt-2 flex flex-col gap-2">
        {REASONS.map((r) => (
          <button
            key={r}
            type="button"
            role="radio"
            aria-checked={reason === r}
            onClick={() => setReason(r)}
            className={cn(
              "h-12 rounded-[8px] border px-2.5 text-left text-[18px] font-bold transition",
              reason === r ? "border-red bg-red text-white" : "border-line bg-surface",
            )}
          >
            {r}
          </button>
        ))}
      </div>
      <label htmlFor="detalhes" className="mt-4 text-[15px] font-bold">
        Detalhes (opcional)
      </label>
      <Input
        id="detalhes"
        className="mt-2"
        placeholder="Explique em poucas palavras"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
      />
      <div className="mt-auto pt-8">
        {sent ? (
          <p role="status" className="text-center text-[16px] font-bold">
            Denúncia enviada. Obrigado por ajudar!
          </p>
        ) : (
          <Button variant="red" onClick={submit} disabled={!reason}>
            Enviar denúncia
          </Button>
        )}
      </div>
    </Screen>
  );
}
