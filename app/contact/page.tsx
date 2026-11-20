import type { Metadata } from "next";
import { Badge } from "@/components/Badge";
import { Bot, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { whatsappChatbotUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Ali Awdeh - AI Chatbots, Machine Learning & Backend Engineering",
  description:
    "Contact Ali Awdeh in Beirut, Lebanon for AI chatbot development, WhatsApp chatbot workflows, machine learning systems, backend software engineering, automation, product-engineering, process-improvement, and technical advisory opportunities.",
  keywords: [
    "AI chatbot",
    "AI chatbot developer",
    "AI chatbot for business",
    "contact AI engineer Lebanon",
    "AI chatbot developer Beirut",
    "AI chatbot developer Lebanon",
    "custom AI chatbot Lebanon",
    "WhatsApp chatbot Lebanon",
    "WhatsApp chatbot for business",
    "WhatsApp chatbot developer Beirut",
    "machine learning engineer Lebanon",
    "machine learning engineer Beirut",
    "AI automation Lebanon",
    "AI consultant Lebanon",
    "Ali Awdeh contact",
    "Lebanon AI consultant",
    "chatbot developer Lebanon"
  ],
  openGraph: {
    title: "Contact Ali Awdeh - AI Chatbots, Machine Learning & Backend Engineering",
    description:
      "Reach Ali Awdeh for AI chatbots, WhatsApp chatbot workflows, machine learning, backend systems, and automation in Beirut, Lebanon.",
    url: "https://aliawdeh.com/contact",
    type: "website",
  },
  alternates: { canonical: "https://aliawdeh.com/contact" },
};

const profileHighlights = [
  "AI systems and automation",
  "AI chatbots and WhatsApp chatbot workflows",
  "Machine learning and LLM systems",
  "Backend and integration engineering",
  "Product and process improvement",
  "LLM evaluation and guardrails",
  "Workflow automation and reporting",
  "Patents and international awards",
];

const channels = [
  {
    icon: Bot,
    label: "WhatsApp chatbot",
    value: "+961 71 056 438",
    note: "Try the assistant I built",
    href: whatsappChatbotUrl,
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: "Ali.I.Awdeh@gmail.com",
    note: "Best for roles and projects",
    href: "mailto:Ali.I.Awdeh@gmail.com",
    external: false,
  },
  {
    icon: MessageCircle,
    label: "Direct WhatsApp",
    value: "+961 71 161 670",
    note: "Reach me personally",
    href: "https://wa.me/96171161670",
    external: true,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/AliAwdeh",
    note: "Professional profile",
    href: "https://linkedin.com/in/AliAwdeh",
    external: true,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/aliawdeh",
    note: "Code and experiments",
    href: "https://github.com/aliawdeh",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build something that works in production"
        lead="Reach out about AI chatbot development, WhatsApp chatbot workflows, machine learning systems, AI automation, backend engineering roles, or technical advisory."
      />

      <section className="section !pt-10">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <ul className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {channels.map((c, i) => {
              const Icon = c.icon;
              return (
                <li key={c.label} className={i === 0 ? "sm:col-span-2 lg:col-span-1 xl:col-span-2" : ""}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`card card-hover flex h-full items-start gap-4 p-5 ${i === 0 ? "border-brand-accent/40" : ""}`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-brand-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-brand-mute">{c.label}</span>
                      <span className="mt-1 block break-words font-medium">{c.value}</span>
                      <span className="mt-0.5 block text-sm text-brand-dim">{c.note}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="card p-6 sm:p-8">
            <h2 className="text-xl font-semibold">Ali Awdeh, AI &amp; Backend Software Engineer</h2>
            <p className="p-dim mt-3 leading-relaxed">
              Best fit: serious long-term opportunities where AI, automation, backend engineering, and product thinking can improve real business operations.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {profileHighlights.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3">
              <a href="/Ali_Awdeh_CV.pdf" className="btn btn-accent" download>
                Download CV
              </a>
              <a href="/docs/patents_portfolio.pdf" className="btn" target="_blank" rel="noopener noreferrer">
                Patent portfolio
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
