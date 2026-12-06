"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Screen } from "@/components/app";
import { Button, Field, Input, Segmented, Title } from "@/components/ui";
import { EVENT_TYPES } from "@/lib/data";
import { EMPTY_DRAFT, useStore } from "@/lib/store";
import type { CategoryId } from "@/lib/types";
import { WEEKDAYS_SHORT, cn } from "@/lib/utils";

/** Monday-first order as in the Figma (SEG … DOM) */
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];
const WEEKDAY_NAMES = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

export default function NovoEventoPage() {
  const router = useRouter();
  const draft = useStore((s) => s.draft);
  const setDraft = useStore((s) => s.setDraft);
  const [error, setError] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!draft.title.trim()) return setError("Dê um nome para o evento.");
    if (draft.recurring && draft.weekday === null) return setError("Escolha o dia da semana.");
    if (!draft.recurring && !draft.date) return setError("Escolha a data do evento.");
    if (!draft.time) return setError("Informe o horário.");
    if (!draft.itinerant && !draft.venue.trim()) return setError("Informe o local ou marque itinerante.");
    if (!draft.recurring) {
      const when = new Date(`${draft.date}T${draft.time}`);
      if (when.getTime() < Date.now()) return setError("A data precisa ser no futuro.");
    }
    setError("");
    router.push("/divulgar/novo/fotos");
  }

  return (
    <Screen>
      <form onSubmit={submit} className="flex flex-1 flex-col" noValidate>
        <Title className="pt-7">{draft.editingId ? "Editar Evento" : "Info do Evento"}</Title>
        {draft.editingId && (
          <button
            type="button"
            onClick={() => setDraft(EMPTY_DRAFT)}
            className="mt-1 self-start text-[14px] font-bold underline"
          >
            Cancelar edição
          </button>
        )}
        <Segmented<"unico" | "recorrente">
          className="mt-4"
          value={draft.recurring ? "recorrente" : "unico"}
          onChange={(v) => setDraft({ recurring: v === "recorrente" })}
          options={[
            { value: "unico", label: "Evento único" },
            { value: "recorrente", label: "Evento recorrente" },
          ]}
        />

        <Field label="Nome do evento" htmlFor="nome" className="mt-4">
          <Input
            id="nome"
            placeholder="Ex. : Sarau na praça"
            value={draft.title}
            onChange={(e) => setDraft({ title: e.target.value })}
          />
        </Field>

        <Field label="Tipo de evento" htmlFor="tipo" className="mt-4">
          <select
            id="tipo"
            value={draft.category}
            onChange={(e) => setDraft({ category: e.target.value as CategoryId })}
            className="h-11 w-full rounded-[8px] border border-line bg-surface px-2 text-[15px] outline-none focus:border-blue"
          >
            {EVENT_TYPES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>

        {draft.recurring ? (
          <div className="mt-3 rounded-card border border-line bg-surface p-3">
            <p id="dia" className="text-[16px] font-bold">
              Acontece toda semana em qual dia ?
            </p>
            <div role="radiogroup" aria-labelledby="dia" className="mt-2 grid grid-cols-5 gap-3">
              {WEEK_ORDER.map((d) => (
                <button
                  key={d}
                  type="button"
                  role="radio"
                  aria-checked={draft.weekday === d}
                  onClick={() => setDraft({ weekday: d })}
                  className={cn(
                    "flex h-[53px] flex-col overflow-hidden rounded-[8px] border text-[12px] font-bold",
                    draft.weekday === d ? "border-ink ring-2 ring-green" : "border-ink/20",
                  )}
                >
                  <span className={cn("h-3 w-full", draft.weekday === d ? "bg-green" : "bg-red")} />
                  <span className={cn("grid flex-1 place-items-center", draft.weekday === d ? "bg-green/15" : "bg-surface")}>
                    {WEEKDAYS_SHORT[d]}
                  </span>
                </button>
              ))}
            </div>
            <label htmlFor="hora-rec" className="mt-3 block text-[16px] font-bold">
              Horário
            </label>
            <Input
              id="hora-rec"
              type="time"
              className="mt-1 h-[31px]"
              value={draft.time}
              onChange={(e) => setDraft({ time: e.target.value })}
            />
            <p className="mt-1 text-[13px]">
              O evento será repetido toda{" "}
              {draft.weekday !== null ? WEEKDAY_NAMES[draft.weekday] : "semana"}, sem precisar
              cadastrar de novo
            </p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Field label="Data" htmlFor="data">
              <Input
                id="data"
                type="date"
                value={draft.date}
                onChange={(e) => setDraft({ date: e.target.value })}
              />
            </Field>
            <Field label="Horário" htmlFor="hora">
              <Input
                id="hora"
                type="time"
                value={draft.time}
                onChange={(e) => setDraft({ time: e.target.value })}
              />
            </Field>
          </div>
        )}

        <Field label="Local" htmlFor="local" className="mt-4">
          <Input
            id="local"
            placeholder="Endereço ou ponto de referência"
            value={draft.venue}
            disabled={draft.itinerant}
            onChange={(e) => setDraft({ venue: e.target.value })}
          />
        </Field>
        <label className="mt-2 flex items-center gap-2 text-[16px] font-bold">
          <input
            type="checkbox"
            className="size-[27px] rounded-[6px] accent-green"
            checked={draft.itinerant}
            onChange={(e) => setDraft({ itinerant: e.target.checked })}
          />
          Local itinerante, sem endereço fixo
        </label>

        {error && (
          <p role="alert" className="mt-3 text-[14px] font-bold text-red">
            {error}
          </p>
        )}
        <div className="mt-auto pt-8">
          <Button type="submit">Continuar</Button>
        </div>
      </form>
    </Screen>
  );
}
