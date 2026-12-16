"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Boxes, Check, Hash, MessageSquare, Sparkles, Webhook } from "lucide-react";
import { DemoProgress, DemoSection, DemoStage } from "./demo/DemoParts";
import { useDemoLoop } from "./demo/useDemo";
import styles from "./demo/Demo.module.css";

/* Mock data only. Read-only story: no live Slack, stock system or AI call is involved. */
const DURATIONS = [1100, 1200, 1300, 1600, 1300] as const;
const SKU = "SKU-204";
const QTY = 12;
const STOCK = [
  { loc: "A", qty: 4 },
  { loc: "B", qty: 7 },
  { loc: "C", qty: 3 },
] as const;
const TOTAL = STOCK.reduce((n, s) => n + s.qty, 0); // 14: plain code, not an LLM guess

const STEPS = [
  { label: "Question", caption: `A teammate asks in Slack: “Can we ship ${QTY} units of ${SKU} today?”` },
  { label: "n8n trigger", caption: "An n8n workflow picks up the message and starts a run." },
  { label: "AI extraction", caption: `AI only reads the sentence and pulls out two fields: ${SKU} and quantity ${QTY}. It does not answer.` },
  { label: "Stock lookup", caption: `n8n reads structured stock for each warehouse, then adds it up with plain code: ${STOCK.map((s) => s.qty).join(" + ")} = ${TOTAL}.` },
  { label: "Slack reply", caption: "The answer goes back to the thread. Read-only: nothing is reserved, posted or purchased." },
];

type NodeDef = { title: string; sub: string; icon: ReactNode; detail: ReactNode };

const Mono = ({ children, tone = "teal" }: { children: ReactNode; tone?: "teal" | "mute" }) => (
  <span className={`rounded-md px-1.5 py-0.5 font-mono text-xs ${tone === "teal" ? "bg-[#4fd0ee]/15 text-[#8fe9ff]" : "bg-white/10 text-slate-200"}`}>{children}</span>
);

const NODES: NodeDef[] = [
  {
    title: "Slack",
    sub: "New message in #warehouse-ops",
    icon: <MessageSquare className="h-5 w-5" aria-hidden />,
    detail: <span className="text-xs text-slate-300">Message from <Mono tone="mute">@maya</Mono> received</span>,
  },
  {
    title: "n8n",
    sub: "Workflow starts",
    icon: <Webhook className="h-5 w-5" aria-hidden />,
    detail: <span className="text-xs text-slate-300">Trigger → extract → look up → reply</span>,
  },
  {
    title: "AI extraction",
    sub: "Understands the question",
    icon: <Sparkles className="h-5 w-5" aria-hidden />,
    detail: (
      <span className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
        <Mono>sku: {SKU}</Mono>
        <Mono>qty: {QTY}</Mono>
      </span>
    ),
  },
  {
    title: "Inventory lookup",
    sub: "Structured stock data, per warehouse",
    icon: <Boxes className="h-5 w-5" aria-hidden />,
    detail: (
      <span className="block text-xs text-slate-300">
        <span className="flex flex-wrap items-center gap-1.5">
          {STOCK.map((s) => (
            <Mono key={s.loc}>{s.loc}: {s.qty}</Mono>
          ))}
        </span>
        <span className="mt-1.5 block">Code node: {STOCK.map((s) => s.qty).join(" + ")} = <strong className="text-white">{TOTAL}</strong> ≥ {QTY}. No LLM guess.</span>
      </span>
    ),
  },
  {
    title: "Slack reply",
    sub: "Answer in the same thread",
    icon: <Check className="h-5 w-5" aria-hidden />,
    detail: <span className="text-xs text-slate-300">Mock reply drafted, not sent anywhere</span>,
  },
];

function Avatar({ children, bot }: { children: ReactNode; bot?: boolean }) {
  return (
    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${bot ? "bg-[#209EBB] text-white" : "bg-[#fc8500]/90 text-[#04141c]"}`} aria-hidden>
      {children}
    </span>
  );
}

export default function SlackStockDemo() {
  const panelRef = useRef<HTMLDivElement>(null);
  const loop = useDemoLoop(panelRef, DURATIONS);
  const { step, cycle } = loop;
  const showReply = step === 5;

  // The request visibly travels from the Slack message to the n8n node as soon as the demo opens.
  const qRef = useRef<HTMLDivElement>(null);
  const n8nRef = useRef<HTMLDivElement>(null);
  const [fly, setFly] = useState<CSSProperties | null>(null);
  useLayoutEffect(() => {
    const p = panelRef.current?.getBoundingClientRect();
    const q = qRef.current?.getBoundingClientRect();
    const n = n8nRef.current?.getBoundingClientRect();
    if (!p || !q || !n) return;
    setFly({
      "--x0": `${q.left - p.left + Math.min(q.width, 220) / 2}px`,
      "--y0": `${q.top - p.top + q.height / 2}px`,
      "--x1": `${n.left - p.left + n.width / 2}px`,
      "--y1": `${n.top - p.top + n.height / 2}px`,
    } as CSSProperties);
  }, [cycle, panelRef]);

  return (
    <DemoSection panelRef={panelRef}>
      <DemoStage phase={loop.phase} active={loop.active}>
        <DemoProgress
          label="Automation steps"
          labels={STEPS.map((s) => s.label)}
          captions={STEPS.map((s) => s.caption)}
          step={step}
          cycle={cycle}
          active={loop.active}
          reduced={loop.reduced}
          ms={loop.ms}
          onNext={loop.next}
        />

        {fly && (
          <span key={`fly-${cycle}`} className={styles.flyChip} style={fly} aria-hidden>
            Can we ship 12 units of SKU-204 today?
          </span>
        )}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:mt-8 lg:grid-cols-2 lg:gap-x-10">
          {/* Slack window (desktop). On phones it dissolves into two cards: the question first, the answer last. */}
          <div className="contents lg:col-start-1 lg:row-start-1 lg:flex lg:flex-col lg:rounded-2xl lg:border lg:border-white/15 lg:bg-white/5 lg:p-5 lg:backdrop-blur-xl">
            <div className="hidden items-center gap-2 border-b border-white/10 pb-3 text-sm font-semibold text-white lg:flex">
              <Hash className="h-4 w-4 text-slate-300" aria-hidden /> warehouse-ops
              <span className="ml-auto text-xs font-medium text-slate-400">Sample conversation</span>
            </div>
            <div className="lg:mt-5 contents lg:block">
          {/* Slack: the question (mobile: first) */}
          <div className={`${styles.slackCard} order-1 glass rounded-2xl p-4 sm:p-5 lg:order-none lg:p-0`}>
            <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-sm font-semibold text-white lg:hidden">
              <Hash className="h-4 w-4 text-slate-300" aria-hidden /> warehouse-ops
              <span className="ml-auto text-xs font-medium text-slate-400">Sample conversation</span>
            </div>
            <div key={cycle} ref={qRef} className={`${styles.msg} mt-4 flex gap-3 lg:mt-0`}>
              <Avatar>M</Avatar>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white">Maya <span className="ml-1 text-xs font-medium text-slate-400">10:24</span></p>
                <p className="mt-0.5 text-[15px] leading-snug text-slate-100">Can we ship {QTY} units of {SKU} today?</p>
              </div>
            </div>
          </div>

          {/* Slack: the reply (mobile: last) */}
          <div className={`${styles.reply} ${styles.slackCard} order-3 glass rounded-2xl p-4 sm:p-5 lg:order-none lg:mt-6 lg:p-0`} data-show={showReply}>
            <div className="flex gap-3">
              <Avatar bot>S</Avatar>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-white">Stock Bot <span className="ml-1 rounded bg-white/10 px-1 text-[10px] font-semibold uppercase text-slate-300">App</span></p>
                {showReply ? (
                  <div key={`r-${cycle}`} className={styles.msg}>
                    <p className="mt-0.5 text-[15px] font-semibold leading-snug text-white">Yes. {TOTAL} available across 3 warehouses.</p>
                    <div className={`${styles.expand} mt-2`} data-on="true">
                      <div>
                        <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                          <p className="text-xs font-semibold text-[#8fe9ff]">View stock by location</p>
                          <ul className="mt-2 grid grid-cols-3 gap-2">
                            {STOCK.map((s) => (
                              <li key={s.loc} className="rounded-lg bg-white/5 px-2 py-1.5 text-center">
                                <span className="block text-[11px] text-slate-300"><span className="sr-only sm:not-sr-only">Warehouse </span>{s.loc}</span>
                                <span className="text-sm font-semibold tabular-nums text-white">{s.qty}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : step === 4 ? (
                  <p className={`${styles.typing} mt-2`} aria-hidden><i /><i /><i /></p>
                ) : (
                  <p className="mt-1 text-sm text-slate-400">Waiting for the workflow…</p>
                )}
              </div>
            </div>
          </div>
            </div>
            <div className="mt-auto hidden rounded-xl border border-white/10 bg-black/20 px-3.5 py-2.5 text-sm text-slate-400 lg:block" aria-hidden>Message #warehouse-ops</div>
          </div>
          {/* Workflow: n8n-style chain (mobile: second, highlighted) */}
          <div className="order-2 lg:order-none lg:col-start-2 lg:row-start-1">
            <ol aria-label="Workflow">
              {NODES.map((n, i) => {
                const num = i + 1;
                const s = num === step ? "active" : num < step ? "done" : "idle";
                return (
                  <li key={n.title}>
                    <div ref={i === 1 ? n8nRef : undefined} className={`${styles.wnode} glass rounded-2xl p-3.5 sm:p-4`} data-s={s} aria-current={num === step ? "step" : undefined}>
                      <div className="flex items-center gap-3">
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 ${s === "idle" ? "text-slate-300" : "text-[#8fe9ff]"}`}>{n.icon}</span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-base font-bold text-white">{n.title}</h3>
                          <p className="text-xs text-slate-300">{n.sub}</p>
                        </div>
                        {num < step && <Check className="h-4 w-4 shrink-0 text-[#4fd0ee]" aria-label="Done" />}
                      </div>
                      <div className={`${styles.wdetail} mt-3 min-h-[1.25rem] rounded-xl bg-black/20 px-3 py-2`} data-on={num <= step}>
                        {n.detail}
                      </div>
                    </div>
                    {i < NODES.length - 1 && (
                      <div className={styles.wlink} data-s={num < step ? "done" : "off"} aria-hidden>
                        {num === step - 1 && <span key={`${cycle}-${step}`} className={styles.ldot} />}
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

        </div>
        <p className="mt-5 text-center text-xs text-slate-400">Read-only example with made-up data. No live Slack, stock system or AI service is called.</p>
      </DemoStage>
    </DemoSection>
  );
}
