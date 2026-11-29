"use client";

import { useEffect, useState } from "react";

interface DaysLeftBadgeProps {
  targetDate: Date;
}

export function DaysLeftBadge({ targetDate }: DaysLeftBadgeProps) {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    const diff = targetDate.getTime() - Date.now();
    const days = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    setDaysLeft(days);
  }, [targetDate]);

  if (daysLeft === null) {
    return (
      <div className="flex items-baseline gap-3" suppressHydrationWarning>
        <span className="font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-cream/85">
          February 2027 Edition
        </span>
      </div>
    );
  }

  return (
    <div
      className="flex items-baseline justify-center lg:justify-start gap-3"
      suppressHydrationWarning
    >
      {daysLeft === 0 ? (
        <span className="font-display text-3xl sm:text-4xl text-gold-light tracking-wide">
          Conference Live
        </span>
      ) : (
        <>
          <span className="font-display text-4xl sm:text-5xl font-medium text-gold-light leading-none tabular-nums">
            {daysLeft}
          </span>
          <span className="font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-cream/90">
            Days Left to Conference
          </span>
        </>
      )}
    </div>
  );
}
