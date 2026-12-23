"use client";

import { useRef } from "react";
import { Bell, CalendarDays, Check, Home, Lock, MousePointer2, User } from "lucide-react";
import { DemoProgress, DemoSection, DemoStage } from "./demo/DemoParts";
import { useDemoLoop, useDemoText } from "./demo/useDemo";
import styles from "./demo/Demo.module.css";

/* A fictional appointment business. Everything here is invented; nothing is requested or booked. */
const DURATIONS = [1100, 1600, 1600, 1800] as const;
const BRAND = { name: "Fernwood Studio", ink: "#17302a", green: "#1f4d3f", cream: "#f7f2e9", sage: "#e9f0e6", clay: "#c9673a", line: "#e3dccd" };
const BOOKING = { id: "BK-4821", time: "10:30" };
const SLOTS = ["09:00", "09:45", "10:30", "11:15", "13:00", "14:30"];
/** Names and labels come from the language dictionary; prices, minutes and codes are sample data. */
const PRICES = { deep: "$85", facial: "$45", sports: "$70" };
const MINS = { deep: 60, facial: 30, sports: 45 };
/** Clock times and prices are Latin in every language; this keeps them from being reordered inside right-to-left text. */
const L = ({ children }: { children: string }) => <bdi dir="ltr">{children}</bdi>;

const font = {} as const; // inherits Plus Jakarta Sans from the page, like the real site would

function Browser({ step, cycle }: { step: number; cycle: number }) {
  const t = useDemoText();
  const b = t.booking;
  const rtl = t.dir === "rtl";
  const SERVICE = { name: b.services.deep, mins: MINS.deep, price: PRICES.deep };
  const OTHERS = [
    { name: b.services.facial, mins: MINS.facial, price: PRICES.facial },
    { name: b.services.sports, mins: MINS.sports, price: PRICES.sports },
  ];
  const day = b.days[1];
  return (
    <div className={`${styles.surface} min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0b1d26] shadow-2xl`} data-focus={step < 4}>
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/5 px-3 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <i className="h-2.5 w-2.5 rounded-full bg-white/25" /><i className="h-2.5 w-2.5 rounded-full bg-white/25" /><i className="h-2.5 w-2.5 rounded-full bg-white/25" />
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-xs text-slate-300">
          <Lock className="h-3 w-3 shrink-0" aria-hidden /> <span className="truncate" dir="ltr">fernwood.example<span className="hidden sm:inline">/{step === 1 ? "services" : "book"}</span></span>
        </span>
      </div>

      {/* Light, fictional site. Fixed height so the panes can crossfade without any layout shift. */}
      <div className="flex h-[27rem] flex-col overflow-hidden text-start sm:h-[26rem]" style={{ background: BRAND.cream, color: BRAND.ink, ...font }}>
        <header className="flex items-center justify-between px-4 py-3 sm:px-6" style={{ borderBottom: `1px solid ${BRAND.line}` }}>
          <span className="text-base font-extrabold tracking-tight" style={{ color: BRAND.green }}>{BRAND.name}</span>
          <span className="hidden gap-4 text-xs font-semibold sm:flex" style={{ color: "#4b5d56" }}><span>{b.nav[0]}</span><span>{b.nav[1]}</span><span>{b.nav[2]}</span></span>
          <span className="rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: BRAND.green }}>{b.book}</span>
        </header>

        <div className="relative min-h-0 flex-1">
        {/* 1 · Discover */}
        <div className={styles.pane} data-on={step === 1} aria-hidden={step !== 1}>
          <div key={`p1-${cycle}`} className="relative h-full px-3 pt-4 sm:px-6 sm:pt-5">
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: BRAND.clay }}>{b.ourServices}</p>
            <h4 className="mt-1 text-xl font-extrabold leading-tight sm:text-2xl">{b.headline}</h4>
            <ul className="mt-4 space-y-2.5">
              <li className={`${styles.pick} flex items-center justify-between rounded-xl px-3.5 py-3`} style={{ background: BRAND.sage, boxShadow: `0 0 0 2px ${BRAND.green}` }}>
                <div><p className="text-sm font-bold">{SERVICE.name}</p><p className="text-xs" style={{ color: "#4b5d56" }}>{b.minutes(SERVICE.mins)} · <L>{SERVICE.price}</L></p></div>
                <span className="rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: BRAND.green }}>{b.choose}</span>
              </li>
              {OTHERS.map((o) => (
                <li key={o.name} className="flex items-center justify-between rounded-xl bg-white px-3.5 py-3" style={{ boxShadow: `0 0 0 1px ${BRAND.line}` }}>
                  <div><p className="text-sm font-bold">{o.name}</p><p className="text-xs" style={{ color: "#4b5d56" }}>{b.minutes(o.mins)} · <L>{o.price}</L></p></div>
                  <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ color: BRAND.green, boxShadow: `0 0 0 1px ${BRAND.green}` }}>{b.choose}</span>
                </li>
              ))}
            </ul>
            <MousePointer2 className={styles.cursor} style={{ left: rtl ? "24%" : "76%", top: "8.2rem", ["--dx" as string]: rtl ? "80px" : "-80px", ["--dy" as string]: "90px", color: BRAND.ink, fill: "#fff" }} aria-hidden />
          </div>
        </div>

        {/* 2 · Choose a time */}
        <div className={styles.pane} data-on={step === 2} aria-hidden={step !== 2}>
          <div key={`p2-${cycle}`} className="relative h-full px-3 pt-4 sm:px-6 sm:pt-5">
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: BRAND.clay }}>{SERVICE.name} · {b.minutes(SERVICE.mins)}</p>
            <h4 className="mt-1 text-xl font-extrabold leading-tight sm:text-2xl">{b.pickTime}</h4>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
              {b.days.map((d) => (
                <span key={d} className="rounded-full px-3 py-1.5" style={d === day ? { background: BRAND.green, color: "#fff" } : { background: "#fff", boxShadow: `0 0 0 1px ${BRAND.line}` }}>{d}</span>
              ))}
            </div>
            <ul className="mt-4 grid grid-cols-3 gap-2">
              {SLOTS.map((tm) => (
                <li key={tm} className={`${tm === BOOKING.time ? styles.pickTime : ""} rounded-xl py-3 text-center text-sm font-bold`} style={tm === BOOKING.time ? { background: BRAND.green, color: "#fff" } : { background: "#fff", boxShadow: `0 0 0 1px ${BRAND.line}` }}><L>{tm}</L></li>
              ))}
            </ul>
            <MousePointer2 className={styles.cursor} style={{ left: rtl ? "20%" : "80%", top: "9.4rem", ["--dx" as string]: rtl ? "70px" : "-70px", ["--dy" as string]: "60px", color: BRAND.ink, fill: "#fff" }} aria-hidden />
          </div>
        </div>

        {/* 3 · Confirm */}
        <div className={styles.pane} data-on={step === 3} aria-hidden={step !== 3}>
          <div key={`p3-${cycle}`} className="h-full px-3 pt-4 sm:px-6 sm:pt-5">
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: BRAND.clay }}>{b.review}</p>
            <div className="mt-3 rounded-xl bg-white p-4" style={{ boxShadow: `0 0 0 1px ${BRAND.line}` }}>
              <p className="text-base font-extrabold">{SERVICE.name}</p>
              <p className="mt-1 text-sm" style={{ color: "#4b5d56" }}>{day} · <L>{BOOKING.time}</L> · {b.minutes(SERVICE.mins)}</p>
              <p className="mt-1 text-sm" style={{ color: "#4b5d56" }}>{b.guest} · <L>{SERVICE.price}</L></p>
            </div>
            <div className={`${styles.confirmBtn} mt-4 rounded-xl py-3 text-center text-sm font-extrabold text-white`} style={{ background: BRAND.green }}>{b.confirmBtn}</div>
            <div className={`${styles.okIn} mt-3 flex items-center gap-2 rounded-xl px-3.5 py-3 text-sm font-bold`} style={{ background: BRAND.sage, color: BRAND.green }}>
              <Check className="h-4 w-4" aria-hidden /> {b.confirmed(BOOKING.id)}
            </div>
          </div>
        </div>
        {/* step 4: the site keeps showing the confirmation while attention moves to the phone */}
        <div className={styles.pane} data-on={step === 4} aria-hidden={step !== 4}>
          <div className="h-full px-3 pt-4 sm:px-6 sm:pt-5">
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: BRAND.clay }}>{b.booked}</p>
            <div className="mt-3 rounded-xl p-4" style={{ background: BRAND.sage, color: BRAND.green }}>
              <p className="flex items-center gap-2 text-sm font-extrabold"><Check className="h-4 w-4" aria-hidden /> {b.confirmed(BOOKING.id)}</p>
              <p className="mt-1 text-sm">{day} · <L>{BOOKING.time}</L></p>
              <p className="mt-2 text-xs" style={{ color: "#4b5d56" }}>{b.alsoApp}</p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

function Phone({ step, cycle }: { step: number; cycle: number }) {
  const t = useDemoText();
  const b = t.booking;
  const booked = step === 4;
  const day = b.days[1];
  return (
    <div className={`${styles.surface} mx-auto w-full max-w-[17.5rem] shrink-0 rounded-[2.4rem] border border-white/20 bg-[#050d12] p-2 shadow-2xl`} data-focus={booked}>
      <div className="relative h-[30rem] overflow-hidden rounded-[1.9rem]" style={{ background: BRAND.cream, color: BRAND.ink, ...font }}>
        {/* status bar + island */}
        <div className="flex items-center justify-between px-5 pt-3 text-[11px] font-bold">
          <span dir="ltr">9:41</span>
          <span className="h-4 w-16 rounded-full bg-black" aria-hidden />
          <span aria-hidden>●●●</span>
        </div>

        {/* push notification */}
        {booked && (
          <div key={`n-${cycle}`} className={`${styles.notif} absolute inset-x-3 top-9 z-10 rounded-2xl bg-white/95 p-3 shadow-lg`} style={{ boxShadow: `0 10px 30px -10px rgba(0,0,0,.4), 0 0 0 1px ${BRAND.line}` }}>
            <p className="flex items-center gap-1.5 text-[11px] font-bold" style={{ color: BRAND.green }}><Bell className="h-3 w-3" aria-hidden /> {BRAND.name}</p>
            <p className="mt-0.5 text-xs font-semibold">{b.confirmed(BOOKING.id)}</p>
          </div>
        )}

        <div className="px-4 pt-4">
          <p className="text-xs font-semibold" style={{ color: "#4b5d56" }}>{b.goodMorning}</p>
          <p className="text-xl font-extrabold leading-tight">{b.hi(b.guestFirst)}</p>

          <p className="mt-5 text-[11px] font-bold uppercase tracking-widest" style={{ color: BRAND.clay }}>{b.upcoming}</p>
          <div className="relative mt-2 h-[13.5rem]">
            {/* before: empty state */}
            <div className={styles.pane} data-on={!booked} aria-hidden={booked}>
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed px-4 text-center" style={{ borderColor: "#cfc6b4" }}>
                <CalendarDays className="h-7 w-7" style={{ color: "#9aa79f" }} aria-hidden />
                <p className="mt-2 text-sm font-bold">{b.none}</p>
                <p className="mt-0.5 text-xs" style={{ color: "#4b5d56" }}>{b.noneHint}</p>
              </div>
            </div>
            {/* after: the same booking */}
            <div className={styles.pane} data-on={booked} aria-hidden={!booked}>
              <div key={`b-${cycle}`} className={`${styles.bookIn} rounded-2xl p-4 text-white`} style={{ background: BRAND.green }}>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-widest opacity-80">{BOOKING.id}</span>
                  <span className="rounded-full px-2.5 py-1 text-[11px] font-extrabold" style={{ background: BRAND.sage, color: BRAND.green }}>{b.statusConfirmed}</span>
                </div>
                <p className="mt-3 text-lg font-extrabold leading-tight">{b.services.deep}</p>
                <p className="mt-1 text-sm opacity-90">{day} · <L>{BOOKING.time}</L></p>
                <p className="mt-0.5 text-xs opacity-75">{b.minutes(MINS.deep)} · {BRAND.name}</p>
                <div className="mt-4 rounded-xl py-2 text-center text-xs font-extrabold" style={{ background: "rgba(255,255,255,.16)" }}>{b.addCalendar}</div>
              </div>
            </div>
          </div>
        </div>

        {/* tab bar */}
        <div className="absolute inset-x-0 bottom-0 flex justify-around border-t bg-white/80 px-2 pb-4 pt-2 text-[10px] font-bold" style={{ borderColor: BRAND.line }}>
          {[{ i: Home, l: b.tabs[0], on: true }, { i: CalendarDays, l: b.tabs[1] }, { i: User, l: b.tabs[2] }].map(({ i: I, l, on }) => (
            <span key={l} className="flex flex-col items-center gap-0.5" style={{ color: on ? BRAND.green : "#8a968f" }}>
              <I className="h-4 w-4" aria-hidden /> {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BookingDemo() {
  const t = useDemoText();
  const b = t.booking;
  const day = b.days[1];
  const STEPS = [
    { label: b.steps[0].label, caption: b.caption.discover },
    { label: b.steps[1].label, caption: b.caption.time(day, BOOKING.time) },
    { label: b.steps[2].label, caption: b.caption.confirm(BOOKING.id) },
    { label: b.steps[3].label, caption: b.caption.app },
  ];
  const panelRef = useRef<HTMLDivElement>(null);
  const loop = useDemoLoop(panelRef, DURATIONS);
  const { step, cycle } = loop;

  return (
    <DemoSection panelRef={panelRef}>
      <DemoStage phase={loop.phase} active={loop.active}>
        <DemoProgress
          label={b.progress}
          labels={STEPS.map((s) => s.label)}
          captions={STEPS.map((s) => s.caption)}
          step={step}
          cycle={cycle}
          active={loop.active}
          reduced={loop.reduced}
          ms={loop.ms}
          onNext={loop.next}
        />
        <div className="mt-6 flex flex-col items-stretch gap-0 lg:mt-8 lg:flex-row lg:items-center lg:gap-0">
          <div className="min-w-0 lg:flex-1"><Browser step={step} cycle={cycle} /></div>
          <div className={styles.sync} data-s={step === 4 ? "on" : "off"} aria-hidden>
            {step === 4 && <span key={`s-${cycle}`} className={styles.ldot} />}
          </div>
          <div className="lg:w-[17.5rem] lg:shrink-0"><Phone step={step} cycle={cycle} /></div>
        </div>
        <p className="mt-5 text-center text-xs text-slate-400">{b.disclaimer}</p>
      </DemoStage>
    </DemoSection>
  );
}
