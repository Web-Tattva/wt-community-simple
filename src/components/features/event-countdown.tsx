"use client";

import { useEffect, useState } from "react";

type EventCountdownProps = {
  targetDateIso: string;
  labels: {
    days: string;
    hours: string;
    minutes: string;
    liveNow: string;
  };
};

type Remaining = { days: number; hours: number; minutes: number; ended: boolean };

function computeRemaining(targetIso: string): Remaining {
  const target = new Date(`${targetIso}T08:00:00+05:30`).getTime();
  const diff = target - Date.now();
  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, ended: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  return { days, hours, minutes, ended: false };
}

export function EventCountdown({ targetDateIso, labels }: EventCountdownProps) {
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const update = () => setRemaining(computeRemaining(targetDateIso));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [targetDateIso]);

  if (remaining?.ended) {
    return (
      <p className="inline-flex items-center rounded-md bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary">
        {labels.liveNow}
      </p>
    );
  }

  const cells = [
    { value: remaining ? String(remaining.days).padStart(2, "0") : "--", label: labels.days },
    { value: remaining ? String(remaining.hours).padStart(2, "0") : "--", label: labels.hours },
    { value: remaining ? String(remaining.minutes).padStart(2, "0") : "--", label: labels.minutes },
  ];

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3" aria-label={targetDateIso}>
      {cells.map((cell) => (
        <div key={cell.label} className="rounded-lg border bg-background px-3 py-2 text-center shadow-sm">
          <p className="font-heading text-xl font-bold tabular-nums text-primary sm:text-2xl">{cell.value}</p>
          <p className="text-xs font-medium text-muted-foreground">{cell.label}</p>
        </div>
      ))}
    </div>
  );
}
