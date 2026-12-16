"use client";

import { useCallback, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Boxes, Check, ContactRound, UserRound, Warehouse } from "lucide-react";
import { DemoProgress, DemoSection, DemoStage } from "./demo/DemoParts";
import { useDemoLoop } from "./demo/useDemo";
import styles from "./WarehouseWorkflow.module.css";

/* ------------------------------------------------------------------ */
/* Sample data. Illustrative only: not connected to any live system.   */
/* ------------------------------------------------------------------ */
type Step = 1 | 2 | 3 | 4 | 5;
const DURATIONS = [3200, 3400, 3200, 3400, 3800] as const; // how long each step is shown; step 5 doubles as the "shipped" hold
const ORDER = { units: 5, customer: "Sample Customer" };
const orderId = (cycle: number) => `#${1042 + cycle}`;
const WAREHOUSES = [
  { key: "A", stock: 2 },
  { key: "B", stock: 8 },
  { key: "C", stock: 0 },
] as const;
type WKey = (typeof WAREHOUSES)[number]["key"];
const PIPS = 10;

const STEPS: { label: string; caption: string }[] = [
  { label: "New order", caption: "A sample order appears in the CRM and reaches Inventory & Orders." },
  { label: "Check stock", caption: "Inventory & Orders checks all three warehouses. The order needs 5 units." },
  { label: "Reserve stock", caption: "Warehouse B has enough stock, so 5 units are reserved there." },
  { label: "Dispatch", caption: "The shipment leaves Warehouse B. Its stock updates and the status returns to the CRM." },
  { label: "Customer update", caption: "The same order now shows Shipped on the customer record." },
];

const CRM_STATUS = ["New", "Checking stock", "Stock reserved", "Dispatched", "Shipped"];
const INV_LINE = [
  "Order received from the CRM",
  "Checking all three warehouses",
  "5 units reserved at Warehouse B",
  "Shipment created, stock updated",
  "Order complete",
];

type CId = "order" | "status" | "checkA" | "checkB" | "checkC" | "ship" | "sync";
type CState = "off" | "active" | "done";

/** Which connectors are drawn, per step. Active = being traced now; done = part of the finished route. */
function connectorState(id: CId, step: Step): CState {
  switch (id) {
    case "order":
      return step === 1 ? "active" : "done";
    case "checkA":
    case "checkC":
      return step === 2 ? "active" : "off";
    case "checkB":
      return step === 2 || step === 3 ? "active" : step >= 4 ? "done" : "off";
    case "ship":
      return step === 4 ? "active" : step === 5 ? "done" : "off";
    case "status":
      return step === 4 ? "active" : step === 5 ? "done" : "off";
    case "sync":
      return step === 5 ? "active" : "off";
  }
}
const DELAY: Record<CId, number> = { order: 0, checkA: 0, checkB: 90, checkC: 180, ship: 0, status: 520, sync: 0, };

type NodeLevel = "true" | "route" | "false";
function nodeLevel(node: "crm" | "cust" | "inv" | WKey, step: Step): NodeLevel {
  const active: Record<Step, string[]> = {
    1: ["crm", "inv"],
    2: ["inv", "A", "B", "C"],
    3: ["inv", "B"],
    4: ["B", "inv", "crm"],
    5: ["crm", "cust", "B"],
  };
  if (active[step].includes(node)) return "true";
  if (step === 5 && node === "inv") return "route";
  return "false";
}

/** In-stock figure and pip states for one warehouse at a given step. */
function warehouseView(key: WKey, step: Step) {
  const base = WAREHOUSES.find((w) => w.key === key)!.stock;
  const isB = key === "B";
  const pips: ("unknown" | "empty" | "on" | "reserved" | "gone")[] = Array(PIPS).fill("empty");
  if (step < 2) return { stock: null as number | null, verdict: "", pips: pips.map(() => "unknown" as const) };
  let stock = base;
  let verdict = base >= ORDER.units ? "Enough" : base === 0 ? "None" : "Short";
  for (let i = 0; i < base; i++) pips[i] = "on";
  if (isB && step === 3) {
    for (let i = 0; i < 5; i++) pips[i] = "reserved";
    verdict = "5 reserved";
  }
  if (isB && step >= 4) {
    stock = base - 5;
    for (let i = 0; i < 5; i++) pips[i] = "gone";
    verdict = step === 4 ? "5 dispatched" : "5 shipped";
  }
  return { stock, verdict, pips };
}

/* ------------------------------------------------------------------ */
/* Geometry                                                            */
/* ------------------------------------------------------------------ */
type Box = { l: number; t: number; w: number; h: number; r: number; b: number };
type Pt = { x: number; y: number };
type Geo = { w: number; h: number; paths: Record<CId, string>; ends: Record<CId, [Pt, Pt]> };

const port = (b: Box, side: "l" | "r" | "t" | "b", f: number): Pt =>
  side === "l" ? { x: b.l, y: b.t + b.h * f }
  : side === "r" ? { x: b.r, y: b.t + b.h * f }
  : side === "t" ? { x: b.l + b.w * f, y: b.t }
  : { x: b.l + b.w * f, y: b.b };

const curve = (a: Pt, b: Pt) => {
  const mx = (a.x + b.x) / 2;
  return `M${a.x} ${a.y}C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`;
};


/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */
function NodeCard({
  id,
  level,
  tone = "teal",
  setRef,
  className = "",
  children,
}: {
  id: string;
  level: NodeLevel;
  tone?: "teal" | "orange";
  setRef?: (el: HTMLElement | null) => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div ref={setRef} data-node={id} data-a={level} data-tone={tone} className={`${styles.node} glass relative rounded-2xl p-4 sm:p-5 ${className}`}>
      {children}
    </div>
  );
}

const Chip = ({ children, tone = "mute" }: { children: ReactNode; tone?: "mute" | "teal" | "orange" }) => (
  <span
    className={`inline-flex min-h-6 items-center rounded-full px-2.5 text-xs font-semibold whitespace-nowrap ${
      tone === "teal" ? "bg-[#4fd0ee]/15 text-[#8fe9ff]" : tone === "orange" ? "bg-[#fc8500]/15 text-[#ffb15c]" : "bg-white/10 text-slate-300"
    }`}
  >
    {children}
  </span>
);

const Head = ({ icon, title, sub, warm }: { icon: ReactNode; title: string; sub?: string; warm?: boolean }) => (
  <div className="flex items-center gap-2.5">
    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 ${warm ? "text-[#ffb15c]" : "text-[#8fe9ff]"}`}>{icon}</span>
    <div>
      <h3 className="text-base font-bold text-white">{title}</h3>
      {sub && <p className="text-xs text-slate-300">{sub}</p>}
    </div>
  </div>
);

type Setter = ((k: string) => (el: HTMLElement | null) => void) | undefined;

function CrmCard({ step, id, set }: { step: Step; id: string; set?: Setter }) {
  return (
    <NodeCard id="crm" level={nodeLevel("crm", step)} setRef={set?.("crm")}>
      <Head icon={<ContactRound className="h-5 w-5" aria-hidden />} title="CRM" sub="Customer management" />
      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-black/20 px-3 py-2.5">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white">Order {id}</p>
          <p className="text-xs text-slate-300">{ORDER.units} units · {ORDER.customer}</p>
        </div>
        <Chip tone={step === 5 ? "teal" : "mute"}>{CRM_STATUS[step - 1]}</Chip>
      </div>
    </NodeCard>
  );
}

function InvCard({ step, id, set }: { step: Step; id: string; set?: Setter }) {
  return (
    <NodeCard id="inv" level={nodeLevel("inv", step)} setRef={set?.("inv")}>
      <Head icon={<Boxes className="h-5 w-5" aria-hidden />} title="Inventory & Orders" sub="Shared across all warehouses" />
      <div className="mt-4 rounded-xl bg-black/20 px-3 py-2.5">
        <p className="text-sm font-semibold text-white">Order {id} · needs {ORDER.units} units</p>
        <p className="mt-0.5 min-h-[2.5rem] text-xs leading-snug text-slate-300 sm:min-h-[1.25rem]">{INV_LINE[step - 1]}</p>
      </div>
    </NodeCard>
  );
}

function CustCard({ step, id, set }: { step: Step; id: string; set?: Setter }) {
  return (
    <NodeCard id="cust" level={nodeLevel("cust", step)} setRef={set?.("cust")}>
      <Head icon={<UserRound className="h-5 w-5" aria-hidden />} title="Customer Record" sub={ORDER.customer} />
      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-black/20 px-3 py-2.5">
        <p className="text-sm font-semibold text-white">Order {id}</p>
        <Chip tone={step === 5 ? "teal" : "mute"}>
          {step === 5 && <Check className="mr-1 h-3.5 w-3.5" aria-hidden />}
          {step === 5 ? "Shipped" : "Pending"}
        </Chip>
      </div>
    </NodeCard>
  );
}

const Pips = ({ pips, cols = 10 }: { pips: string[]; cols?: number }) => (
  <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }} aria-hidden>
    {pips.map((p, i) => (
      <span key={i} className={styles.pip} data-p={p} />
    ))}
  </div>
);

/** Short vertical connector for the phone layout. */
function VLink({ s, up = false, k }: { s: CState; up?: boolean; k: string }) {
  return (
    <div className={styles.vlink} data-s={s} aria-hidden>
      {s === "active" && <span key={k} className={styles.vdot} data-up={up} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */
export default function WarehouseWorkflow() {
  const panelRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const nodes = useRef<Record<string, HTMLElement | null>>({});
  const loop = useDemoLoop(panelRef, DURATIONS);
  const { cycle, reduced } = loop;
  const step = loop.step as Step;
  const [geo, setGeo] = useState<Geo | null>(null);
  const setNode = useCallback((k: string) => (el: HTMLElement | null) => { nodes.current[k] = el; }, []);

  /* ---- desktop connector geometry, measured from the real layout ---- */
  const compute = useCallback(() => {
    const c = sceneRef.current;
    if (!c) return;
    const cb = c.getBoundingClientRect();
    if (cb.width === 0) return; // the desktop scene is hidden on phones and tablets
    const box = (k: string): Box | null => {
      const e = nodes.current[k];
      if (!e) return null;
      const b = e.getBoundingClientRect();
      return { l: b.left - cb.left, t: b.top - cb.top, w: b.width, h: b.height, r: b.right - cb.left, b: b.bottom - cb.top };
    };
    const crm = box("crm"), cust = box("cust"), inv = box("inv"), A = box("A"), B = box("B"), C = box("C");
    if (!crm || !cust || !inv || !A || !B || !C) return;
    const defs: Record<CId, [Pt, Pt]> = {
      order: [port(crm, "r", 0.3), port(inv, "l", 0.3)],
      status: [port(inv, "l", 0.72), port(crm, "r", 0.72)],
      checkA: [port(inv, "r", 0.22), port(A, "l", 0.42)],
      checkB: [port(inv, "r", 0.5), port(B, "l", 0.3)],
      checkC: [port(inv, "r", 0.78), port(C, "l", 0.42)],
      ship: [port(B, "l", 0.72), port(inv, "r", 0.86)],
      sync: [port(crm, "b", 0.5), port(cust, "t", 0.5)],
    };
    const paths = {} as Record<CId, string>;
    const ends = {} as Record<CId, [Pt, Pt]>;
    (Object.keys(defs) as CId[]).forEach((id) => {
      const [a, b] = defs[id];
      ends[id] = [a, b];
      paths[id] = id === "sync" ? `M${a.x} ${a.y}L${b.x} ${b.y}` : curve(a, b);
    });
    const next: Geo = { w: Math.round(cb.width), h: Math.round(cb.height), paths, ends };
    setGeo((prev) => (prev && JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
  }, []);

  useLayoutEffect(() => {
    compute();
    const c = sceneRef.current;
    if (!c) return;
    const ro = new ResizeObserver(compute);
    ro.observe(c);
    Object.values(nodes.current).forEach((n) => n && ro.observe(n));
    window.addEventListener("resize", compute);
    document.fonts?.ready.then(compute);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", compute);
    };
  }, [compute]);

  const id = orderId(cycle);
  const wv = (k: WKey) => warehouseView(k, step);
  const mobileLinks = {
    top: (step === 1 || step === 4 ? "active" : step >= 2 ? "done" : "off") as CState,
    mid: (step >= 2 && step <= 4 ? "active" : step === 5 ? "done" : "off") as CState,
    bottom: (step === 5 ? "active" : "off") as CState,
  };

  return (
    <DemoSection
      id="warehouse-workflow"
      eyebrow="WAREHOUSE & CRM INTEGRATION"
      title="Three warehouses. One connected workflow."
      intro="We connected three warehouses with inventory, orders, and CRM so teams can follow an order from stock check to customer update."
      srTitle="Warehouse and CRM integration: three warehouses, one connected workflow"
      panelRef={panelRef}
    >
      <DemoStage phase={loop.phase} active={loop.active}>
        <DemoProgress
          label="Workflow steps"
          labels={STEPS.map((s) => s.label)}
          captions={STEPS.map((s) => s.caption)}
          step={step}
          cycle={cycle}
          active={loop.active}
          reduced={reduced}
          ms={loop.ms}
          onNext={loop.next}
        />

        {/* Desktop: the full diagram with measured connectors */}
        <div ref={sceneRef} className="relative mt-8 hidden lg:block">
          {geo && (
            <svg className="pointer-events-none absolute inset-0 z-0 overflow-visible" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden>
              {(Object.keys(geo.paths) as CId[]).map((cid) => {
                const st = connectorState(cid, step);
                const [a, b] = geo.ends[cid];
                return (
                  <g key={cid}>
                    <path d={geo.paths[cid]} className={styles.base} />
                    <circle cx={a.x} cy={a.y} r={2.5} className={styles.port} data-s={st} />
                    <circle cx={b.x} cy={b.y} r={2.5} className={styles.port} data-s={st} />
                    <path d={geo.paths[cid]} pathLength={1} className={styles.flow} data-s={st} style={{ "--d": `${DELAY[cid]}ms` } as CSSProperties} />
                  </g>
                );
              })}
            </svg>
          )}
          {geo && !reduced && (
            <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
              {(Object.keys(geo.paths) as CId[]).map((cid) =>
                connectorState(cid, step) === "active" ? (
                  <span key={`${cid}-${step}-${cycle}`} className={styles.dot} style={{ offsetPath: `path("${geo.paths[cid]}")`, "--d": `${DELAY[cid]}ms` } as CSSProperties} />
                ) : null
              )}
            </div>
          )}

          <div className="relative z-10 grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)] gap-x-[clamp(64px,9vw,128px)]">
            <div className="flex flex-col justify-between gap-16">
              <CrmCard step={step} id={id} set={setNode} />
              <CustCard step={step} id={id} set={setNode} />
            </div>
            <div className="flex flex-col justify-center">
              <InvCard step={step} id={id} set={setNode} />
            </div>
            <div className="flex flex-col gap-4">
              {WAREHOUSES.map((w) => {
                const v = wv(w.key);
                const isB = w.key === "B";
                return (
                  <NodeCard key={w.key} id={`wh-${w.key}`} level={nodeLevel(w.key, step)} tone={isB ? "orange" : "teal"} setRef={setNode(w.key)}>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 ${isB && step >= 3 ? "text-[#ffb15c]" : "text-[#8fe9ff]"}`}><Warehouse className="h-5 w-5" aria-hidden /></span>
                        <h3 className="whitespace-nowrap text-base font-bold text-white">Warehouse {w.key}</h3>
                      </div>
                      <span className="min-h-6">
                        {v.verdict && <Chip tone={isB && step >= 3 ? "orange" : isB && step === 2 ? "teal" : "mute"}>{v.verdict}</Chip>}
                      </span>
                    </div>
                    <div className="mt-3 rounded-xl bg-black/20 px-3 py-2.5">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs text-slate-300">In stock</span>
                        <span className="text-sm font-semibold tabular-nums text-white">{v.stock === null ? "–" : `${v.stock} ${v.stock === 1 ? "unit" : "units"}`}</span>
                      </div>
                      <div className="mt-2"><Pips pips={v.pips} /></div>
                    </div>
                  </NodeCard>
                );
              })}
            </div>
          </div>
        </div>

        {/* Phones and tablets: its own vertical composition, CRM → Inventory → three warehouses → Customer Record */}
        <div className="mx-auto mt-5 flex max-w-md flex-col lg:hidden">
          <CrmCard step={step} id={id} />
          <VLink s={mobileLinks.top} up={step === 4} k={`t-${cycle}-${step}`} />
          <InvCard step={step} id={id} />
          <VLink s={mobileLinks.mid} k={`m-${cycle}-${step}`} />
          <div className="grid grid-cols-3 gap-2" role="group" aria-label="Warehouses">
            {WAREHOUSES.map((w) => {
              const v = wv(w.key);
              const isB = w.key === "B";
              return (
                <div
                  key={w.key}
                  data-node={`m-wh-${w.key}`}
                  data-a={nodeLevel(w.key, step)}
                  data-tone={isB ? "orange" : "teal"}
                  className={`${styles.node} glass min-w-0 rounded-2xl p-2.5`}
                >
                  <div className="flex items-center gap-1.5">
                    <Warehouse className={`h-4 w-4 shrink-0 ${isB && step >= 3 ? "text-[#ffb15c]" : "text-[#8fe9ff]"}`} aria-hidden />
                    <h3 className="text-sm font-bold leading-none text-white"><span className="sr-only">Warehouse </span>{w.key}</h3>
                  </div>
                  <p className="mt-2 text-sm font-semibold tabular-nums text-white">
                    {v.stock === null ? "–" : v.stock}
                    <span className="ml-1 text-[11px] font-medium text-slate-300">{v.stock === 1 ? "unit" : "units"}</span>
                  </p>
                  <div className="mt-2"><Pips pips={v.pips} cols={5} /></div>
                  <p className="mt-2 min-h-[1.1rem] text-[11px] font-semibold leading-tight text-slate-300">{v.verdict}</p>
                </div>
              );
            })}
          </div>
          <VLink s={mobileLinks.bottom} k={`b-${cycle}-${step}`} />
          <CustCard step={step} id={id} />
        </div>
      </DemoStage>
    </DemoSection>
  );
}
