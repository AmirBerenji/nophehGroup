"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Variant = "up" | "left" | "right" | "scale" | "curtain";

type RevealProps = {
  children: ReactNode;
  variant?: Variant;
  /** Stagger delay in ms */
  delay?: number;
  className?: string;
  /** Share of the element that must be visible; lower it for very tall blocks */
  threshold?: number;
};

/** Scroll-triggered cinematic reveal (blur + slide / scale / curtain). */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
  threshold = 0.15,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // IntersectionObserver reports elements that are already on screen right after mount,
  // so nothing needs to be measured synchronously (no layout thrash).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px 15% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      data-variant={variant}
      className={`fx-reveal${visible ? " is-visible" : ""} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
