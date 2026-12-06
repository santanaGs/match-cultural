"use client";

import { use, useEffect, type ReactNode } from "react";
import { browser } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import type { Preferences, User } from "@/lib/types";

const PUBLIC_PATHS = ["/", "/login", "/cadastro"];

/** Where a user in this state should land by default. */
export function homeFor(user: User | null, prefs: Preferences): string {
  if (!user) return "/login";
  if (!user.role) return "/escolha";
  if (user.role === "divulgador") return "/divulgar";
  return prefs.onboarded ? "/eventos" : "/onboarding/gostos";
}

function redirectFor(path: string, user: User | null, prefs: Preferences): string | null {
  if (PUBLIC_PATHS.includes(path)) return null;
  if (!user) return "/login";
  if (!user.role) return path === "/escolha" ? null : "/escolha";
  if (path === "/escolha") return null;

  if (user.role === "divulgador") {
    const publicoOnly =
      path.startsWith("/onboarding") ||
      path.startsWith("/meus-eventos") ||
      path === "/eventos" ||
      path === "/eventos/mapa";
    return publicoOnly ? "/divulgar" : null;
  }

  // publico
  if (path.startsWith("/divulgar")) return "/eventos";
  if (!prefs.onboarded && !path.startsWith("/onboarding") && path !== "/perfil") {
    return "/onboarding/gostos";
  }
  return null;
}

function Guard({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useStore((s) => s.user);
  const prefs = useStore((s) => s.prefs);
  const target = redirectFor(pathname, user, prefs);

  useEffect(() => {
    if (target) router.replace(target);
  }, [target, router]);

  if (target) return null;
  return <>{children}</>;
}

/**
 * Everything in the app depends on data kept in localStorage, so the UI renders
 * only in the browser; the server sends the splash screen as the fallback.
 */
export function BrowserApp({ children }: { children: ReactNode }) {
  use(browser("Match Cultural guarda sessão e preferências no navegador."));

  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
    }
  }, []);

  return <Guard>{children}</Guard>;
}
