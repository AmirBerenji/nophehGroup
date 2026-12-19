"use client";

import { useIsoLayoutEffect } from "./useIsoLayoutEffect";

/**
 * Marks <html> as "JS is running" so the hidden start state of scroll-reveals only applies
 * after hydration. Without JS (and for crawlers) all content stays visible.
 * The class is not part of React\u0027s <html> props, so re-renders never remove it.
 */
export default function JsRevealFlag() {
  useIsoLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-reveal");
  }, []);
  return null;
}
