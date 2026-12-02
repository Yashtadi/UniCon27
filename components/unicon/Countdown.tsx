"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/config";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getDiff(): TimeRemaining {
  const diff = Math.max(
    0,
    siteConfig.event.dates.targetDate.getTime() - Date.now()
  );
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function Countdown() {
  const [time, setTime] = useState<TimeRemaining>({
    days: 65,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTime(getDiff());
    const id = window.setInterval(() => {
      setTime(getDiff());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells = [
    { label: "Days", value: String(time.days).padStart(2, "0") },
    { label: "Hrs", value: String(time.hours).padStart(2, "0") },
    { label: "Min", value: String(time.minutes).padStart(2, "0") },
    { label: "Sec", value: String(time.seconds).padStart(2, "0") },
  ];

  return (
    <div
      aria-label="Countdown to opening gavel"
      className="grid grid-cols-4 border-y border-[rgba(242,236,220,0.16)] divide-x divide-[rgba(242,236,220,0.16)]"
    >
      {cells.map((cell) => (
        <div key={cell.label} className="py-3 sm:py-4 px-2 sm:px-4">
          <span
            suppressHydrationWarning
            className="t-num font-display text-2xl sm:text-4xl leading-none text-[#F2ECDC] block"
          >
            {mounted ? cell.value : "00"}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B9B29F] mt-1 block">
            {cell.label}
          </span>
        </div>
      ))}
    </div>
  );
}
