"use client";

import { useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { Boxes, ChevronDown, Smartphone, Sparkles } from "lucide-react";
import SectionTitle from "../motion/SectionTitle";
import Reveal from "../motion/Reveal";
import BookingDemo from "./BookingDemo";
import SlackStockDemo from "./SlackStockDemo";
import WarehouseWorkflow from "./WarehouseWorkflow";
import { DemoProvider, PauseButton } from "./demo/useDemo";
import { DEMO_TEXT } from "../../content/webdemo";
import type { SiteLang } from "../../lib/lang";
import styles from "./demo/Demo.module.css";

type Row = { key: "warehouse" | "ai" | "app"; icon: ComponentType<{ className?: string }>; demo: ReactNode };

const ROWS: Row[] = [
  { key: "warehouse", icon: Boxes, demo: <WarehouseWorkflow /> },
  { key: "ai", icon: Sparkles, demo: <SlackStockDemo /> },
  { key: "app", icon: Smartphone, demo: <BookingDemo /> },
];

/** One compact section: three disclosure rows, all closed at first, one open at a time. A demo is only mounted while its row is open. */
export default function DemoAccordion({ lang = "en" }: { lang?: SiteLang }) {
  const t = DEMO_TEXT[lang];
  const [open, setOpen] = useState<string | null>(null);
  const anchor = useRef<{ el: HTMLElement; top: number } | null>(null);

  // Closing a row above the one you clicked would move it under your pointer. Hold the clicked row still instead.
  useLayoutEffect(() => {
    const a = anchor.current;
    if (!a) return;
    anchor.current = null;
    const delta = a.el.getBoundingClientRect().top - a.top;
    if (Math.abs(delta) > 1) window.scrollBy(0, delta);
    // If the row sits low on the screen, the demo's first action would open below the fold. Bring it up, gently.
    if (open) {
      const top = a.el.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.4) window.scrollBy({ top: top - 96, behavior: "smooth" });
    }
  }, [open]);

  const toggle = (key: string, el: HTMLElement) => {
    anchor.current = { el, top: el.getBoundingClientRect().top };
    setOpen((o) => (o === key ? null : key));
  };

  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="relative w-full overflow-x-clip px-3 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-20 md:px-16 lg:px-24">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-[60%] -translate-x-1/2 rounded-full bg-[#209EBB]/10 blur-[130px]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle eyebrow={t.accordion.eyebrow} title={t.accordion.title} accent="#4fd0ee" />
        <span id="how-it-works-title" className="sr-only">{t.accordion.srTitle}</span>

        <Reveal variant="up" threshold={0.05}>
          <DemoProvider lang={lang}>
            <div className="glass divide-y divide-white/10 overflow-hidden rounded-3xl">
              {ROWS.map((r) => {
                const isOpen = open === r.key;
                const Icon = r.icon;
                const row = t.accordion.rows[r.key];
                return (
                  <div key={r.key}>
                    <h3>
                      <button
                        type="button"
                        id={`demo-${r.key}-btn`}
                        aria-expanded={isOpen}
                        aria-controls={`demo-${r.key}`}
                        onClick={(e) => toggle(r.key, e.currentTarget)}
                        className={`${styles.press} grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-3.5 px-4 py-4 text-start transition-colors hover:bg-white/5 sm:grid-cols-[auto_1fr_auto_auto] sm:gap-x-5 sm:px-6 sm:py-5`}
                      >
                        <span className="row-span-3 flex h-11 w-11 items-center justify-center self-start rounded-xl bg-white/10 text-[#8fe9ff] sm:row-span-2 sm:self-center">
                          <Icon className="h-5 w-5" aria-hidden />
                        </span>
                        <span className="col-start-2 text-base font-bold text-white sm:text-lg">{row.title}</span>
                        <span className="col-start-2 row-start-2 mt-0.5 text-sm leading-snug text-slate-300">{row.line}</span>
                        <span className="col-start-2 row-start-3 mt-2 text-xs font-semibold text-[#8fe9ff] sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:text-sm">
                          {isOpen ? t.accordion.hide : t.accordion.view}
                        </span>
                        <ChevronDown
                          className={`col-start-3 row-span-3 row-start-1 h-5 w-5 text-slate-300 transition-transform duration-300 sm:col-start-4 sm:row-span-2 ${isOpen ? "rotate-180" : ""}`}
                          aria-hidden
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div id={`demo-${r.key}`} role="region" aria-labelledby={`demo-${r.key}-btn`} className="px-2 pb-3 sm:px-5 sm:pb-6">
                        <div className="mb-1 flex justify-end"><PauseButton /></div>
                        {r.demo}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </DemoProvider>
        </Reveal>
      </div>
    </section>
  );
}
