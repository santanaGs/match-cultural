"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Check, Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "green" | "blue" | "red" | "peach" | "white" | "ghost";

const variants: Record<Variant, string> = {
  green: "bg-green text-white border-green",
  blue: "bg-blue text-white border-blue",
  red: "bg-red text-white border-red",
  peach: "bg-peach text-on-accent border-peach",
  white: "bg-surface text-ink border-line",
  ghost: "bg-transparent text-ink border-transparent",
};

const base =
  "inline-flex w-full items-center justify-center gap-2 rounded-[8px] border font-display text-[22px] leading-none h-11 px-4 transition active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 select-none";

export function Button({
  variant = "green",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button
      type="button"
      className={cn(base, variants[variant], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "green",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={cn(base, variants[variant], className)} {...props} />;
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-[8px] border border-line bg-surface px-2 text-[15px] text-ink placeholder:text-muted outline-none focus:border-blue",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-11 w-full resize-none rounded-[8px] border border-line bg-surface px-2 py-3 text-[15px] text-ink placeholder:text-muted outline-none focus:border-blue",
        className,
      )}
      {...props}
    />
  );
}

export function Field({
  label,
  children,
  htmlFor,
  className,
}: {
  label: string;
  children: ReactNode;
  htmlFor?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-[16px] font-bold">
        {label}
      </label>
      {children}
    </div>
  );
}

export function Title({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h1 className={cn("text-[28px] font-extrabold leading-tight tracking-tight", className)}>
      {children}
    </h1>
  );
}

type TagTone = "yellow" | "green" | "orange" | "blue" | "lilac" | "gray" | "teal";

const tagTones: Record<TagTone, string> = {
  yellow: "bg-yellow text-on-accent",
  green: "bg-green text-white",
  orange: "bg-orange text-white",
  blue: "bg-blue text-on-accent",
  lilac: "bg-[#c9b6f2] text-on-accent",
  teal: "bg-[#7fd1c2] text-on-accent",
  gray: "bg-sand text-ink",
};

export function Tag({
  tone = "gray",
  children,
  className,
}: {
  tone?: TagTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center justify-center gap-1 whitespace-nowrap rounded-[6px] border border-ink/70 px-2.5 text-[14px] font-semibold",
        tagTones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function VerifiedTag({ compact = true }: { compact?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1 rounded-[6px] border border-ink/70 bg-blue px-1.5 text-on-accent",
        compact ? "text-[10px] leading-[1.05] font-bold" : "text-[14px] font-semibold px-3",
      )}
    >
      <span className="grid size-3.5 shrink-0 place-items-center rounded-full bg-white">
        <Check className="size-2.5 text-blue" strokeWidth={4} />
      </span>
      {compact ? (
        <span className="text-center">
          Evento
          <br />
          Confirmado
        </span>
      ) : (
        "Evento Confirmado"
      )}
    </span>
  );
}

export function organizerTone(type: string): TagTone {
  if (type === "Sesc") return "yellow";
  if (type === "Prefeitura") return "teal";
  return "lilac";
}

/** Two- or three-way toggle (Evento único / recorrente, Gratuito / Pago, …) */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  className,
  size = "md",
  itemClassName,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: ReactNode }[];
  className?: string;
  size?: "sm" | "md";
  /** Extra classes for each option button */
  itemClassName?: string;
}) {
  return (
    <div role="radiogroup" className={cn("flex gap-2", className)}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cn(
              "flex flex-1 items-center justify-center rounded-[8px] border px-2 text-center font-bold leading-tight transition",
              size === "md" ? "h-11 text-[18px]" : "h-[33px] text-[15px]",
              active
                ? "border-ink bg-green text-white"
                : "border-line bg-surface text-ink",
              itemClassName,
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/** Pill-style filter chips used in the feed (Todos / Hoje / Fim de semana) */
export function Chip({
  active,
  children,
  className,
  ...props
}: ComponentProps<"button"> & { active?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "flex h-[33px] items-center justify-center gap-1.5 rounded-[8px] border px-3 text-[15px] font-bold leading-none transition",
        active ? "border-ink bg-blue text-on-accent" : "border-line bg-surface text-ink",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/** Read-only 1–5 star row (yellow, as on the "Avaliar evento" screen) */
export function Stars({
  score,
  size = "size-4",
  className,
}: {
  score: number;
  size?: string;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={`Nota ${score.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} de 5`}
      className={cn("inline-flex items-center gap-0.5", className)}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={cn(size, "text-yellow")}
          strokeWidth={2}
          fill={i < Math.round(score) ? "currentColor" : "none"}
        />
      ))}
    </span>
  );
}

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("rounded-card border border-line bg-surface", className)}
      {...props}
    />
  );
}

export function RangeSlider({
  value,
  min,
  max,
  step = 1,
  onChange,
  label,
}: {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  label: string;
}) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <input
      type="range"
      aria-label={label}
      className="mc-range"
      style={{ ["--fill" as string]: `${fill}%` }}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}
