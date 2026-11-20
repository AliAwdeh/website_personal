"use client";

import { useEffect, useState } from "react";

type Line = {
  tag: string;
  text: string;
  meta?: string;
  tone?: "accent" | "warn" | "dim" | "user";
};

/* An illustrative run of the kind of assistant flow described on this site:
   message in, tool call, evaluator check, reply out. */
const lines: Line[] = [
  { tag: "inbound", text: "“When is my joining date?”", meta: "whatsapp", tone: "user" },
  { tag: "agent", text: "plan: look up applicant, then answer", tone: "dim" },
  { tag: "tool", text: "get_applicant_status()", meta: "ok", tone: "accent" },
  { tag: "tool", text: "get_joining_date()", meta: "ok", tone: "accent" },
  { tag: "evaluator", text: "right tool · policy · state", meta: "pass", tone: "accent" },
  { tag: "reply", text: "sent, logged to reporting", meta: "done", tone: "dim" },
];

const STEP_MS = 850;
const HOLD_MS = 3200;

export function AgentTrace() {
  const [count, setCount] = useState(lines.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setCount(0);
    let timer: number;
    const tick = (n: number) => {
      setCount(n);
      timer = window.setTimeout(
        () => tick(n >= lines.length ? 0 : n + 1),
        n >= lines.length ? HOLD_MS : STEP_MS,
      );
    };
    timer = window.setTimeout(() => tick(1), 500);
    return () => window.clearTimeout(timer);
  }, []);

  const running = count < lines.length;

  return (
    <div className="card overflow-hidden" aria-label="Illustration of an AI assistant handling a WhatsApp message">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <p className="font-mono text-xs text-brand-mute">example run</p>
        <p className="flex items-center gap-2 font-mono text-xs text-brand-dim">
          <span className={running ? "status-dot" : "h-2 w-2 rounded-full bg-brand-accent"} />
          {running ? "running" : "complete"}
        </p>
      </div>

      <ol className="min-h-[268px] space-y-2.5 px-4 py-5 font-mono text-[13px] leading-relaxed sm:px-5" aria-hidden="true">
        {lines.map((line, i) => {
          const shown = i < count;
          const tone =
            line.tone === "accent" ? "text-brand-fg"
            : line.tone === "user" ? "text-brand-fg"
            : "text-brand-dim";
          return (
            <li
              key={i}
              className={`flex items-baseline gap-3 transition-all duration-500 ${
                shown ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
              }`}
            >
              <span className="w-[76px] shrink-0 text-[11px] uppercase tracking-wider text-brand-mute">{line.tag}</span>
              <span className={`min-w-0 flex-1 ${tone}`}>{line.text}</span>
              {line.meta && (
                <span
                  className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] uppercase tracking-wider ${
                    line.tone === "accent"
                      ? "bg-brand-accent/15 text-brand-accent"
                      : "bg-white/[0.06] text-brand-dim"
                  }`}
                >
                  {line.meta}
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <div className="grid grid-cols-3 divide-x divide-white/[0.08] border-t border-white/[0.08] text-center">
        <div className="px-2 py-4">
          <p className="font-display text-2xl font-semibold">2</p>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-brand-mute">Patents</p>
        </div>
        <div className="px-2 py-4">
          <p className="font-display text-2xl font-semibold">9</p>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-brand-mute">Intl. awards</p>
        </div>
        <div className="px-2 py-4">
          <p className="font-display text-2xl font-semibold">2&times;</p>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-brand-mute">Geneva gold</p>
        </div>
      </div>
    </div>
  );
}
