"use client";

import { useRouter } from "next/navigation";
import { Undo2 } from "lucide-react";
import { Button, Card, RangeSlider, Segmented, Title } from "@/components/ui";
import { useStore } from "@/lib/store";
import type { PriceMode } from "@/lib/types";

function summary(mode: PriceMode, max: number) {
  if (mode === "gratis") return "Só eventos gratuitos.";
  if (mode === "qualquer") return "Eventos gratuitos e pagos, de qualquer valor.";
  return `Eventos Gratuitos e pagos até R$ ${max}.`;
}

export default function ValorPage() {
  const router = useRouter();
  const prefs = useStore((s) => s.prefs);
  const setPrefs = useStore((s) => s.setPrefs);

  function done() {
    setPrefs({ onboarded: true });
    router.replace("/eventos");
  }

  return (
    <main className="safe-top mx-auto flex min-h-dvh max-w-[430px] flex-col px-4 pb-8">
      <Title className="pt-12">Quanto você quer pagar ?</Title>
      <p className="mt-3 text-[15px] leading-snug">
        Escolha o valor que cabe no seu bolso. Você pode mudar quando quiser.
      </p>
      <Segmented<PriceMode>
        className="mt-4"
        itemClassName="whitespace-nowrap px-1 text-[length:clamp(13px,3.9vw,16px)]"
        value={prefs.priceMode}
        onChange={(v) => setPrefs({ priceMode: v })}
        options={[
          { value: "gratis", label: "Só gratuitos" },
          { value: "ate", label: "Até um valor" },
          { value: "qualquer", label: "Qualquer valor" },
        ]}
      />
      <Card
        className="mt-3 flex h-[212px] flex-col p-4 aria-disabled:opacity-50"
        aria-disabled={prefs.priceMode !== "ate"}
      >
        <p className="text-[15px] font-bold leading-tight">
          Valor máximo:
          <br />
          R$ {prefs.maxPrice}
        </p>
        <div className="my-auto">
          <RangeSlider
            label="Valor máximo em reais"
            min={5}
            max={100}
            step={5}
            value={prefs.maxPrice}
            onChange={(v) => setPrefs({ maxPrice: v, priceMode: "ate" })}
          />
        </div>
        <div className="flex justify-between text-[15px] font-bold">
          <span>R$ 5</span>
          <span>R$ 100</span>
        </div>
      </Card>
      <Card className="mt-2 px-3 py-2.5 text-[15px] leading-snug">
        <b>Resumo:</b> {summary(prefs.priceMode, prefs.maxPrice)}
      </Card>
      <div className="mt-auto flex flex-col gap-2 pt-8">
        <Button onClick={done}>Ver eventos</Button>
        <Button variant="white" onClick={() => router.back()}>
          <Undo2 className="size-6" /> Voltar
        </Button>
      </div>
    </main>
  );
}
