"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { EventCard, EventNotFound, Screen, TopBar } from "@/components/app";
import { Button, Textarea, Title } from "@/components/ui";
import { useEvent, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function AvaliarPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const event = useEvent(id);
  const existing = useStore((s) => s.ratings[id]);
  const rate = useStore((s) => s.rate);
  const [score, setScore] = useState(existing?.score ?? 0);
  const [comment, setComment] = useState(existing?.comment ?? "");

  if (!event) return <EventNotFound />;

  function submit() {
    if (!score) return;
    rate(id, { score, comment: comment.trim() });
    router.push("/meus-eventos");
  }

  return (
    <Screen>
      <TopBar back="Meus eventos" backHref="/meus-eventos" />
      <Title>Como foi o evento ?</Title>
      <div className="mt-2">
        <EventCard
          event={event}
          subtitle={`${new Date(event.startsAt).toLocaleDateString("pt-BR")} - ${event.venue}`}
        />
      </div>
      <p id="nota" className="mt-5 text-[16px] font-bold">
        Sua nota, de 1 a 5
      </p>
      <div role="radiogroup" aria-labelledby="nota" className="mt-2 grid grid-cols-5 gap-1.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={score === n}
            onClick={() => setScore(n)}
            className={cn(
              "h-[52px] rounded-[8px] border font-display text-[32px] transition",
              n <= score ? "border-ink bg-yellow" : "border-line bg-surface",
            )}
          >
            {n}
          </button>
        ))}
      </div>
      <label htmlFor="comentario" className="mt-5 text-[16px] font-bold">
        Comentário (opcional)
      </label>
      <Textarea
        id="comentario"
        className="mt-2"
        rows={3}
        placeholder="Conte como foi"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <div className="mt-auto pt-8">
        <Button onClick={submit} disabled={!score}>
          Enviar avaliação
        </Button>
      </div>
    </Screen>
  );
}
