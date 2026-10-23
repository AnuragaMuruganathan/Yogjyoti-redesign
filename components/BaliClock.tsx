"use client";

import { useEffect, useState } from "react";

// Live local time at the home base; renders a neutral label until mounted to avoid a hydration mismatch.
export default function BaliClock({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Makassar" });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`tabular-nums ${className}`}>{now ? `${now} in Bali` : "Bali time"}</span>
  );
}
