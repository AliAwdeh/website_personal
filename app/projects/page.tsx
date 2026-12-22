import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { PageHero } from "@/components/PageHero";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";

export const metadata: Metadata = {
  title: "AI Chatbot, Machine Learning & Backend Projects",
  description:
    "AI chatbot, WhatsApp automation, machine learning, LLM evaluation, backend integration, local LLM infrastructure, and process-improvement projects by Ali Awdeh in Beirut, Lebanon.",
  keywords: [
    "AI chatbot",
    "AI chatbot projects",
    "AI chatbot projects Lebanon",
    "custom AI chatbot projects",
    "WhatsApp chatbot projects",
    "WhatsApp chatbot for business",
    "machine learning projects Beirut",
    "machine learning projects Lebanon",
    "LLM chatbot projects",
    "generative AI projects",
    "AI automation projects",
    "WhatsApp automation Lebanon",
    "chatbot automation projects",
    "LLM evaluation projects",
    "MLOps projects",
    "backend AI projects",
    "Ali Awdeh projects",
    "Lebanon AI portfolio"
  ],
  openGraph: {
    title: "AI Chatbot, Machine Learning & Backend Projects - Ali Awdeh",
    description:
      "Selected AI chatbot, machine learning, LLM evaluation, automation, and backend integration projects by Ali Awdeh in Beirut, Lebanon.",
    url: "https://aliawdeh.com/projects",
    type: "website",
  },
  alternates: { canonical: "https://aliawdeh.com/projects" },
};

const caseStudies = [
  {
    title: "Ticket CX: AI Customer Experience Platform",
    summary:
      "Independently architected and delivered an AI-powered platform at Maids.cc that turns support chats and phone transcripts into customer journeys and business insights.",
    highlights: [
      "Designed a four-stage LLM pipeline: transcript analysis, cumulative ticketing, six journey checks, deterministic scoring, evidence validation, and independent model verification.",
      "Reduced contradiction false flags from 60 of 107 to 1 of 107 on a validation set.",
      "Cut daily inference cost by 47.5% ($61 to $32) with batch inference and caching, processing 1,000 tickets in 46 minutes.",
      "Delivered a React review dashboard, a custom MCP server, automated stakeholder reports, alerts, and APIs.",
    ],
    stack: ["Python", "PostgreSQL", "Snowflake", "React", "Anthropic API", "LiteLLM", "MCP"],
  },
  {
    title: "AI Recruitment Assistant & Workflow Automation",
    summary:
      "Designed AI-assisted WhatsApp chatbot workflow logic for applicant guidance, document collection, date handling, application-type routing, and process follow-up.",
    highlights: [
      "Built step-aware assistant behavior and tool-use policies.",
      "Created evaluator logic for missed tools, wrong tools, and policy violations.",
      "Connected AI behavior with operational workflows, reporting, and process monitoring.",
      "Focused on reliability, user guidance, and reducing manual operational load.",
    ],
    stack: [
      "LLMs",
      "n8n",
      "Snowflake SQL",
      "Backend APIs",
      "WhatsApp Automation",
      "WhatsApp Chatbot",
      "AI Chatbot",
      "Evaluator Logic",
      "Process Automation",
    ],
  },
  {
    title: "LLM Evaluation & Guardrail System",
    summary:
      "Built evaluation logic and JSON-based rubrics to test production assistant behavior across complex multi-step workflows.",
    highlights: [
      "Detected missed tool calls, incorrect tool calls, invalid state transitions, and policy violations.",
      "Designed evaluators that understand conversation context and workflow stage.",
      "Reduced ambiguity in QA by using strict structured outputs.",
      "Helped improve production reliability and debugging speed.",
    ],
    stack: [
      "LLM Evaluation",
      "LLM Chatbot",
      "Evaluator Logic",
      "JSON Schemas",
      "Workflow QA",
      "Conversation Analysis",
      "Production Guardrails",
    ],
  },
  {
    title: "Agent Forge - Local LLM Fine-Tuning Platform",
    summary:
      "A local machine learning and LLM platform for creating domain-specific AI assistants using dataset upload, field mapping, LoRA fine-tuning, adapter testing, and evaluation.",
    highlights: [
      "Built FastAPI backend for dataset handling, training orchestration, adapter management, and evaluation.",
      "Supported JSONL/CSV dataset parsing and mapping into chat-style formats.",
      "Integrated local small-model experimentation using Gemma and MLX-LoRA.",
      "Focused on making domain adaptation more practical and controllable.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "MLX-LoRA",
      "Gemma",
      "Dataset Pipelines",
      "Local LLMs",
      "Machine Learning",
      "MLOps",
      "Evaluation",
    ],
  },
];

const projects = [
  {
    title: "NOVA: AI Productivity Assistant",
    year: 2026,
    summary:
      "Signed macOS AI application integrating meeting intelligence, approval workflows, personalized communication, and team task delegation.",
    impact:
      "Turned knowledge-worker productivity needs into AI-enabled workflows with human approval steps.",
    stack: ["macOS", "LLM agents", "Meeting intelligence", "Approval workflows"],
  },
  {
    title: "AI Product Operations Suite",
    year: 2026,
    summary:
      "Reusable AI plugins and skills for chatbot architecture analysis, production health checks, root-cause analysis, automated reporting, and policy improvement.",
    impact:
      "Standardized product support and diagnostic workflows so business analysts can run them independently.",
    stack: ["Claude Code", "MCP", "Skills", "Root-cause analysis"],
  },
  {
    title: "Vesti - Fashion Similarity Detection",
    year: 2024,
    summary:
      "Deep-learning visual search system for finding visually similar apparel and checking inventory availability.",
    impact:
      "Applied computer-vision retrieval, vector search, and inventory-aware backend logic to reduce product discovery friction.",
    stack: ["Python", "TensorFlow", "FAISS", "PostgreSQL", "Docker", "Node.js"],
  },
  {
    title: "Local LLM Inference Server",
    year: 2025,
    summary:
      "Private local inference setup for menu intelligence, allergy-aware responses, and domain-specific assistant experiments.",
    impact:
      "Explored low-cost local AI deployment patterns with retrieval, structured menus, and API-based assistant access.",
    stack: ["Ollama", "HuggingFace", "PyTorch", "LangChain", "Docker", "NVIDIA GPU"],
  },
  {
    title: "Distributed Backend APIs on Home Lab",
    year: 2024,
    summary:
      "Self-hosted backend services with database storage, load balancing, snapshots, and private infrastructure.",
    impact:
      "Built practical experience with service reliability, API deployment, reverse proxies, database operations, and infrastructure ownership.",
    stack: ["Node.js", "Spring Boot", "MySQL", "PostgreSQL", "Nginx", "HAProxy", "ZFS"],
  },
  {
    title: "LLM Automation Hub",
    year: 2025,
    summary:
      "Local automation workflows for email triage, summaries, reports, and internal task support.",
    impact:
      "Connected local LLMs, workflow logic, and control-panel concepts into practical automation experiments.",
    stack: ["Ollama", "HuggingFace", "LangChain", "Python", "React", "Redis"],
  },
  {
    title: "AI Infrastructure & GPU Experimentation Lab",
    year: 2024,
    summary:
      "Ubuntu GPU environment with passthrough, NAS-backed datasets, and AI training/inference tooling.",
    impact:
      "Supported hands-on experimentation with model training, inference, GPU setup, storage, and local MLOps workflows.",
    stack: ["Ubuntu", "Proxmox", "NVIDIA", "PyTorch", "TensorFlow", "10GbE", "NAS"],
  },
  {
    title: "Personal Cloud & Web Infrastructure",
    year: 2025,
    summary:
      "Self-hosted web and cloud infrastructure for a Next.js site, containers, load balancing, and rollback-friendly storage.",
    impact:
      "Improved practical DevOps skills across CI/CD, SSL routing, containers, monitoring, and resilient hosting patterns.",
    stack: ["Next.js", "Docker", "HAProxy", "ZFS", "GitHub Actions"],
  },
  {
    title: "Accounting & Reservations - Family Business",
    year: 2023,
    summary:
      "Custom accounting and booking platform for operational workflows, customer reservations, payments, and reports.",
    impact:
      "Translated real business needs into backend services and operational software for a small-business environment.",
    stack: ["Spring Boot", "MySQL", "React", "Nginx"],
  },
  {
    title: "Witness - Blockchain Transparency",
    year: 2022,
    summary:
      "Immutable public logs for project activity and spending transparency using smart contracts and a dashboard.",
    impact:
      "Explored auditability, stakeholder trust, and public reporting through a product-minded technical prototype.",
    stack: ["Solidity", "Ethereum", "React", "Node.js"],
  },
  {
    title: "Inventions - M-Gun & Smart Wind Controller",
    year: 2017,
    summary:
      "Patented invention work covering a magnetic propulsion prototype and a smart wind-controller concept.",
    impact:
      "Built early experience in prototyping, technical communication, constraints-based design, and international evaluation.",
    stack: ["R&D", "Control Systems", "Embedded", "Prototyping"],
  },
  {
    title: "Zero-Trust Self-Hosted Infrastructure",
    year: 2025,
    summary:
      "Secure remote access to self-hosted services using tunnel-based access controls and no open inbound ports.",
    impact:
      "Applied zero-trust networking concepts, access policies, Docker deployment, and practical security hardening.",
    stack: ["Cloudflare Zero Trust", "Cloudflared", "Docker", "Jellyfin"],
  },
  {
    title: "Smart Server Dashboard",
    year: 2025,
    summary:
      "Observability dashboard for server health, GPU usage, service latency, and alerting.",
    impact:
      "Improved infrastructure visibility through metrics collection, dashboards, alerting, and capacity-awareness.",
    stack: ["Grafana", "Prometheus", "Alertmanager", "Node Exporter", "nvidia-dcgm", "Loki"],
  },
  {
    title: "Performance & Latency Testing Lab",
    year: 2025,
    summary:
      "Continuous benchmarking and tuning environment for p95 latency, throughput, and service performance.",
    impact:
      "Practiced performance testing, bottleneck analysis, proxy tuning, indexing, and backend capacity improvement.",
    stack: ["k6", "hey", "Nginx", "HAProxy", "Linux", "MySQL", "PostgreSQL"],
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="AI automation, LLM evaluation, and backend systems"
        lead="Selected work across production AI assistants, evaluation, local AI infrastructure, and operational software."
      />

      <Section eyebrow="Case studies" title="Production and platform work">
        <div className="grid gap-4">
          {caseStudies.map((project, i) => (
            <article key={project.title} className="card card-hover grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="font-mono text-xs text-brand-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-2xl font-semibold">{project.title}</h3>
                <p className="p-dim mt-3 leading-relaxed">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <Badge key={s}>{s}</Badge>
                  ))}
                </div>
              </div>
              <ul className="space-y-3 border-t border-white/[0.08] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-brand-dim">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Portfolio"
        title="Engineering portfolio"
        subtitle="Personal and earlier projects across backend, AI infrastructure, home-lab operations, and product prototypes."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <Card key={p.title} className="flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <span className="mt-1 shrink-0 font-mono text-xs text-brand-mute">{p.year}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed">{p.summary}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-dim">{p.impact}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
