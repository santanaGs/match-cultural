"use client";

import { useParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Screen, TopBar } from "@/components/app";
import { Input, Title } from "@/components/ui";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function ChatPage() {
  const { id } = useParams<{ id: string }>();
  const conversation = useStore((s) => s.conversations.find((c) => c.id === id));
  const role = useStore((s) => s.user?.role);
  const sendMessage = useStore((s) => s.sendMessage);
  const markRead = useStore((s) => s.markRead);
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (conversation?.unread) markRead(id);
  }, [conversation?.unread, id, markRead]);

  const count = conversation?.messages.length ?? 0;
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [count]);

  if (!conversation || conversation.perspective !== role) {
    return (
      <Screen>
        <TopBar back="Mensagens" backHref="/mensagens" />
        <p className="mt-10 text-center text-[17px] font-bold">Conversa não encontrada.</p>
      </Screen>
    );
  }

  const [eventName, ...rest] = conversation.contactSubtitle.split(" - ");
  const mine = role === "divulgador" ? "bg-green text-white" : "bg-blue text-on-accent";

  function submit(e: FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    sendMessage(id, value);
    setText("");
  }

  return (
    <Screen>
      <TopBar back="Mensagens" backHref="/mensagens" />
      <Title>{conversation.contactName}</Title>
      <p className="mt-1 text-[15px] leading-snug">
        {rest.length ? (
          <>
            <b>{eventName} -</b> {rest.join(" - ")}
          </>
        ) : (
          conversation.contactSubtitle
        )}
      </p>

      <div className="mt-auto flex flex-col gap-3 pt-6" aria-live="polite">
        {conversation.messages.map((m) => (
          <p
            key={m.id}
            className={cn(
              "max-w-[85%] rounded-[8px] border px-3.5 py-3 text-[15px] leading-snug",
              m.from === "me"
                ? cn("self-end border-ink/60", mine)
                : "self-start border-line bg-surface",
            )}
          >
            {m.text}
          </p>
        ))}
        <div ref={endRef} />
      </div>

      <form onSubmit={submit} className="mt-4 flex gap-1.5">
        <Input
          aria-label="Escreva sua mensagem"
          placeholder="Escreva sua mensagem"
          className="h-[49px] px-4"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          className={cn(
            "h-[49px] shrink-0 rounded-[8px] border border-ink px-4 text-[15px] font-semibold",
            role === "divulgador" ? "bg-green text-on-accent" : "bg-blue text-on-accent",
          )}
        >
          Enviar
        </button>
      </form>
    </Screen>
  );
}
