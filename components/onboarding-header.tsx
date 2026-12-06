"use client";

import Link from "next/link";

export function OnboardingHeader({
  step,
  total,
  skipHref,
  onSkip,
}: {
  step: number;
  total: number;
  skipHref?: string;
  onSkip?: () => void;
}) {
  return (
    <div className="pt-12">
      <div className="flex items-center justify-between text-[15px] font-bold">
        <span>
          {step} de {total}
        </span>
        {skipHref && (
          <Link href={skipHref} onClick={onSkip}>
            Pular &gt;
          </Link>
        )}
      </div>
      <div
        className="mt-4 h-[9px] overflow-hidden rounded-full border border-ink bg-surface"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={step}
      >
        <div
          className="h-full rounded-full bg-blue transition-[width] duration-300"
          style={{ width: `${(step / total) * 100}%` }}
        />
      </div>
    </div>
  );
}
