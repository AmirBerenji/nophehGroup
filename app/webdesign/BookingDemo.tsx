"use client";

import { useRef } from "react";
import { Bell, CalendarDays, Check, Home, Lock, MousePointer2, User } from "lucide-react";
import { DemoProgress, DemoSection, DemoStage } from "./demo/DemoParts";
import { useDemoLoop } from "./demo/useDemo";
import styles from "./demo/Demo.module.css";

/* A fictional appointment business. Everything here is invented; nothing is requested or booked. */
const DURATIONS = [3400, 3600, 3800, 4800] as const;
const BRAND = { name: "Fernwood Studio", ink: "#17302a", green: "#1f4d3f", cream: "#f7f2e9", sage: "#e9f0e6", clay: "#c9673a", line: "#e3dccd" };
const SERVICE = { name: "Deep tissue massage", mins: 60, price: "$85" };
const BOOKING = { id: "BK-4821", day: "Thu 18 Dec", time: "10:30", who: "Sample Guest" };
const SLOTS = ["09:00", "09:45", "10:30", "11:15", "13:00", "14:30"];
const OTHERS = [
  { name: "Express facial", mins: 30, price: "$45" },
  { name: "Sports recovery", mins: 45, price: "$70" },
];

const STEPS = [
  { label: "Discover", caption: "A visitor finds a service on the website." },
  { label: "Choose a time", caption: `They pick ${BOOKING.day} at ${BOOKING.time}.` },
  { label: "Confirm", caption: `One tap confirms it. The booking gets the ID ${BOOKING.id}.` },
  { label: "In the app", caption: `The same booking, time and status now appear in the mobile app.` },
];

const font = {} as const; // inherits Plus Jakarta Sans from the page, like the real site would

function Browser({ step, cycle }: { step: number; cycle: number }) {
  return (
    <div className={`${styles.surface} min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0b1d26] shadow-2xl`} data-focus={step < 4}>
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/5 px-3 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <i className="h-2.5 w-2.5 rounded-full bg-white/25" /><i className="h-2.5 w-2.5 rounded-full bg-white/25" /><i className="h-2.5 w-2.5 rounded-full bg-white/25" />
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-xs text-slate-300">
          <Lock className="h-3 w-3 shrink-0" aria-hidden /> <span className="truncate">fernwood.example<span className="hidden sm:inline">/{step === 1 ? "services" : "book"}</span></span>
        </span>
      </div>

      {/* Light, fictional site. Fixed height so the panes can crossfade without any layout shift. */}
      <div className="flex h-[27rem] flex-col overflow-hidden text-left sm:h-[26rem]" style={{ background: BRAND.cream, color: BRAND.ink, ...font }}>
        <header className="flex items-center justify-between px-4 py-3 sm:px-6" style={{ borderBottom: `1px solid ${BRAND.line}` }}>
          <span className="text-base font-extrabold tracking-tight" style={{ color: BRAND.green }}>{BRAND.name}</span>
          <span className="hidden gap-4 text-xs font-semibold sm:flex" style={{ color: "#4b5d56" }}><span>Services</span><span>About</span><span>Contact</span></span>
          <span className="rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: BRAND.green }}>Book</span>
        </header>

        <div className="relative min-h-0 flex-1">
        {/* 1 · Discover */}
        <div className={styles.pane} data-on={step === 1} aria-hidden={step !== 1}>
          <div key={`p1-${cycle}`} className="relative h-full px-4 pt-5 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: BRAND.clay }}>Our services</p>
            <h4 className="mt-1 text-xl font-extrabold leading-tight sm:text-2xl">Restore, in an hour.</h4>
            <ul className="mt-4 space-y-2.5">
              <li className={`${styles.pick} flex items-center justify-between rounded-xl px-3.5 py-3`} style={{ background: BRAND.sage, boxShadow: `0 0 0 2px ${BRAND.green}` }}>
                <div><p className="text-sm font-bold">{SERVICE.name}</p><p className="text-xs" style={{ color: "#4b5d56" }}>{SERVICE.mins} min · {SERVICE.price}</p></div>
                <span className="rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: BRAND.green }}>Choose</span>
              </li>
              {OTHERS.map((o) => (
                <li key={o.name} className="flex items-center justify-between rounded-xl bg-white px-3.5 py-3" style={{ boxShadow: `0 0 0 1px ${BRAND.line}` }}>
                  <div><p className="text-sm font-bold">{o.name}</p><p className="text-xs" style={{ color: "#4b5d56" }}>{o.mins} min · {o.price}</p></div>
                  <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ color: BRAND.green, boxShadow: `0 0 0 1px ${BRAND.green}` }}>Choose</span>
                </li>
              ))}
            </ul>
            <MousePointer2 className={styles.cursor} style={{ left: 0, top: 0, ["--x0" as string]: "230px", ["--y0" as string]: "300px", ["--x1" as string]: "250px", ["--y1" as string]: "150px", color: BRAND.ink, fill: "#fff" }} aria-hidden />
          </div>
        </div>

        {/* 2 · Choose a time */}
        <div className={styles.pane} data-on={step === 2} aria-hidden={step !== 2}>
          <div key={`p2-${cycle}`} className="h-full px-4 pt-5 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: BRAND.clay }}>{SERVICE.name} · {SERVICE.mins} min</p>
            <h4 className="mt-1 text-xl font-extrabold leading-tight sm:text-2xl">Pick a time</h4>
            <div className="mt-3 flex gap-2 text-xs font-bold">
              {["Wed 17 Dec", BOOKING.day, "Fri 19 Dec"].map((d) => (
                <span key={d} className="rounded-full px-3 py-1.5" style={d === BOOKING.day ? { background: BRAND.green, color: "#fff" } : { background: "#fff", boxShadow: `0 0 0 1px ${BRAND.line}` }}>{d}</span>
              ))}
            </div>
            <ul className="mt-4 grid grid-cols-3 gap-2">
              {SLOTS.map((t) => (
                <li key={t} className={`${t === BOOKING.time ? styles.pickTime : ""} rounded-xl py-3 text-center text-sm font-bold`} style={t === BOOKING.time ? { background: BRAND.green, color: "#fff" } : { background: "#fff", boxShadow: `0 0 0 1px ${BRAND.line}` }}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3 · Confirm */}
        <div className={styles.pane} data-on={step === 3} aria-hidden={step !== 3}>
          <div key={`p3-${cycle}`} className="h-full px-4 pt-5 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: BRAND.clay }}>Review and confirm</p>
            <div className="mt-3 rounded-xl bg-white p-4" style={{ boxShadow: `0 0 0 1px ${BRAND.line}` }}>
              <p className="text-base font-extrabold">{SERVICE.name}</p>
              <p className="mt-1 text-sm" style={{ color: "#4b5d56" }}>{BOOKING.day} · {BOOKING.time} · {SERVICE.mins} min</p>
              <p className="mt-1 text-sm" style={{ color: "#4b5d56" }}>{BOOKING.who} · {SERVICE.price}</p>
            </div>
            <div className={`${styles.confirmBtn} mt-4 rounded-xl py-3 text-center text-sm font-extrabold text-white`} style={{ background: BRAND.green }}>Confirm booking</div>
            <div className={`${styles.okIn} mt-3 flex items-center gap-2 rounded-xl px-3.5 py-3 text-sm font-bold`} style={{ background: BRAND.sage, color: BRAND.green }}>
              <Check className="h-4 w-4" aria-hidden /> Booking confirmed · {BOOKING.id}
            </div>
          </div>
        </div>
        {/* step 4: the site keeps showing the confirmation while attention moves to the phone */}
        <div className={styles.pane} data-on={step === 4} aria-hidden={step !== 4}>
          <div className="h-full px-4 pt-5 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: BRAND.clay }}>You&rsquo;re booked</p>
            <div className="mt-3 rounded-xl p-4" style={{ background: BRAND.sage, color: BRAND.green }}>
              <p className="flex items-center gap-2 text-sm font-extrabold"><Check className="h-4 w-4" aria-hidden /> Booking confirmed · {BOOKING.id}</p>
              <p className="mt-1 text-sm">{BOOKING.day} · {BOOKING.time}</p>
              <p className="mt-2 text-xs" style={{ color: "#4b5d56" }}>Also available in the Fernwood app.</p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

function Phone({ step, cycle }: { step: number; cycle: number }) {
  const booked = step === 4;
  return (
    <div className={`${styles.surface} mx-auto w-full max-w-[17.5rem] shrink-0 rounded-[2.4rem] border border-white/20 bg-[#050d12] p-2 shadow-2xl`} data-focus={booked}>
      <div className="relative h-[30rem] overflow-hidden rounded-[1.9rem]" style={{ background: BRAND.cream, color: BRAND.ink, ...font }}>
        {/* status bar + island */}
        <div className="flex items-center justify-between px-5 pt-3 text-[11px] font-bold">
          <span>9:41</span>
          <span className="h-4 w-16 rounded-full bg-black" aria-hidden />
          <span aria-hidden>●●●</span>
        </div>

        {/* push notification */}
        {booked && (
          <div key={`n-${cycle}`} className={`${styles.notif} absolute inset-x-3 top-9 z-10 rounded-2xl bg-white/95 p-3 shadow-lg`} style={{ boxShadow: `0 10px 30px -10px rgba(0,0,0,.4), 0 0 0 1px ${BRAND.line}` }}>
            <p className="flex items-center gap-1.5 text-[11px] font-bold" style={{ color: BRAND.green }}><Bell className="h-3 w-3" aria-hidden /> {BRAND.name}</p>
            <p className="mt-0.5 text-xs font-semibold">Booking confirmed · {BOOKING.id}</p>
          </div>
        )}

        <div className="px-4 pt-4">
          <p className="text-xs font-semibold" style={{ color: "#4b5d56" }}>Good morning</p>
          <p className="text-xl font-extrabold leading-tight">Hi, {BOOKING.who.split(" ")[0]}</p>

          <p className="mt-5 text-[11px] font-bold uppercase tracking-widest" style={{ color: BRAND.clay }}>Upcoming</p>
          <div className="relative mt-2 h-[13.5rem]">
            {/* before: empty state */}
            <div className={styles.pane} data-on={!booked} aria-hidden={booked}>
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed px-4 text-center" style={{ borderColor: "#cfc6b4" }}>
                <CalendarDays className="h-7 w-7" style={{ color: "#9aa79f" }} aria-hidden />
                <p className="mt-2 text-sm font-bold">No bookings yet</p>
                <p className="mt-0.5 text-xs" style={{ color: "#4b5d56" }}>New bookings from the website show up here.</p>
              </div>
            </div>
            {/* after: the same booking */}
            <div className={styles.pane} data-on={booked} aria-hidden={!booked}>
              <div key={`b-${cycle}`} className={`${styles.bookIn} rounded-2xl p-4 text-white`} style={{ background: BRAND.green }}>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-widest opacity-80">{BOOKING.id}</span>
                  <span className="rounded-full px-2.5 py-1 text-[11px] font-extrabold" style={{ background: BRAND.sage, color: BRAND.green }}>Confirmed</span>
                </div>
                <p className="mt-3 text-lg font-extrabold leading-tight">{SERVICE.name}</p>
                <p className="mt-1 text-sm opacity-90">{BOOKING.day} · {BOOKING.time}</p>
                <p className="mt-0.5 text-xs opacity-75">{SERVICE.mins} min · {BRAND.name}</p>
                <div className="mt-4 rounded-xl py-2 text-center text-xs font-extrabold" style={{ background: "rgba(255,255,255,.16)" }}>Add to calendar</div>
              </div>
            </div>
          </div>
        </div>

        {/* tab bar */}
        <div className="absolute inset-x-0 bottom-0 flex justify-around border-t bg-white/80 px-2 pb-4 pt-2 text-[10px] font-bold" style={{ borderColor: BRAND.line }}>
          {[{ i: Home, l: "Home", on: true }, { i: CalendarDays, l: "Bookings" }, { i: User, l: "Profile" }].map(({ i: I, l, on }) => (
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
  const panelRef = useRef<HTMLDivElement>(null);
  const loop = useDemoLoop(panelRef, DURATIONS);
  const { step, cycle } = loop;

  return (
    <DemoSection
      id="booking-demo"
      eyebrow="WEBSITE + MOBILE APP"
      title="One booking, from web to app."
      intro="A visitor books on the website and sees the same appointment, with the same ID and time, in the mobile app."
      srTitle="Website and mobile app: one booking, from web to app"
      panelRef={panelRef}
    >
      <DemoStage phase={loop.phase} active={loop.active}>
        <DemoProgress
          label="Booking steps"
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
        <p className="mt-5 text-center text-xs text-slate-400">Fictional business and made-up booking. Nothing is requested, stored or booked.</p>
      </DemoStage>
    </DemoSection>
  );
}
