"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/awards", label: "Awards & Patents" },
  { href: "/talks", label: "Talks" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-brand-bg/75 backdrop-blur-md">
      <div className="container flex min-h-16 items-center justify-between py-3">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight" onClick={closeMenu}>
          Ali Awdeh<span className="text-brand-accent">.</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm transition hover:text-brand-fg ${
                  active ? "text-brand-fg" : "text-brand-dim"
                }`}
              >
                {l.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-[13px] h-px bg-brand-accent shadow-[0_0_12px_rgba(197,245,71,0.9)]" />
                )}
              </Link>
            );
          })}
          <a className="btn ml-3" href="/Ali_Awdeh_CV.pdf" target="_blank" rel="noopener noreferrer">
            <Download className="h-4 w-4" /> CV
          </a>
        </nav>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {isOpen && (
        <nav className="border-t border-white/10 bg-brand-bg/95 backdrop-blur md:hidden" aria-label="Mobile">
          <div className="container grid gap-1 py-3">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-xl px-4 text-sm ${
                    active ? "bg-white/[0.06] text-brand-fg" : "text-brand-dim hover:bg-white/[0.04]"
                  }`}
                >
                  {active && <span className="mr-3 h-1.5 w-1.5 rounded-full bg-brand-accent" />}
                  {l.label}
                </Link>
              );
            })}
            <a
              className="btn btn-accent mt-2"
              href="/Ali_Awdeh_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
