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
  "Designed and improved LLM-powered WhatsApp assistant flows for applicant guidance, document collection, process follow-up, and operational automation.",
  "Built LLM-based agents for OCR, vision analysis, multi-step decision logic, and structured applicant guidance.",
  "Developed evaluator logic and QA workflows to detect missed tool calls, incorrect actions, policy violations, and failed conversation states in production chatbot flows.",
  "Engineered n8n workflows, custom API integrations, and AI pipelines aligned with complex business rules and operational requirements.",
  "Wrote Snowflake SQL queries and reporting logic for funnel analysis, joining-date tracking, ticket-date monitoring, contract-expiry alerts, and process performance.",
  "Worked across product, operations, and engineering to convert manual workflows into structured AI-assisted systems.",
  "Defined guardrails, tool policies, and production behavior for customer-facing AI systems.",
];

const bestFitRoles = [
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
                <span className="status-dot" /> 2025 to present
              </p>
              <h3 className="mt-3 text-2xl font-semibold">
                Software Engineer, AI Automation &amp; Process Improvement
              </h3>
              <p className="p-dim mt-1">maids.cc / maids.at</p>
            </div>
            <div className="flex flex-wrap gap-1.5 sm:max-w-[240px] sm:justify-end">
              <Badge>LLM systems</Badge>
              <Badge>n8n</Badge>
              <Badge>Snowflake SQL</Badge>
              <Badge>Backend APIs</Badge>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-brand-dim">
            Working at the intersection of product, operations, and engineering to improve manual business processes using AI systems, workflow automation, evaluator logic, backend integrations, and reporting systems.
          </p>

          <ul className="mt-6 grid gap-x-8 gap-y-3 border-t border-white/[0.08] pt-6 md:grid-cols-2">
            {currentRoleHighlights.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-brand-dim">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section eyebrow="Before" title="Earlier roles">
        <div className="card p-6 sm:p-8">
          <Timeline
            items={[
              {
                year: "2024-2025",
                title: "Software Engineer Freelance, Senal Forex",
                subtitle:
                  "AI-driven trading automation, backend services, and operational tooling for market-analysis workflows.",
              },
              {
                year: "2024",
                title: "Backend Developer Intern, Esri Lebanon",
                subtitle:
                  "Training Management System backend; reporting workflows; REST APIs; data handling for 10k+ records.",
              },
              {
                year: "2023",
                title: "Automation & Scripting Intern, Esri Lebanon",
                subtitle:
                  "Python and JavaScript automation for internal workflows, reporting support, and team productivity.",
              },
              {
                year: "2021-2022",
                title: "COO & Lead Developer, Senal Crypto",
                subtitle:
                  "Product operations, security processes, tokenomics features, dashboards, and community-facing technical systems.",
              },
            ]}
          />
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
