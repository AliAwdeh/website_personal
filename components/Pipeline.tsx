import { BarChart3, Bot, MessageSquareText, ShieldCheck, Wrench } from "lucide-react";

const steps = [
  {
    icon: MessageSquareText,
    title: "Message in",
    text: "A customer or applicant writes on WhatsApp. The flow knows which step of the process they are in.",
  },
  {
    icon: Bot,
    title: "LLM agent",
    text: "Step-aware prompts and tool policies decide what to ask, what to answer, and when to hand off.",
  },
  {
    icon: Wrench,
    title: "Tools & APIs",
    text: "Backend APIs, OCR and vision checks, databases, and n8n workflows do the actual work.",
  },
  {
    icon: ShieldCheck,
    title: "Evaluator",
    text: "Rubrics catch missed tools, wrong actions, invalid states, and policy violations.",
  },
  {
    icon: BarChart3,
    title: "Reporting",
    text: "Snowflake SQL turns every run into funnels, alerts, and process-performance numbers.",
  },
];

/** Five-stage flow of a production assistant, with a moving signal between stages. */
export function Pipeline() {
  return (
    <ol className="grid gap-4 lg:grid-cols-5 lg:gap-0">
      {steps.map((step, i) => {
        const Icon = step.icon;
        const last = i === steps.length - 1;
        return (
          <li key={step.title} className="relative lg:pr-4">
            <div className="flex items-center">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-accent/40 bg-brand-accent/10 text-brand-accent">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              {!last && (
                <svg className="ml-3 hidden h-2 flex-1 lg:block" preserveAspectRatio="none" viewBox="0 0 100 2" aria-hidden="true">
                  <line x1="0" y1="1" x2="100" y2="1" stroke="rgba(255,255,255,0.12)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                  <line
                    x1="0" y1="1" x2="100" y2="1"
                    stroke="#C5F547" strokeWidth="2" strokeDasharray="6 18"
                    vectorEffect="non-scaling-stroke"
                    className="animate-flow"
                  />
                </svg>
              )}
            </div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-brand-mute">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
            <p className="p-dim mt-2 text-sm leading-relaxed">{step.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
