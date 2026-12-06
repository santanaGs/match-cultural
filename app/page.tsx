"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { SplashView } from "@/components/splash";
import { homeFor } from "@/components/gate";
import { useStore } from "@/lib/store";

export default function SplashPage() {
  const router = useRouter();
  const user = useStore((s) => s.user);
  const prefs = useStore((s) => s.prefs);
  const target = homeFor(user, prefs);

  useEffect(() => {
    const t = setTimeout(() => router.replace(target), 1200);
    return () => clearTimeout(t);
  }, [router, target]);

  return <SplashView />;
}
