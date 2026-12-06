"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** "Modo escuro" row with a switch, styled like the other Perfil rows. */
export function ThemeToggle() {
  const [theme, setTheme] = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="flex h-[49px] items-center justify-between gap-3 rounded-[8px] border border-line bg-surface px-6 text-[20px] font-bold"
    >
      <span className="flex items-center gap-2">
        {dark ? <Moon className="size-5" aria-hidden /> : <Sun className="size-5" aria-hidden />}
        Modo escuro
      </span>
      <span
        aria-hidden
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full border-2 border-ink transition-colors",
          dark ? "bg-blue" : "bg-sand",
        )}
      >
        <span
          className={cn(
            "absolute top-1/2 size-5 -translate-y-1/2 rounded-full border-2 border-ink bg-white transition-[left]",
            dark ? "left-[22px]" : "left-0.5",
          )}
        />
      </span>
    </button>
  );
}
