import { twMerge } from "tailwind-merge";
import type { CultureEvent, GeoPoint, Preferences } from "./types";

/** Join class names; later Tailwind classes override conflicting earlier ones. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return twMerge(classes.filter(Boolean).join(" "));
}

const WEEKDAYS_SHORT = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
const WEEKDAYS_TITLE = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export { WEEKDAYS_SHORT };

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isToday(iso: string) {
  return sameDay(new Date(iso), new Date());
}

export function isWeekend(iso: string) {
  const d = new Date(iso);
  const day = d.getDay();
  const diffDays = (d.getTime() - Date.now()) / 86_400_000;
  return (day === 0 || day === 6 || (day === 5 && d.getHours() >= 18)) && diffDays < 7;
}

export function isPast(iso: string) {
  // An event stays "current" until 4h after it starts.
  return new Date(iso).getTime() + 4 * 3_600_000 < Date.now();
}

/** Label for the calendar badge: "HOJE" or "SÁB" */
export function dayBadge(iso: string) {
  return isToday(iso) ? "HOJE" : WEEKDAYS_SHORT[new Date(iso).getDay()];
}

/** "05/12" */
export function ddmm(iso: string) {
  const d = new Date(iso);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
}

/** "05/12/2026" */
export function fullDate(iso: string) {
  return `${ddmm(iso)}/${new Date(iso).getFullYear()}`;
}

/** "Hoje, 19h" / "Sáb, 19h" / "Sáb, 19h30" */
export function whenLabel(iso: string) {
  const d = new Date(iso);
  const day = isToday(iso) ? "Hoje" : WEEKDAYS_TITLE[d.getDay()];
  const min = d.getMinutes();
  return `${day}, ${d.getHours()}h${min ? String(min).padStart(2, "0") : ""}`;
}

export function clockLabel(iso: string) {
  const d = new Date(iso);
  if (sameDay(d, new Date())) {
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (sameDay(d, yesterday)) return "Ontem";
  return ddmm(iso);
}

/** "hoje", "ontem", "há 5 dias" or "03/11/2026" */
export function agoLabel(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days <= 0) return "hoje";
  if (days === 1) return "ontem";
  if (days < 30) return `há ${days} dias`;
  return new Date(iso).toLocaleDateString("pt-BR");
}

export function priceLabel(price: number) {
  return price === 0 ? "Gratuito" : `R$ ${price.toLocaleString("pt-BR")}`;
}

/** Great-circle distance in km */
export function distanceKm(a: Pick<GeoPoint, "lat" | "lng">, b: Pick<GeoPoint, "lat" | "lng">) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function kmLabel(km: number) {
  return `${km.toLocaleString("pt-BR", { maximumFractionDigits: 1, minimumFractionDigits: 1 })} Km`;
}

export function eventDistance(event: CultureEvent, from: GeoPoint | null) {
  if (!from) return null;
  return distanceKm(from, event);
}

export function matchesPrice(event: CultureEvent, prefs: Preferences) {
  if (prefs.priceMode === "qualquer") return true;
  if (prefs.priceMode === "gratis") return event.price === 0;
  return event.price <= prefs.maxPrice;
}

export function priceSummary(prefs: Pick<Preferences, "priceMode" | "maxPrice">) {
  if (prefs.priceMode === "gratis") return "Só gratuitos";
  if (prefs.priceMode === "qualquer") return "Qualquer valor";
  return `Até R$ ${prefs.maxPrice}`;
}

export async function shareEvent(event: Pick<CultureEvent, "id" | "title">) {
  const url = `${window.location.origin}/eventos/${event.id}`;
  const data = { title: event.title, text: `Bora? ${event.title} no Match Cultural`, url };
  try {
    if (navigator.share) {
      await navigator.share(data);
      return "shared" as const;
    }
    await navigator.clipboard.writeText(url);
    return "copied" as const;
  } catch {
    return "cancelled" as const;
  }
}

/** Downscale an uploaded image to a small JPEG data URL so it fits in localStorage */
export function fileToDataUrl(file: File, maxSize = 640): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.75));
    };
    img.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(e);
    };
    img.src = url;
  });
}
