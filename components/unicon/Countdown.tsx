"use client";

import { useState, useEffect } from "react";

interface CountdownProps {
  targetDate: Date;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeRemaining(target: Date): TimeRemaining {
  const difference = target.getTime() - new Date().getTime();
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000),
  };
}

export function Countdown({ targetDate }: CountdownProps) {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calculateTimeRemaining(targetDate));

    const interval = setInterval(() => {
      setTimeLeft(calculateTimeRemaining(targetDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div
      className="flex items-center justify-center gap-3 sm:gap-6"
      suppressHydrationWarning
    >
      {units.map((unit, index) => (
        <div key={unit.label} className="flex items-center gap-3 sm:gap-6">
          <div className="flex flex-col items-center">
            <span
              className="font-display text-3xl sm:text-5xl md:text-6xl font-light text-cream-light tabular-nums"
              suppressHydrationWarning
            >
              {mounted ? String(unit.value).padStart(2, "0") : "00"}
            </span>
            <span className="font-mono text-[10px] sm:text-xs text-gold-light/90 tracking-[0.2em] uppercase mt-1 font-medium">
              {unit.label}
            </span>
          </div>

          {index < units.length - 1 && (
            <span className="font-display text-2xl sm:text-4xl text-gold-light/50 -mt-4">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
