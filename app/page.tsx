import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  ChevronDown,
  Download,
  Lightbulb,
  ServerCog,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { ChatbotNudge } from "@/components/ChatbotNudge";
import { AgentTrace } from "@/components/AgentTrace";
import { Pipeline } from "@/components/Pipeline";
import { whatsappChatbotUrl, whatsappChatbotCleanUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Ali Awdeh - AI Chatbots, Machine Learning & Backend Engineer in Beirut, Lebanon",
  description:
    "Ali Awdeh is a Beirut, Lebanon based AI Product and Systems Engineer, inventor, and automation specialist building AI chatbots, machine learning systems, LLM assistants, WhatsApp chatbot workflows, backend integrations, and production-ready AI systems.",
  keywords: [
    "AI chatbot",
    "AI chatbots",
    "chatbot AI",
    "custom AI chatbot",
    "AI chatbot for business",
    "AI chatbot developer",
    "AI chatbots Lebanon",
    "AI chatbots Beirut",
    "AI chatbot developer Lebanon",
    "AI chatbot developer Beirut",
    "WhatsApp chatbot",
    "WhatsApp chatbot for business",
    "machine learning Lebanon",
    "machine learning Beirut",
    "machine learning engineer Lebanon",
    "machine learning engineer Beirut",
    "machine learning developer",
    "AI engineer Lebanon",
    "AI engineer Beirut",
    "WhatsApp chatbot Lebanon",
    "conversational AI",
    "AI assistant",
    "AI agent",
    "customer service chatbot",
    "chatbot automation",
    "AI automation Lebanon",
    "AI workflow automation",
    "LLM chatbot",
    "Lebanese inventor AI",
    "Beirut inventor AI",
    "LLM assistant developer",
    "backend AI engineer",
    "generative AI",
    "natural language processing",
    "NLP",
    "deep learning",
    "data science",
    "MLOps"
  ],
  openGraph: {
    title: "Ali Awdeh - AI Chatbots, Machine Learning & Backend Engineer in Beirut",
    description:
      "AI chatbots, machine learning systems, WhatsApp chatbot workflows, backend integrations, automation, LLM evaluation, and invention-backed AI engineering in Beirut, Lebanon.",
    url: "https://aliawdeh.com",
    type: "website",
  },
  alternates: { canonical: "https://aliawdeh.com" },
};

const capabilities = [
  {
    icon: Bot,
    title: "AI chatbots & WhatsApp assistants",
    text: "Custom AI chatbots and WhatsApp chatbot workflows for applicant guidance, customer operations, document collection, routing, and follow-up.",
    skills: ["LLM assistants", "Tool use", "Conversational AI"],
  },
  {
    icon: ShieldCheck,
    title: "LLM evaluation & guardrails",
    text: "Evaluator logic, JSON rubrics, and QA workflows that catch missed tool calls, wrong actions, and policy violations before they reach a customer.",
    skills: ["Evaluators", "JSON rubrics", "Guardrails"],
  },
  {
    icon: Workflow,
    title: "Workflow automation",
    text: "n8n workflows, AI pipelines, operational alerts, and reporting that turn messy manual processes into structured, measurable ones.",
    skills: ["n8n", "Snowflake SQL", "Alerts"],
  },
  {
    icon: ServerCog,
    title: "Backend & integrations",
    text: "APIs, databases, authentication, microservices, and ERP or tool integrations that AI systems can rely on in production.",
    skills: ["FastAPI", "Spring Boot", "PostgreSQL"],
  },
  {
    icon: BrainCircuit,
    title: "Machine learning & local LLMs",
    text: "Applied machine learning, LoRA fine-tuning, retrieval, dataset pipelines, and local inference on my own GPU lab.",
    skills: ["PyTorch", "MLX-LoRA", "Ollama"],
  },
  {
    icon: Lightbulb,
    title: "Product & process improvement",
    text: "Mapping how a business really works, cutting manual steps, and translating operational needs into systems engineers can build.",
    skills: ["Process mapping", "Product logic", "Operations"],
  },
];

const stack = [
  "Python", "FastAPI", "TypeScript", "Java", "Spring Boot", "n8n", "Snowflake SQL", "LLM agents",
  "LoRA fine-tuning", "PyTorch", "Ollama", "PostgreSQL", "Docker", "Next.js", "REST APIs", "OCR & vision",
];

const featuredProjects = [
  {
    title: "Ticket CX: AI Customer Experience Platform",
    text: "A four-stage LLM pipeline that turns support chats and phone transcripts into customer journeys, scores, and alerts. Cut daily inference cost by 47.5%.",
    skills: ["Python", "PostgreSQL", "Anthropic API", "MCP"],
  },
  {
    title: "AI Recruitment Assistant & Workflow Automation",
    text: "AI-assisted WhatsApp chatbot logic for applicant guidance, document collection, routing, date handling, and process follow-up.",
    skills: ["LLMs", "n8n", "Snowflake SQL", "Evaluator logic"],
  },
  {
    title: "LLM Evaluation & Guardrail System",
    text: "JSON-based evaluator rubrics and QA workflows for missed tools, wrong actions, invalid states, and policy violations.",
    skills: ["LLM evaluation", "Guardrails", "QA", "JSON schemas"],
  },
];

const faqItems = [
  {
    question: "Do you build AI chatbots for business?",
    answer:
      "Yes. I work on AI chatbots, LLM assistants, WhatsApp chatbot workflows, backend integrations, automation logic, evaluation, and guardrails for real business operations.",
  },
  {
    question: "Can you build a WhatsApp chatbot?",
    answer:
      "Yes. I have built WhatsApp assistant workflows for applicant guidance, document collection, routing, date handling, process follow-up, and operational automation.",
  },
  {
    question: "Are you a machine learning engineer in Lebanon?",
    answer:
      "I am an AI Product and Systems Engineer based in Beirut, Lebanon, working with machine learning systems, LLM assistants, local AI infrastructure, evaluation, backend APIs, and automation workflows.",
  },
  {
    question: "What does your AI automation work involve?",
    answer:
      "I connect AI systems with backend APIs, databases, n8n workflows, Snowflake SQL reporting, operational alerts, process logic, and quality-control evaluation.",
  },
  {
    question: "What is different about your background?",
    answer:
      "I combine backend engineering, AI chatbot workflows, machine learning experiments, and LLM evaluation with an inventor's background: two patents and nine international invention awards.",
  },
  {
    question: "How can I try your chatbot?",
    answer:
      `Message my WhatsApp chatbot at ${whatsappChatbotCleanUrl}, or use the chat widget on this website for quick questions about my AI, backend, and automation work.`,
  },
];

const bestFitRoles = [
  "AI Product & Systems Engineer",
  "AI Product Manager",
  "AI Software Engineer",
  "Backend Software Engineer",
  "AI Product Engineer",
  "Automation Engineer",
  "Backend / AI Systems Engineer",
  "Technical Product Engineer",
  "Process Improvement Analyst",
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ali Awdeh",
    url: "https://aliawdeh.com",
    sameAs: [
      "https://www.linkedin.com/in/AliAwdeh",
      "https://github.com/aliawdeh",
    ],
    jobTitle: "AI Product & Systems Engineer",
    knowsAbout: [
      "AI Chatbots",
      "Custom AI Chatbots",
      "Machine Learning",
      "WhatsApp Chatbots",
      "WhatsApp Chatbot for Business",
      "Conversational AI",
      "AI Assistants",
      "AI Agents",
      "Chatbot Automation",
      "Customer Service Chatbot",
      "Generative AI",
      "Natural Language Processing",
      "Deep Learning",
      "Data Science",
      "MLOps",
      "AI Engineering in Lebanon",
      "AI Engineering in Beirut",
      "AI Software Engineering",
      "Backend Software Engineering",
      "LLM Assistants",
      "Workflow Automation",
      "LLM Evaluation",
      "Process Improvement",
      "Backend Integrations",
      "Product Engineering",
      "Lebanese Inventions",
      "Patents",
    ],
    homeLocation: {
      "@type": "Place",
      name: "Beirut, Lebanon",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "WhatsApp chatbot",
      telephone: "+96171056438",
      url: whatsappChatbotCleanUrl,
      areaServed: ["Lebanon", "Beirut", "Worldwide"],
    },
    award: [
      "Geneva International Exhibition of Inventions - Gold",
      "IIFME - Gold",
      "iENA - Silver",
    ],
    memberOf: "IFIA",
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Ali Awdeh AI Chatbot, Machine Learning and Backend Engineering",
    url: "https://aliawdeh.com",
    areaServed: ["Beirut", "Lebanon", "Worldwide"],
    serviceType: [
      "AI chatbot development",
      "WhatsApp chatbot development",
      "Machine learning engineering",
      "LLM chatbot development",
      "AI workflow automation",
      "Backend AI integration",
      "AI evaluation and guardrails",
    ],
    provider: {
      "@type": "Person",
      name: "Ali Awdeh",
      url: "https://aliawdeh.com",
    },
  };


  return (
    <div>
      <ChatbotNudge />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

      {/* Hero */}
      <section className="container pb-12 pt-14 sm:pt-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-brand-dim">
              <span className="status-dot" />
              AI Product &amp; Systems Engineer · Beirut, Lebanon
            </p>
            <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[4.25rem]">
              Ali Awdeh builds AI that{" "}
              <span className="text-brand-accent">runs real operations.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-dim">
              I design and ship custom AI chatbots, WhatsApp assistants, LLM evaluation, and the backend and automation
              workflows behind them, so a business process works end to end and not only in a demo.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={whatsappChatbotUrl} className="btn btn-accent" target="_blank" rel="noopener noreferrer">
                Try my WhatsApp chatbot <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link href="/projects" className="btn">
                View projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn">
                Contact me
              </Link>
            </div>
          </div>

          <AgentTrace />
        </div>
      </section>

      {/* Stack marquee */}
      <div className="marquee-mask overflow-hidden border-y border-white/[0.06] py-4" aria-label="Technologies I work with">
        <ul className="flex w-max animate-marquee gap-8 font-mono text-sm text-brand-mute">
          {[...stack, ...stack].map((item, i) => (
            <li key={i} className="flex items-center gap-8 whitespace-nowrap" aria-hidden={i >= stack.length}>
              {item}
              <span className="h-1 w-1 rounded-full bg-brand-accent/60" />
            </li>
          ))}
        </ul>
      </div>

      <Section
        eyebrow="01 / What I do"
        title="AI chatbots, machine learning, and automation"
        subtitle="Engineering work from Beirut that connects models, backend systems, and the way an operation actually runs."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="flex flex-col">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-brand-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="p-dim mt-2 flex-1 leading-relaxed">{item.text}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section
        eyebrow="02 / How it works"
        title="From a WhatsApp message to a measured outcome"
        subtitle="The shape of the assistants I build: every reply is backed by real tools, checked by an evaluator, and counted in a report."
      >
        <div className="card p-6 sm:p-8">
          <Pipeline />
        </div>
      </Section>

      <Section
        eyebrow="03 / Selected work"
        title="Featured projects"
        subtitle="Case studies in AI automation, LLM evaluation, and local AI infrastructure."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <Link key={project.title} href="/projects" className="card card-hover group flex flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-brand-mute">{String(i + 1).padStart(2, "0")}</span>
                <ArrowUpRight className="h-4 w-4 text-brand-mute transition group-hover:text-brand-accent" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{project.title}</h3>
              <p className="p-dim mt-2 flex-1 leading-relaxed">{project.text}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <Link className="btn" href="/projects">
            All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      <Section
        eyebrow="04 / Background"
        title="An inventor before an engineer"
        subtitle="Two patents and nine international invention awards shaped how I build software: prototype quickly, validate with evidence, and design around real constraints."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          <Card>
            <p className="font-mono text-xs uppercase tracking-wider text-brand-mute">Patents</p>
            <ul className="mt-4 space-y-4">
              <li>
                <h3 className="text-lg font-semibold">Smart Wind Controller</h3>
                <p className="p-dim mt-1 text-sm leading-relaxed">Patented control-system concept for turbine reliability.</p>
              </li>
              <li>
                <h3 className="text-lg font-semibold">Magnetic Propulsion Prototype (M-Gun)</h3>
                <p className="p-dim mt-1 text-sm leading-relaxed">Patented hardware prototype.</p>
              </li>
            </ul>
          </Card>
          <Card>
            <p className="font-mono text-xs uppercase tracking-wider text-brand-mute">Recognition</p>
            <h3 className="mt-4 text-lg font-semibold">9 international awards, IFIA member</h3>
            <p className="p-dim mt-1 text-sm leading-relaxed">
              Including Geneva gold medals in 2018 and 2023, judged by international juries.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              <Badge>Geneva Gold</Badge>
              <Badge>IIFME Gold</Badge>
              <Badge>iENA</Badge>
              <Badge>Seoul SIIF</Badge>
            </div>
            <Link href="/awards" className="link mt-5 inline-block text-sm">
              See awards and patents
            </Link>
          </Card>
          <Card>
            <p className="font-mono text-xs uppercase tracking-wider text-brand-mute">Best-fit roles</p>
            <p className="p-dim mt-4 text-sm leading-relaxed">
              Teams that need one person to connect operations, product logic, AI systems, and backend execution.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {bestFitRoles.map((role) => (
                <Badge key={role}>{role}</Badge>
              ))}
            </div>
          </Card>
        </div>
      </Section>

      <Section
        eyebrow="05 / FAQ"
        title="Questions people ask"
        subtitle="Short answers about my AI chatbot, machine learning, and automation work in Lebanon."
      >
        <div className="card divide-y divide-white/[0.08]">
          {faqItems.map((item) => (
            <details key={item.question} className="group px-5 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-display text-lg font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-brand-mute transition group-open:rotate-180 group-open:text-brand-accent" aria-hidden="true" />
              </summary>
              <p className="p-dim max-w-3xl pb-5 leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* Closing call to action */}
      <section className="container py-12">
        <div className="card relative overflow-hidden p-8 sm:p-12">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-accent/15 blur-3xl"
            aria-hidden="true"
          />
          <p className="eyebrow">Let&apos;s talk</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold sm:text-4xl">
            Need AI that holds up in production?
          </h2>
          <p className="p-dim mt-4 max-w-2xl text-lg leading-relaxed">
            I am open to AI engineering, backend, automation, and product-engineering roles and projects.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/contact" className="btn btn-accent">
              Contact me <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={whatsappChatbotUrl} className="btn" target="_blank" rel="noopener noreferrer">
              WhatsApp chatbot
            </a>
            <a href="/Ali_Awdeh_CV.pdf" className="btn" download>
              <Download className="h-4 w-4" aria-hidden="true" /> Download CV
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
