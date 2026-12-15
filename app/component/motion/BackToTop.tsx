"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/80 transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:-translate-y-1 hover:border-[#fc8500] hover:text-[#fc8500] active:scale-95"
    >
      <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
