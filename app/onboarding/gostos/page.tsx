"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { useRouter } from "next/navigation";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { Heart, RotateCcw, X } from "lucide-react";
import { OnboardingHeader } from "@/components/onboarding-header";
import { CategoryArt } from "@/components/category-art";
import { CATEGORIES } from "@/lib/data";
import { useStore } from "@/lib/store";
import type { Category, CategoryId } from "@/lib/types";

const TOTAL = 5;

function SwipeCard({
  category,
  onDecide,
  flingRef,
}: {
  category: Category;
  onDecide: (like: boolean) => void;
  flingRef: RefObject<((like: boolean) => void) | null>;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-12, 12]);
  const likeOpacity = useTransform(x, [20, 120], [0, 1]);
  const nopeOpacity = useTransform(x, [-120, -20], [1, 0]);

  useEffect(() => {
    flingRef.current = (like) => {
      animate(x, like ? 520 : -520, { duration: 0.28 }).then(() => onDecide(like));
    };
  }, [flingRef, onDecide, x]);

  return (
    <motion.div
      className="absolute inset-0 cursor-grab touch-none overflow-hidden rounded-[14px] border border-ink/20 shadow-lg active:cursor-grabbing"
      style={{ x, rotate }}
      drag="x"
      dragSnapToOrigin
      onDragEnd={(_, info) => {
        if (info.offset.x > 110) {
          animate(x, 520, { duration: 0.2 }).then(() => onDecide(true));
        } else if (info.offset.x < -110) {
          animate(x, -520, { duration: 0.2 }).then(() => onDecide(false));
        }
      }}
      initial={{ scale: 0.96, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <CategoryArt category={category.id} className="absolute inset-0 size-full" iconClassName="size-36 -translate-y-10" />
      <motion.span
        style={{ opacity: likeOpacity }}
        className="absolute left-5 top-6 rotate-[-12deg] rounded-md border-4 border-green bg-white/90 px-3 py-1 font-display text-3xl text-green"
      >
        CURTI
      </motion.span>
      <motion.span
        style={{ opacity: nopeOpacity }}
        className="absolute right-5 top-6 rotate-[12deg] rounded-md border-4 border-red bg-white/90 px-3 py-1 font-display text-3xl text-red"
      >
        PASSO
      </motion.span>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-3 pt-16 text-white">
        <span className="inline-flex h-[31px] items-center rounded-[6px] border border-ink bg-yellow px-6 text-[15px] font-bold text-ink">
          {category.group}
        </span>
        <p className="mt-3 font-display text-[34px] leading-none">{category.name}</p>
        <p className="mt-1 text-[18px] font-semibold">{category.description}</p>
      </div>
    </motion.div>
  );
}

export default function GostosPage() {
  const router = useRouter();
  const setPrefs = useStore((s) => s.setPrefs);
  const [index, setIndex] = useState(0);
  // Progress lives in a ref so async swipe callbacks never see stale values.
  const progress = useRef<{ index: number; liked: CategoryId[] }>({ index: 0, liked: [] });
  const flingRef = useRef<((like: boolean) => void) | null>(null);

  function reset() {
    // Start over next time the screen is shown (e.g. "Editar gostos").
    progress.current = { index: 0, liked: [] };
    setIndex(0);
  }

  function decide(like: boolean) {
    const { index: i, liked } = progress.current;
    if (i >= CATEGORIES.length) return;
    const next = like ? [...liked, CATEGORIES[i].id] : liked;
    if (i + 1 >= CATEGORIES.length) {
      setPrefs({ likes: next });
      router.push("/onboarding/pronto");
      reset();
      return;
    }
    progress.current = { index: i + 1, liked: next };
    setIndex(i + 1);
  }

  function undo() {
    const { index: i, liked } = progress.current;
    if (i === 0) return;
    const prev = CATEGORIES[i - 1];
    progress.current = { index: i - 1, liked: liked.filter((id) => id !== prev.id) };
    setIndex(i - 1);
  }

  const category = CATEGORIES[Math.min(index, CATEGORIES.length - 1)];

  return (
    <main className="safe-top mx-auto flex min-h-dvh max-w-[430px] flex-col px-4 pb-8">
      <OnboardingHeader
        step={Math.min(index + 1, TOTAL)}
        total={TOTAL}
        skipHref="/onboarding/pronto"
        onSkip={() => {
          setPrefs({ likes: progress.current.liked });
          reset();
        }}
      />
      <h1 className="mt-4 text-[28px] font-extrabold">Você curte ?</h1>
      <div className="relative mt-3 h-[min(509px,58dvh)] w-full">
        <SwipeCard
          key={category.id}
          category={category}
          onDecide={decide}
          flingRef={flingRef}
        />
      </div>
      <div className="mt-6 flex items-center justify-between px-4">
        <button
          type="button"
          aria-label="Não curto"
          onClick={() => (flingRef.current ? flingRef.current(false) : decide(false))}
          className="grid size-[60px] place-items-center rounded-full border-2 border-ink bg-red text-white shadow active:scale-95"
        >
          <X className="size-8" strokeWidth={3} />
        </button>
        <button
          type="button"
          aria-label="Voltar ao anterior"
          onClick={undo}
          disabled={index === 0}
          className="grid size-[60px] place-items-center rounded-full border-2 border-ink bg-yellow text-ink shadow active:scale-95 disabled:opacity-40"
        >
          <RotateCcw className="size-7" strokeWidth={2.5} />
        </button>
        <button
          type="button"
          aria-label="Curto"
          onClick={() => (flingRef.current ? flingRef.current(true) : decide(true))}
          className="grid size-[60px] place-items-center rounded-full border-2 border-ink bg-green text-white shadow active:scale-95"
        >
          <Heart className="size-8" fill="currentColor" />
        </button>
      </div>
    </main>
  );
}
