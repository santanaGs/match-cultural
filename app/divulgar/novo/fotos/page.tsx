"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Screen } from "@/components/app";
import { Button, Card, Field, Input, Segmented, Textarea, Title } from "@/components/ui";
import { DEFAULT_LOCATION, nextWeekday } from "@/lib/data";
import { uid, useAllEvents, useStore } from "@/lib/store";
import type { CultureEvent } from "@/lib/types";
import { fileToDataUrl } from "@/lib/utils";

function FotosValorForm() {
  const router = useRouter();
  const draft = useStore((s) => s.draft);
  const user = useStore((s) => s.user);
  const home = useStore((s) => s.prefs.location) ?? DEFAULT_LOCATION;
  const publishEvent = useStore((s) => s.publishEvent);
  const all = useAllEvents();
  const editing = all.find((e) => e.id === draft.editingId);

  const [photos, setPhotos] = useState<string[]>(editing?.photos ?? []);
  const [paid, setPaid] = useState(editing ? editing.price > 0 : false);
  const [price, setPrice] = useState(editing && editing.price > 0 ? String(editing.price) : "");
  const [description, setDescription] = useState(editing?.description ?? "");
  const [fileLabel, setFileLabel] = useState("Nenhum arquivo escolhido");
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const publishing = useRef(false);

  // Without the first step filled in, send the user back to it
  // (but not right after publishing, which clears the draft).
  useEffect(() => {
    if (!draft.title && !publishing.current) router.replace("/divulgar/novo");
  }, [draft.title, router]);

  // The page stays mounted (hidden) after navigation; re-arm the guard when it hides.
  useEffect(() => () => void (publishing.current = false), []);

  async function addFiles(files: FileList | null) {
    if (!files?.length) return;
    const picked = Array.from(files).slice(0, 3 - photos.length);
    setFileLabel(`${files.length} arquivo(s) escolhido(s)`);
    const urls = await Promise.all(picked.map((f) => fileToDataUrl(f)));
    setPhotos((p) => [...p, ...urls].slice(0, 3));
  }

  function publish() {
    const value = paid ? Number(price.replace(",", ".")) : 0;
    if (paid && (!value || value <= 0)) return setError("Informe o valor do ingresso.");
    setError("");

    const startsAt =
      draft.recurring && draft.weekday !== null
        ? (() => {
            const [h, m] = draft.time.split(":").map(Number);
            const d = new Date(nextWeekday(draft.weekday, h));
            d.setMinutes(m || 0);
            return d.toISOString();
          })()
        : new Date(`${draft.date}T${draft.time}`).toISOString();

    // Mock geocoding: place the event close to the organizer's reference location.
    const jitter = () => (Math.random() - 0.5) * 0.03;
    const event: CultureEvent = {
      id: uid("evt"),
      title: draft.title.trim(),
      category: draft.category,
      organizerType: "Divulgador",
      organizerName: user?.name ?? "Divulgador",
      venue: draft.itinerant ? "Local itinerante" : draft.venue.trim(),
      lat: editing?.lat ?? home.lat + jitter(),
      lng: editing?.lng ?? home.lng + jitter(),
      startsAt,
      price: Math.round(value * 100) / 100,
      verified: false,
      description: description.trim(),
      weekday: draft.recurring && draft.weekday !== null ? draft.weekday : undefined,
      itinerant: draft.itinerant,
      photos,
      ownerEmail: user?.email,
      metrics: editing?.metrics ?? { views: 0, confirmed: 0, shares: 0 },
    };
    publishing.current = true;
    router.replace(`/divulgar/publicado/${event.id}`);
    publishEvent(event);
    setPhotos([]);
    setPaid(false);
    setPrice("");
    setDescription("");
    setFileLabel("Nenhum arquivo escolhido");
  }

  return (
    <Screen>
      <div className="pt-12">
        <Link href="/divulgar/novo" className="text-[14px] font-bold underline underline-offset-2">
          Info do evento
        </Link>
      </div>
      <Title className="mt-3">Fotos e valor</Title>

      <Card className="mt-2 p-3">
        <p className="text-[16px] font-bold">Fotos do local</p>
        <p className="mt-1 text-[14px] leading-snug">
          Fotos ajudam o público a reconhecer o lugar. Escolha ou cole imagens aqui
        </p>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="h-[26px] shrink-0 rounded-[6px] border border-ink/60 bg-green px-3 text-[14px] font-bold text-white"
          >
            Escolher arquivos
          </button>
          <span className="text-[14px] leading-tight">{fileLabel}</span>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => addFiles(e.target.files)}
          />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) =>
            photos[i] ? (
              <div key={i} className="relative aspect-[87/94] overflow-hidden rounded-[8px] border border-ink/60">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photos[i]} alt={`Foto ${i + 1}`} className="size-full object-cover" />
                <button
                  type="button"
                  aria-label={`Remover foto ${i + 1}`}
                  onClick={() => setPhotos((p) => p.filter((_, j) => j !== i))}
                  className="absolute right-1 top-1 grid size-6 place-items-center rounded-full bg-white/90 text-on-accent"
                >
                  <X className="size-4" />
                </button>
              </div>
            ) : (
              <button
                key={i}
                type="button"
                onClick={() => fileRef.current?.click()}
                className="grid aspect-[87/94] place-items-center rounded-[8px] border border-ink/60 bg-green-soft text-[15px] font-bold"
              >
                Foto {i + 1}
              </button>
            ),
          )}
        </div>
      </Card>

      <p className="mt-4 text-[16px] font-bold">Valor do evento</p>
      <Segmented<"gratuito" | "pago">
        className="mt-1.5"
        value={paid ? "pago" : "gratuito"}
        onChange={(v) => setPaid(v === "pago")}
        options={[
          { value: "gratuito", label: "Gratuito" },
          { value: "pago", label: "Pago" },
        ]}
      />
      {paid && (
        <Field label="Valor do ingresso (R$)" htmlFor="preco" className="mt-3">
          <Input
            id="preco"
            inputMode="decimal"
            placeholder="Ex. : 20"
            value={price}
            onChange={(e) => setPrice(e.target.value.replace(/[^\d,.]/g, ""))}
          />
        </Field>
      )}
      <Field label="Descrição" htmlFor="descricao" className="mt-3">
        <Textarea
          id="descricao"
          rows={2}
          placeholder="Conte como é o evento"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </Field>

      {error && (
        <p role="alert" className="mt-3 text-[14px] font-bold text-red">
          {error}
        </p>
      )}
      <div className="mt-auto pt-8">
        <Button onClick={publish}>{editing ? "Salvar alterações" : "Publicar evento"}</Button>
      </div>
    </Screen>
  );
}

/** Keyed by the event being edited so the form re-initialises for each one. */
export default function FotosValorPage() {
  const key = useStore((s) => s.draft.editingId ?? "novo");
  return <FotosValorForm key={key} />;
}
