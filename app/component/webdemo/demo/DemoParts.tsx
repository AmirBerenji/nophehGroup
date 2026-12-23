"use client";

import { type CSSProperties, type ReactNode, type RefObject } from "react";
import { SkipForward } from "lucide-react";
import styles from "./Demo.module.css";
import { useDemoText } from "./useDemo";

/** The panel every demo lives in. Mounted only while its row is open, so a closed demo costs nothing. */
export function DemoSection({
  panelRef,
  children,
}: {
  panelRef: RefObject<HTMLDivElement>;
  children: ReactNode;
}) {
  const t = useDemoText();
  return (
    <div ref={panelRef} dir={t.dir} className={`${styles.section} ${styles.scene} relative rounded-2xl border border-white/10 bg-black/15 p-2.5 sm:p-5 lg:p-7`}>
      <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
        <span className="h-1.5 w-1.5 rounded-full bg-[#4fd0ee]" aria-hidden />
        {t.chrome.sampleData}
      </p>
      {children}
    </div>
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
  const t = useDemoText();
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
                  <span className="tabular-nums">{t.num(n)}</span> · {l}
                </span>
                <span className="sr-only">{l}{n === step ? t.chrome.current : ""}</span>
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
            <SkipForward className="h-4 w-4 rtl:-scale-x-100" aria-hidden /> {t.chrome.nextStep}
          </button>
        )}
      </div>
      <p
        key={`${cycle}-${step}`}
        className={`${styles.captionIn} mt-3 min-h-[3.25rem] text-sm leading-snug text-slate-200 sm:min-h-[1.5rem] sm:text-base`}
        aria-live={active ? "off" : "polite"}
      >
        <strong className="font-semibold text-white">
          <span className="lg:hidden">{t.chrome.stepOf(step, labels.length)}</span>
          {labels[step - 1]}{t.stop}
        </strong>{" "}
        {captions[step - 1]}
      </p>
    </div>
  );
}
