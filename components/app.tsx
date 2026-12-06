"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  CalendarDays,
  Earth,
  MapPin,
  MessageSquareText,
} from "lucide-react";
import type { CultureEvent } from "@/lib/types";
import { useStore, useUnreadCount } from "@/lib/store";
import { Tag, VerifiedTag, organizerTone } from "@/components/ui";
import {
  cn,
  dayBadge,
  ddmm,
  eventDistance,
  kmLabel,
  priceLabel,
  whenLabel,
} from "@/lib/utils";

/** Page container: mobile width, cream background, room for the bottom nav. */
export function Screen({
  children,
  nav = true,
  className,
}: {
  children: ReactNode;
  nav?: boolean;
  className?: string;
}) {
  return (
    <>
      <main
        className={cn(
          "safe-top mx-auto flex min-h-dvh w-full max-w-[430px] flex-col px-4",
          nav ? "pb-28" : "pb-8",
          className,
        )}
      >
        {children}
      </main>
      {nav && <BottomNav />}
    </>
  );
}

export function Avatar({
  name,
  size = 51,
  ring,
  className,
}: {
  name: string;
  size?: number;
  ring?: "blue" | "green";
  className?: string;
}) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-full font-display text-white",
        ring === "green" ? "border-2 border-green bg-orange" : "border-2 border-blue bg-[#7a4b2a]",
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      aria-hidden
    >
      {initials || "?"}
    </span>
  );
}

/** Current user's avatar in the top-right, linking to the profile. */
export function MeAvatar() {
  const user = useStore((s) => s.user);
  if (!user) return null;
  return (
    <Link href="/perfil" aria-label="Seu perfil" className="rounded-full">
      <Avatar name={user.name} ring={user.role === "divulgador" ? "green" : "blue"} />
    </Link>
  );
}

/** Header row: optional underlined back link on the left, avatar on the right. */
export function TopBar({
  back,
  backHref,
  right,
  avatar = true,
}: {
  back?: string;
  backHref?: string;
  right?: ReactNode;
  avatar?: boolean;
}) {
  return (
    <div className="flex min-h-[60px] items-center justify-between pt-4">
      {back && backHref ? (
        <Link href={backHref} className="text-[14px] font-bold underline underline-offset-2">
          &lt; {back}
        </Link>
      ) : (
        <span />
      )}
      <div className="flex items-center gap-3">
        {right}
        {avatar && <MeAvatar />}
      </div>
    </div>
  );
}

/** Tear-off calendar badge (red header with rings, weekday and dd/mm). */
export function DateBadge({ iso, size = "md" }: { iso: string; size?: "sm" | "md" }) {
  const dims = size === "md" ? "w-[72px] h-[76px]" : "w-[58px] h-[62px]";
  return (
    <div
      className={cn(
        "relative flex shrink-0 flex-col overflow-hidden rounded-[8px] border border-ink/20 bg-white text-on-accent shadow-[0_2px_0_rgba(0,0,0,0.12)]",
        dims,
      )}
      aria-hidden
    >
      <div className="relative h-[18%] min-h-3 bg-red">
        <div className="absolute -top-1 left-0 right-0 flex justify-around px-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="h-2.5 w-1 rounded-full bg-on-accent/80" />
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center leading-tight">
        <span className={cn("font-bold", size === "md" ? "text-[15px]" : "text-[12px]")}>
          {dayBadge(iso)}
        </span>
        <span className={cn("font-bold", size === "md" ? "text-[15px]" : "text-[12px]")}>
          {ddmm(iso)}
        </span>
      </div>
    </div>
  );
}

export function EventTags({ event, verifiedCompact = true }: { event: CultureEvent; verifiedCompact?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      <Tag tone={organizerTone(event.organizerType)}>{event.organizerType}</Tag>
      <Tag tone={event.price === 0 ? "green" : "orange"}>{priceLabel(event.price)}</Tag>
      {event.verified && <VerifiedTag compact={verifiedCompact} />}
    </div>
  );
}

export function EventCard({
  event,
  href,
  footer,
  subtitle,
}: {
  event: CultureEvent;
  href?: string;
  footer?: ReactNode;
  subtitle?: string;
}) {
  const location = useStore((s) => s.prefs.location);
  const km = eventDistance(event, location);
  const body = (
    <div className="flex gap-3">
      <DateBadge iso={event.startsAt} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="truncate text-[17px] font-bold leading-tight">{event.title}</p>
        <p className="text-[15px] leading-tight">
          {subtitle ??
            `${whenLabel(event.startsAt)}${km !== null ? ` - ${kmLabel(km)}` : ""}`}
        </p>
        <div className="mt-1">
          <EventTags event={event} />
        </div>
      </div>
    </div>
  );
  return (
    <div className="rounded-card border border-line bg-surface p-2.5">
      {href ? (
        <Link href={href} className="block rounded-[6px]">
          {body}
        </Link>
      ) : (
        body
      )}
      {footer && <div className="mt-2">{footer}</div>}
    </div>
  );
}

function NavItem({
  href,
  label,
  active,
  activeClass,
  children,
  badge,
}: {
  href: string;
  label: string;
  active: boolean;
  activeClass: string;
  children: ReactNode;
  badge?: number;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative grid h-12 w-14 place-items-center rounded-[8px] border transition",
        active ? cn("border-ink", activeClass) : "border-transparent",
      )}
    >
      {children}
      {!!badge && (
        <span className="absolute right-1 top-0 grid size-[15px] place-items-center rounded-full bg-red text-[10px] font-bold text-white">
          {badge}
        </span>
      )}
    </Link>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  const role = useStore((s) => s.user?.role);
  const unread = useUnreadCount();
  const iconCls = "size-9 stroke-[1.5]";

  const isMsgs = pathname.startsWith("/mensagens");

  if (role === "divulgador") {
    const isNew = pathname.startsWith("/divulgar/novo");
    const isMine = pathname === "/divulgar" || pathname.startsWith("/divulgar/avaliacoes");
    return (
      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-40 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex h-[74px] max-w-[430px] items-center justify-between px-8">
          <NavItem href="/divulgar/novo" label="Divulgar evento" active={isNew} activeClass="bg-green text-on-accent">
            <MapPin className={iconCls} />
          </NavItem>
          <NavItem href="/divulgar" label="Meus eventos" active={isMine} activeClass="bg-green text-on-accent">
            <CalendarDays className={iconCls} />
          </NavItem>
          <NavItem href="/mensagens" label="Mensagens" active={isMsgs} activeClass="bg-green text-on-accent" badge={unread}>
            <MessageSquareText className={iconCls} />
          </NavItem>
        </div>
      </nav>
    );
  }

  const isMap = pathname.startsWith("/eventos/mapa") || pathname.endsWith("/como-chegar");
  const isEvents = !isMap && (pathname.startsWith("/eventos") || pathname.startsWith("/meus-eventos"));
  return (
    <nav className="safe-bottom fixed inset-x-0 bottom-0 z-40 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-[74px] max-w-[430px] items-center justify-between px-8">
        <NavItem href="/eventos" label="Eventos" active={isEvents} activeClass="bg-blue text-on-accent">
          <CalendarDays className={iconCls} />
        </NavItem>
        <NavItem href="/eventos/mapa" label="Mapa de eventos" active={isMap} activeClass="bg-blue text-on-accent">
          <Earth className={iconCls} />
        </NavItem>
        <NavItem href="/mensagens" label="Mensagens" active={isMsgs} activeClass="bg-blue text-on-accent" badge={unread}>
          <MessageSquareText className={iconCls} />
        </NavItem>
      </div>
    </nav>
  );
}

/** Big green check used on the confirmation screens. */
export function SuccessCheck() {
  return (
    <div className="mx-auto grid size-[194px] place-items-center rounded-full bg-green">
      <svg viewBox="0 0 24 24" className="size-24 text-white" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </div>
  );
}

/** Toast-ish inline feedback */
export function Notice({ children }: { children: ReactNode }) {
  return (
    <p role="status" className="rounded-[8px] border border-line bg-surface px-3 py-2 text-center text-[14px] font-semibold">
      {children}
    </p>
  );
}

export function EventNotFound() {
  return (
    <Screen>
      <TopBar back="Eventos" backHref="/eventos" />
      <p className="mt-10 text-center text-[17px] font-bold">Evento não encontrado.</p>
    </Screen>
  );
}
