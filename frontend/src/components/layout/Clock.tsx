"use client";

import { useEffect, useState } from "react";

interface ClockProps {
  timezone: string;
  label?: string | null;
}

function formatTime(timezone: string) {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: timezone,
    }).formatToParts(new Date());
    const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
    return { hour: get("hour"), minute: get("minute"), period: get("dayPeriod") };
  } catch {
    return null;
  }
}

/** Live local time for the studio's timezone. Renders placeholders on the server to avoid hydration drift. */
export function Clock({ timezone, label }: ClockProps) {
  const [time, setTime] = useState<ReturnType<typeof formatTime>>(null);

  useEffect(() => {
    const tick = () => setTime(formatTime(timezone));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timezone]);

  return (
    <span className="type-caption tabular-nums">
      <time suppressHydrationWarning>
        {time?.hour ?? "00"}
        <span className="animate-pulse">:</span>
        {time?.minute ?? "00"} {time?.period ?? "AM"}
      </time>
      {label ? `, ${label}` : null}
    </span>
  );
}
