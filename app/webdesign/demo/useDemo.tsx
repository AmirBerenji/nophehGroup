"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";
import { Pause, Play } from "lucide-react";
import styles from "./Demo.module.css";

/* One small context so the three demos behave as a collection:
   a single pause switch, and a record of which demos are on screen. */
type Ctx = { paused: boolean; report: (id: string, visible: boolean) => void };
const DemoCtx = createContext<Ctx>({ paused: false, report: () => {} });

export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState<string[]>([]);
  const reduced = useReducedMotion();
  const report = useCallback((id: string, v: boolean) => {
    setVisible((prev) => (prev.includes(id) === v ? prev : v ? [...prev, id] : prev.filter((x) => x !== id)));
  }, []);
  const show = visible.length > 0 && !reduced;

  return (
    <DemoCtx.Provider value={{ paused, report }}>
      {/* Discreet, keyboard-reachable switch for every demo. Only present while a demo is on screen. */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        tabIndex={show ? 0 : -1}
        aria-hidden={!show}
        className={`${styles.pauseBtn} glass-strong fixed bottom-4 left-4 z-40 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-semibold text-slate-100 sm:text-sm`}
        data-show={show}
      >
        {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
        {paused ? "Resume animations" : "Pause animations"}
      </button>
      {children}
    </DemoCtx.Provider>
  );
}

/**
 * The shared clock for a looping demo.
 * durations[i] = how long step i+1 is shown. After the last step the scene fades out,
 * resets (instantly, while hidden) and fades back in on step 1 with `cycle` bumped.
 * The clock only runs while the demo is on screen, the tab is visible, nobody paused it,
 * and the visitor hasn't asked for reduced motion.
 */
const FADE_MS = 450;
export function useDemoLoop(ref: RefObject<HTMLElement | null>, durations: readonly number[]) {
  const { paused, report } = useContext(DemoCtx);
  const reduced = useReducedMotion();
  const id = useId();
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [step, setStep] = useState(1);
  const [cycle, setCycle] = useState(0);
  const [phase, setPhase] = useState<"play" | "out" | "reset">("play");
  const n = durations.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        report(id, e.isIntersecting);
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      report(id, false);
    };
  }, [ref, report, id]);

  useEffect(() => {
    const on = () => setTabVisible(document.visibilityState === "visible");
    on();
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);

  const active = inView && tabVisible && !paused && !reduced;

  useEffect(() => {
    if (!active) return;
    let t: number;
    if (phase === "play") {
      t = window.setTimeout(() => (step < n ? setStep(step + 1) : setPhase("out")), durations[step - 1]);
    } else if (phase === "out") {
      t = window.setTimeout(() => {
        setStep(1);
        setCycle((c) => c + 1);
        setPhase("reset");
      }, FADE_MS);
    } else {
      t = window.setTimeout(() => setPhase("play"), 90);
    }
    return () => window.clearTimeout(t);
  }, [active, phase, step, n, durations]);

  /** Manual stepping, used only under reduced motion. */
  const next = useCallback(() => setStep((s) => (s % n) + 1), [n]);

  return { step, cycle, phase, active, reduced, next, ms: durations[step - 1], total: n };
}
