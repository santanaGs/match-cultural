"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Wordmark } from "@/components/logo";
import { Button, Input } from "@/components/ui";
import { useStore } from "@/lib/store";

function SocialRow({ onPick }: { onPick: (provider: string) => void }) {
  return (
    <div className="mt-10 flex items-center justify-center gap-14">
      <button type="button" aria-label="Entrar com Apple" onClick={() => onPick("apple")}>
        <svg viewBox="0 0 24 24" className="size-7 text-ink" fill="currentColor" aria-hidden>
          <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.24 2.73 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.41 1.2-2.47-.03-.01-2.3-.88-2.32-3.5zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.64-1.05 1.68-.92 2.67.97.08 1.96-.49 2.56-1.22z" />
        </svg>
      </button>
      <button type="button" aria-label="Entrar com Google" onClick={() => onPick("google")}>
        <svg viewBox="0 0 48 48" className="size-7" aria-hidden>
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
        </svg>
      </button>
      <button type="button" aria-label="Entrar com Facebook" onClick={() => onPick("facebook")}>
        <svg viewBox="0 0 24 24" className="size-7" aria-hidden>
          <circle cx="12" cy="12" r="12" fill="#1877F2" />
          <path fill="#fff" d="M15.12 15.47l.53-3.47h-3.33V9.75c0-.95.47-1.88 1.95-1.88h1.51V4.92s-1.37-.23-2.69-.23c-2.74 0-4.53 1.66-4.53 4.67V12H5.51v3.47h3.05V24a12.1 12.1 0 003.76 0v-8.53h2.8z" />
        </svg>
      </button>
    </div>
  );
}

export function AuthForm({ mode }: { mode: "login" | "cadastro" }) {
  const router = useRouter();
  const signUp = useStore((s) => s.signUp);
  const logIn = useStore((s) => s.logIn);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (mode === "cadastro" && !name.trim()) return setError("Digite seu nome.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Digite um email válido.");
    if (password.length < 4) return setError("A senha precisa ter pelo menos 4 caracteres.");
    setError("");
    if (mode === "cadastro") signUp(name, email);
    else logIn(email);
    router.replace("/escolha");
  }

  function social(provider: string) {
    // Mock social login: creates a demo session.
    logIn(`${provider}.usuario@matchcultural.app`);
    router.replace("/escolha");
  }

  return (
    <main className="safe-top mx-auto flex min-h-dvh max-w-[430px] flex-col px-[44px] pb-8">
      <div className="flex justify-center pt-[110px]">
        <Wordmark />
      </div>
      <form onSubmit={submit} className="mt-auto flex flex-col gap-3.5 pt-10" noValidate>
        {mode === "cadastro" && (
          <Input
            aria-label="Nome"
            placeholder="Seu nome"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}
        <Input
          aria-label="Email"
          type="email"
          inputMode="email"
          placeholder="Digite seu email..."
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          aria-label="Senha"
          type="password"
          placeholder="Sua senha"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && (
          <p role="alert" className="text-center text-[14px] font-semibold text-red">
            {error}
          </p>
        )}
        <Button type="submit" className="font-sans text-[16px] font-bold text-ink">
          {mode === "login" ? "Acessar" : "Cadastrar"}
        </Button>
      </form>
      <p className="mt-5 text-center text-[15px] font-bold">
        {mode === "login" ? (
          <Link href="/cadastro">Ainda não possui conta? Cadastre-se</Link>
        ) : (
          <Link href="/login">Já possui uma? Faça o login</Link>
        )}
      </p>
      <SocialRow onPick={social} />
    </main>
  );
}
