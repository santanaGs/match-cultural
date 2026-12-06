"use client";

import dynamic from "next/dynamic";

/** Leaflet touches `window` on import, so it is loaded only in the browser. */
export const EventMap = dynamic(() => import("./leaflet-map"), {
  ssr: false,
  loading: () => (
    <div className="grid size-full place-items-center bg-[#e9e2d0] text-[14px] font-semibold text-ink-soft">
      Carregando mapa…
    </div>
  ),
});

export type { MapPin } from "./leaflet-map";
