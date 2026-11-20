import Link from "next/link";
import { whatsappChatbotUrl } from "@/lib/whatsapp";

const pages = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/awards", label: "Awards & Patents" },
  { href: "/talks", label: "Talks" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-black/30">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-semibold">
            Ali Awdeh<span className="text-brand-accent">.</span>
          </p>
          <p className="p-dim mt-3 max-w-sm text-sm leading-relaxed">
            AI and backend software engineer in Beirut, Lebanon. AI chatbots, LLM evaluation, workflow automation, and backend systems for real operations.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-brand-dim">
            <span className="status-dot" /> Open to AI and backend roles
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-mute">Site</p>
          <ul className="mt-4 space-y-2 text-sm text-brand-dim">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="transition hover:text-brand-fg">{p.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-mute">Connect</p>
          <ul className="mt-4 space-y-2 text-sm text-brand-dim">
            <li><a href={whatsappChatbotUrl} className="transition hover:text-brand-fg" target="_blank" rel="noopener noreferrer">WhatsApp chatbot</a></li>
            <li><a href="mailto:Ali.I.Awdeh@gmail.com" className="transition hover:text-brand-fg">Email</a></li>
            <li><a href="https://linkedin.com/in/AliAwdeh" className="transition hover:text-brand-fg" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="https://github.com/aliawdeh" className="transition hover:text-brand-fg" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="container flex flex-col items-center justify-between gap-2 py-5 font-mono text-xs text-brand-mute sm:flex-row">
          <span>© {new Date().getFullYear()} Ali Awdeh</span>
          <span>Beirut, Lebanon</span>
        </div>
      </div>
    </footer>
  );
}
