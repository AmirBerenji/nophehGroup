"use client";

import { type CSSProperties, type ReactNode, type RefObject } from "react";
import { SkipForward } from "lucide-react";
import Reveal from "../../component/motion/Reveal";
import SectionTitle from "../../component/motion/SectionTitle";
import styles from "./Demo.module.css";

/** Same header, spacing and glass panel for all three demos, so they read as one collection. */
export function DemoSection({
  id,
  eyebrow,
  title,
  intro,
  srTitle,
  panelRef,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  srTitle: string;
  panelRef: RefObject<HTMLDivElement>;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${styles.section} relative w-full overflow-x-clip px-4 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-20 md:px-16 lg:px-24`}
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-[60%] -translate-x-1/2 rounded-full bg-[#209EBB]/10 blur-[130px]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle eyebrow={eyebrow} title={title} accent="#4fd0ee" />
        <span id={`${id}-title`} className="sr-only">{srTitle}</span>

        <Reveal className="-mt-8 mb-8 text-center sm:-mt-9 sm:mb-10">
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{intro}</p>
          <p className="glass mx-auto mt-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-200">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4fd0ee]" aria-hidden />
            Interactive demo · sample data
          </p>
        </Reveal>

        <Reveal variant="up" threshold={0.03}>
          <div ref={panelRef} className={`${styles.scene} glass rounded-[1.75rem] p-3 sm:p-6 lg:p-8`}>
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Wraps a demo's content: fades during the loop reset, freezes CSS motion when the clock is stopped. */
export function DemoStage({
  phase,
  active,
  children,
}: {
  phase: "play" | "out" | "reset";
  active: boolean;
  children: ReactNode;
}) {
  return (
    <div className={styles.fade} data-hide={phase !== "play"} data-instant={phase === "reset"} data-active={active}>
      {children}
    </div>
  );
}

/** Compact progress display: five (or four) segments and one caption. Not a set of controls. */
export function DemoProgress({
  labels,
  captions,
  step,
  cycle,
  active,
  reduced,
  ms,
  onNext,
  label,
}: {
  labels: string[];
  captions: string[];
  step: number;
  cycle: number;
  active: boolean;
  reduced: boolean;
  ms: number;
  onNext: () => void;
  label: string;
}) {
  return (
    <div className="glass-strong rounded-2xl px-3 py-3 sm:px-4">
      <div className="flex items-center gap-3">
        <ol className="flex min-w-0 flex-1 gap-1.5 sm:gap-2" aria-label={label}>
          {labels.map((l, i) => {
            const n = i + 1;
            const state = n < step ? "done" : n === step ? "now" : "next";
            return (
              <li key={l} className="min-w-0 flex-1" aria-current={n === step ? "step" : undefined}>
                <span className={styles.seg}>
                  <span
                    key={n === step ? `${cycle}-${step}-${active}` : n}
                    className={styles.segFill}
                    data-s={state}
                    data-run={n === step && active}
                    style={{ "--ms": `${ms}ms` } as CSSProperties}
                  />
                </span>
                <span className={`mt-2 hidden truncate text-xs font-semibold lg:block ${n === step ? "text-white" : "text-slate-400"}`}>
                  <span className="tabular-nums">{n}</span> · {l}
                </span>
                <span className="sr-only">{l}{n === step ? " (current step)" : ""}</span>
              </li>
            );
          })}
        </ol>
        {reduced && (
          <button
            type="button"
            onClick={onNext}
            className={`${styles.press} glass inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold text-white`}
          >
            <SkipForward className="h-4 w-4" aria-hidden /> Next step
          </button>
        )}
      </div>
      <p
        key={`${cycle}-${step}`}
        className={`${styles.captionIn} mt-3 min-h-[3.25rem] text-sm leading-snug text-slate-200 sm:min-h-[1.5rem] sm:text-base`}
        aria-live={active ? "off" : "polite"}
      >
        <strong className="font-semibold text-white">
          <span className="lg:hidden">Step {step} of {labels.length} · </span>
          {labels[step - 1]}.
        </strong>{" "}
        {captions[step - 1]}
      </p>
    </div>
  );
}
