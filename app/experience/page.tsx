import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { PageHero } from "@/components/PageHero";
import { Timeline } from "@/components/Timeline";
import { Badge } from "@/components/Badge";

export const metadata: Metadata = {
  title: "Experience in AI Chatbots, Machine Learning & Backend Automation",
  description:
    "Ali Awdeh's experience in AI chatbots, WhatsApp assistant workflows, machine learning systems, backend integrations, LLM evaluation, workflow automation, reporting, product engineering, and process improvement in Beirut, Lebanon.",
  keywords: [
    "AI chatbot experience Lebanon",
    "machine learning engineer Beirut",
    "WhatsApp assistant workflows",
    "LLM evaluation experience",
    "backend engineer Lebanon",
    "AI automation experience",
    "Ali Awdeh experience"
  ],
  openGraph: {
    title: "Experience in AI Chatbots, Machine Learning & Backend Automation - Ali Awdeh",
    description:
      "Professional experience across AI chatbots, WhatsApp workflows, machine learning systems, backend integrations, LLM evaluation, and automation.",
    url: "https://aliawdeh.com/experience",
    type: "website",
  },
  alternates: { canonical: "https://aliawdeh.com/experience" },
};

const currentRoleHighlights = [
  "Lead a team of 3 business analysts, overseeing AI product improvements, business requirements, evaluation standards, operational KPIs, and production performance.",
  "Partner with business owners and executive stakeholders to identify AI opportunities, define product requirements, prioritize improvements, and translate operational challenges into solutions.",
  "Own product validation, controlled releases, incident analysis, stakeholder reporting, and continuous improvement of production AI systems.",
];

const workstreams = [
  {
    title: "Ticket CX: AI Customer Experience Platform",
    stack: ["Python", "PostgreSQL", "Snowflake", "React", "Anthropic API", "LiteLLM", "MCP"],
    points: [
      "Independently architected and delivered an AI-powered platform that turns support chats and phone transcripts into customer journeys and business insights.",
      "Defined product requirements and evaluation standards with business owners: customer experience, issue resolution, agent accountability, broken promises, and service contradictions.",
      "Designed a four-stage LLM pipeline combining transcript analysis, cumulative ticketing, six specialized journey checks, deterministic scoring, evidence validation, and independent model verification.",
      "Reduced contradiction false flags from 60 of 107 to 1 of 107 on a validation set through targeted experimentation and prompt improvements.",
      "Reduced daily inference costs by 47.5% ($61 to $32) through batch inference, caching, and workload optimization, processing 1,000 tickets in 46 minutes.",
      "Delivered a React review dashboard, a custom MCP server, automated stakeholder reports, alerts, and APIs.",
      "Established an AI-assisted development lifecycle with Claude Code, verification subagents, and a 22-file regression suite.",
    ],
  },
  {
    title: "AI Customer Service Products",
    stack: ["RAG", "Intent classification", "Guardrails", "n8n", "Snowflake SQL"],
    points: [
      "Lead continuous improvement of production AI customer-service products across WhatsApp, Telegram, and in-app chat.",
      "Led the migration to a RAG architecture with intent classification, customer-state algorithms, structured prompting, and tool orchestration.",
      "Defined product success criteria covering automation, customer frustration, resolution, reliability, and inference costs.",
      "Built root-cause analysis frameworks correlating chatbot transfers with customer journeys, human-agent behavior, and ERP records.",
      "Designed guardrails, fallback behavior, escalation policies, and controlled model rollouts.",
      "Developed reusable AI tools and documentation so team members can run diagnostics, reporting, and policy improvements independently.",
    ],
  },
];

const bestFitRoles = [
  "AI Product & Systems Engineer",
  "AI Product Manager",
  "AI Software Engineer",
  "Backend Software Engineer",
  "AI Product Engineer",
  "Product-minded Software Engineer",
  "Process Improvement Analyst",
  "Automation Engineer",
  "Backend / AI Systems Engineer",
  "Technical Product Engineer",
];

export default function ExperiencePage() {
  return (
    <div>
      <PageHero
        eyebrow="Experience"
        title="AI systems, backend engineering, and automation"
        lead="Roles across AI assistants, backend systems, workflow automation, product logic, and operations improvement."
      />

      <Section eyebrow="Now" title="Current role">
        <div className="card p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs text-brand-accent">
                <span className="status-dot" /> Sep 2025 to present
              </p>
              <h3 className="mt-3 text-2xl font-semibold">
                Software Engineer, AI Automation &amp; Process Improvement
              </h3>
              <p className="p-dim mt-1">Maids.cc · Dubai, UAE</p>
            </div>
            <div className="flex flex-wrap gap-1.5 sm:max-w-[240px] sm:justify-end">
              <Badge>Team lead</Badge>
              <Badge>AI product</Badge>
              <Badge>LLM systems</Badge>
              <Badge>Evaluation</Badge>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-brand-dim">
            Owning production AI products end to end, from business discovery and requirements to architecture, evaluation, controlled release, and continuous improvement.
          </p>

          <ul className="mt-6 grid gap-3 border-t border-white/[0.08] pt-6">
            {currentRoleHighlights.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-brand-dim">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" />
                {item}
              </li>
            ))}
          </ul>

          {workstreams.map((ws) => (
            <div key={ws.title} className="mt-8 border-t border-white/[0.08] pt-6">
              <h4 className="font-display text-xl font-semibold">{ws.title}</h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {ws.stack.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
              <ul className="mt-5 grid gap-x-8 gap-y-3 md:grid-cols-2">
                {ws.points.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-brand-dim">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Before" title="Earlier roles">
        <div className="card p-6 sm:p-8">
          <Timeline
            items={[
              {
                year: "Sep 2024 - Aug 2025",
                title: "Software Engineer, ML & Data Systems, Senal Forex",
                subtitle:
                  "ML-powered financial technology products for market analysis, trend detection, and signal generation; time-series data pipelines, feature engineering, model evaluation, and backend APIs serving model outputs.",
              },
              {
                year: "Jul 2024 - Aug 2024",
                title: "Backend Developer Intern, Esri Lebanon",
                subtitle:
                  "Backend and database for a Training Management System in TypeScript, Express, and SQL; admin tooling that cut reporting time by 40%; imports of 10,000+ records with zero downtime.",
              },
              {
                year: "Aug 2021 - Aug 2022",
                title: "Founding Engineer & Technical Lead, Senal Crypto",
                subtitle:
                  "Led product and engineering for a blockchain and DeFi startup: product roadmap, technical strategy, system design, a cross-functional team, analytics tooling, and smart contract security review.",
              },
            ]}
          />
        </div>
      </Section>

      <Section eyebrow="Education" title="Education">
        <div className="card p-6 sm:p-8">
          <p className="font-mono text-xs text-brand-accent">2020 - 2027 (expected)</p>
          <h3 className="mt-2 text-xl font-semibold">B.S. in Computer &amp; Communication Engineering</h3>
          <p className="p-dim mt-1">Antonine University, Lebanon</p>
          <p className="p-dim mt-4 max-w-3xl text-sm leading-relaxed">
            Took a year out (Aug 2021 to Aug 2022) to launch and lead Senal Crypto. Focus: software development, network systems, distributed systems, backend architecture, and artificial intelligence.
          </p>
        </div>
      </Section>

      <Section
        eyebrow="Next"
        title="Best-fit roles"
        subtitle="Roles where AI, automation, backend systems, and product thinking improve real operational workflows."
      >
        <div className="flex flex-wrap gap-2">
          {bestFitRoles.map((role) => (
            <span key={role} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm">
              {role}
            </span>
          ))}
        </div>
      </Section>
    </div>
  );
}
