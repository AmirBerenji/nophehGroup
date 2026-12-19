"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up to `to` once scrolled into view.
 *
 * The real final value is ALWAYS in the DOM (server HTML, no-JS, crawlers, screen readers).
 * While counting, an aria-hidden overlay shows the running number on top of it and the real text
 * is made transparent, so layout never shifts and "0" is never exposed.
 */
export default function Counter({
  to,
  suffix = "",
  duration = 1600,
  className = "",
}: {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState<number | null>(null); // null = not animating, show the real number

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / duration, 1);
          if (p >= 1) return setValue(null);
          setValue(Math.round((1 - Math.pow(1 - p, 4)) * to));
          raf = requestAnimationFrame(tick);
        };
        setValue(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className={`relative inline-block tabular-nums ${className}`}>
      <span className={value === null ? undefined : "text-transparent"}>
        {to}
        {suffix}
      </span>
      {value !== null && (
        <span aria-hidden="true" className="absolute inset-0">
          {value}
          {suffix}
        </span>
      )}
    </span>
  );
}
