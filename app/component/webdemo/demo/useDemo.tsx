"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";
import { Pause, Play } from "lucide-react";
import styles from "./Demo.module.css";
import { DEMO_TEXT, type DemoText } from "../../../content/webdemo";
import type { SiteLang } from "../../../lib/lang";

/* One small context so the three demos behave as a collection:
   a single pause switch, and a record of which demos are on screen. */
type Ctx = { paused: boolean; report: (id: string, visible: boolean) => void; toggle: () => void };
const DemoCtx = createContext<Ctx>({ paused: false, report: () => {}, toggle: () => {} });

const TextCtx = createContext<DemoText>(DEMO_TEXT.en);
/** The demo's strings in the page language. */
export const useDemoText = () => useContext(TextCtx);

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

export function DemoProvider({ children, lang = "en" }: { children: ReactNode; lang?: SiteLang }) {
  const [paused, setPaused] = useState(false);
  const report = useCallback(() => {}, []);
  return (
    <TextCtx.Provider value={DEMO_TEXT[lang]}>
      <DemoCtx.Provider value={{ paused, report, toggle: () => setPaused((p) => !p) }}>{children}</DemoCtx.Provider>
    </TextCtx.Provider>
  );
}

/** Discreet pause switch that sits inside the open demo. Hidden under reduced motion (nothing autoplays then). */
export function PauseButton() {
  const { paused, toggle } = useContext(DemoCtx);
  const reduced = useReducedMotion();
  const t = useDemoText();
  if (reduced) return null;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={paused}
      className={`${styles.press} inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-xs font-semibold text-slate-200 hover:bg-white/10 sm:text-sm`}
    >
      {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
      {paused ? t.chrome.resume : t.chrome.pause}
    </button>
  );
}

/**
 * The shared clock for a looping demo.
 * durations[i] = how long step i+1 is shown. After the last step the scene fades out,
 * resets (instantly, while hidden) and fades back in on step 1 with `cycle` bumped.
 * The clock only runs while the demo is on screen, the tab is visible, nobody paused it,
 * and the visitor hasn't asked for reduced motion.
 */
const FADE_MS = 220;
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

  // Start on the very first frame: if the panel is already on screen when it mounts, don't wait for the observer.
  useLayoutEffect(() => {
    const r = ref.current?.getBoundingClientRect();
    if (r && r.bottom > 0 && r.top < window.innerHeight) setInView(true);
  }, [ref]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        report(id, e.isIntersecting);
      },
      { threshold: 0 }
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
      t = window.setTimeout(() => setPhase("play"), 40);
    }
    return () => window.clearTimeout(t);
  }, [active, phase, step, n, durations]);

  /** Manual stepping, used only under reduced motion. */
  const next = useCallback(() => setStep((s) => (s % n) + 1), [n]);

  return { step, cycle, phase, active, reduced, next, ms: durations[step - 1], total: n };
}
