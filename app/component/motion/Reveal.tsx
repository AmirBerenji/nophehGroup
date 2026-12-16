"use client";

import { useEffect, useRef, type ReactNode } from "react";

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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      data-variant={variant}
      className={`fx-reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
