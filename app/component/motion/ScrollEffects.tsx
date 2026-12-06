"use client";

import { useEffect, useRef } from "react";

/**
 * Global scroll choreography:
 *  - writes --sy (scroll px) to <html> for CSS parallax
 *  - drives a gradient scroll-progress bar
 *  - a soft cursor-following light on pointer devices
 */
export default function ScrollEffects() {
  const bar = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--sy", String(Math.round(y)));
      if (bar.current) {
        bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      if (glow.current) {
        glow.current.style.transform = `translate3d(${cx - 200}px, ${cy - 200}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (fine && !reduce) {
      window.addEventListener("pointermove", onMove);
      raf = requestAnimationFrame(loop);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={bar}
        aria-hidden
        className="fixed top-0 left-0 z-[10000] h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#209EBB] via-green-400 to-[#fc8500]"
      />
      <div
        ref={glow}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-[400px] w-[400px] rounded-full bg-[#209EBB]/20 blur-[90px] mix-blend-screen md:block"
      />
    </>
  );
}
