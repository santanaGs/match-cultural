import {
  BookOpen,
  Clapperboard,
  Drama,
  Drum,
  Image as ImageIcon,
  Laugh,
  Music,
  type LucideIcon,
} from "lucide-react";
import type { CategoryId } from "@/lib/types";
import { cn } from "@/lib/utils";

export const CATEGORY_ICON: Record<CategoryId, LucideIcon> = {
  teatro: Drama,
  samba: Drum,
  exposicao: ImageIcon,
  standup: Laugh,
  musica: Music,
  cinema: Clapperboard,
  literatura: BookOpen,
};

const CATEGORY_GRADIENT: Record<CategoryId, string> = {
  teatro: "linear-gradient(160deg,#ff6a1a 0%,#e30613 55%,#5a0a0a 100%)",
  samba: "linear-gradient(160deg,#ffc20e 0%,#0fa04b 55%,#0a4f27 100%)",
  exposicao: "linear-gradient(160deg,#9fe3ff 0%,#05aeef 50%,#0b3d5c 100%)",
  standup: "linear-gradient(160deg,#ffc20e 0%,#ff6a1a 55%,#6b2a07 100%)",
  musica: "linear-gradient(160deg,#ffe07a 0%,#ffc20e 40%,#7a4b2a 100%)",
  cinema: "linear-gradient(160deg,#c9b6f2 0%,#5b3fa0 55%,#1d1240 100%)",
  literatura: "linear-gradient(160deg,#7fd1c2 0%,#1c8a76 55%,#0d3b33 100%)",
};

/**
 * Placeholder artwork for a category (the Figma uses photos that could not be
 * exported). Replace with real images in /public when available.
 */
export function CategoryArt({
  category,
  photo,
  className,
  iconClassName,
}: {
  category: CategoryId;
  photo?: string;
  className?: string;
  iconClassName?: string;
}) {
  const Icon = CATEGORY_ICON[category];
  if (photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={photo} alt="" className={cn("object-cover", className)} />
    );
  }
  return (
    <div
      className={cn("relative grid place-items-center overflow-hidden", className)}
      style={{ background: CATEGORY_GRADIENT[category] }}
      aria-hidden
    >
      <Icon className={cn("size-24 text-white/85", iconClassName)} strokeWidth={1.4} />
      <div className="pointer-events-none absolute -left-10 -top-10 size-40 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-16 -right-8 size-52 rounded-full bg-black/10" />
    </div>
  );
}
