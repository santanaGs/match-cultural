"use client";

import Link from "next/link";
import { MeAvatar, Screen } from "@/components/app";
import { Title } from "@/components/ui";
import { useStore } from "@/lib/store";
import { clockLabel } from "@/lib/utils";

export default function MensagensPage() {
  const role = useStore((s) => s.user?.role);
  const conversations = useStore((s) => s.conversations).filter(
    (c) => c.perspective === role,
  );
  const sorted = [...conversations].sort((a, b) => {
    const la = a.messages.at(-1)?.at ?? "";
    const lb = b.messages.at(-1)?.at ?? "";
    return lb.localeCompare(la);
  });
  const accent = role === "divulgador" ? "bg-blue" : "bg-blue";

  return (
    <Screen>
      <div className="flex justify-end pt-4">
        <MeAvatar />
      </div>
      <Title>Mensagens</Title>
      <p className="mt-1 text-[15px] leading-snug">
        {role === "divulgador"
          ? "Responda ao público interessado nos seus eventos."
          : "Converse com quem divulga os eventos."}
      </p>
      <ul className="mt-2 flex flex-col gap-4">
        {sorted.map((c) => {
          const last = c.messages.at(-1);
          return (
            <li key={c.id}>
              <Link
                href={`/mensagens/${c.id}`}
                className="flex items-center gap-4 rounded-card border border-line bg-surface px-2.5 py-3"
              >
                <span
                  className={`grid size-[47px] shrink-0 place-items-center rounded-full font-display text-[24px] text-white ${accent}`}
                  aria-hidden
                >
                  {c.contactName[0]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-[15px] font-extrabold">{c.inboxTitle}</span>
                    <span className="shrink-0 text-[15px] font-semibold">
                      {last ? clockLabel(last.at) : ""}
                    </span>
                  </span>
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-[15px]">
                      {last ? last.text : "Comece a conversa"}
                    </span>
                    {c.unread > 0 && (
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-red text-[11px] font-bold text-white">
                        {c.unread}
                      </span>
                    )}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      {sorted.length === 0 && (
        <p className="mt-6 text-center text-[15px]">Nenhuma conversa ainda.</p>
      )}
    </Screen>
  );
}
