"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/config";

export function DaysLeftBadge() {
  const [days, setDays] = useState<number>(66);

  useEffect(() => {
    const diff = siteConfig.event.dates.targetDate.getTime() - Date.now();
    setDays(Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24))));
  }, []);

  return (
    <span
      suppressHydrationWarning
      className="t-num font-mono text-xs uppercase tracking-[0.2em] text-[#D6A94F]"
    >
      {days} Days to Gavel
    </span>
  );
}
