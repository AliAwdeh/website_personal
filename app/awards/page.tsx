import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { PageHero } from "@/components/PageHero";
import { Card } from "@/components/Card";
import { awards, memberships, patents } from "@/data/recognition";

export const metadata: Metadata = {
  title: "Lebanese Inventor, Patents & AI Engineering Awards",
  description:
    "International invention awards, IFIA membership, patents, and the practical R&D background behind Ali Awdeh's AI chatbot, machine learning, backend engineering, and automation work in Beirut, Lebanon.",
  keywords: [
    "Lebanese inventor AI",
    "Beirut inventor",
    "Ali Awdeh patents",
    "AI inventor Lebanon",
    "Lebanon invention awards",
    "machine learning inventor Beirut",
    "IFIA member Lebanon"
  ],
  openGraph: {
    title: "Lebanese Inventor, Patents & AI Engineering Awards - Ali Awdeh",
    description:
      "Patents, IFIA membership, and international invention awards supporting Ali Awdeh's AI chatbot, machine learning, backend, and automation work.",
    url: "https://aliawdeh.com/awards",
    type: "website",
  },
  alternates: { canonical: "https://aliawdeh.com/awards" },
};

function Gallery({ images, alt }: { images?: string[]; alt: string }) {
  if (!images?.length) return null;
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      {images.slice(0, 3).map((src) => (
        <a key={src} href={src} target="_blank" rel="noopener noreferrer">
          <img
            src={src}
            alt={alt}
            width={220}
            height={140}
            className="h-[140px] w-[220px] rounded-lg border border-white/10 object-cover transition hover:border-brand-accent/50"
            loading="lazy"
          />
        </a>
      ))}
    </div>
  );
}

export default function AwardsPage() {
  return (
    <>
      <PageHero
        eyebrow="Recognition"
        title="Awards, memberships, and patents"
        lead="My invention background shaped how I approach software and AI systems: prototype quickly, validate practically, communicate clearly, and design around real-world constraints."
      />

      {/* Awards */}
      <Section
        eyebrow="01 / Awards"
        title="International awards"
        subtitle="International recognition that supports practical R&D, technical communication, and execution."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {awards.map((a) => (
            <Card key={a.title}>
              <div className="space-y-2">
                <p className="font-mono text-xs text-brand-accent">{a.year}</p>
                <h3 className="text-lg font-semibold">{a.title}</h3>
                <p className="text-sm text-brand-dim">
                  {a.org} · {a.location}
                </p>
                <p className="mt-2 text-sm leading-relaxed">{a.blurb}</p>
                {a.professionalImpact && (
                  <p className="mt-2 text-sm leading-relaxed text-brand-dim">
                    <span className="font-medium text-brand-fg">Professional impact: </span>
                    {a.professionalImpact}
                  </p>
                )}
                <Gallery images={a.images} alt={a.title} />
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Memberships */}
      <Section eyebrow="02 / Memberships" title="Memberships" subtitle="Professional affiliations and verification.">
        <div className="grid gap-4 md:grid-cols-2">
          {memberships.map((m) => (
            <Card key={m.title}>
              <div className="space-y-2">
                <p className="font-mono text-xs text-brand-accent">{m.year}</p>
                <h3 className="text-lg font-semibold">{m.title}</h3>
                <p className="text-sm text-brand-dim">{m.org}</p>
                <p className="mt-2 text-sm leading-relaxed">{m.blurb}</p>
                {m.professionalImpact && (
                  <p className="mt-2 text-sm leading-relaxed text-brand-dim">
                    <span className="font-medium text-brand-fg">Professional impact: </span>
                    {m.professionalImpact}
                  </p>
                )}
                <Gallery images={m.images} alt={m.title} />
                {("verifyUrl" in m) && (m as any).verifyUrl && (
                  <a
                    href={(m as any).verifyUrl as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link mt-2 inline-block text-sm"
                  >
                    Verify on IFIA
                  </a>
                )}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Patents */}
      <Section eyebrow="03 / Patents" title="Patents" subtitle="Inventions and IP connected to prototyping, control systems, and practical constraints.">
        <div className="grid gap-4 md:grid-cols-2">
          {patents.map((p) => (
            <Card key={p.title}>
              <div className="space-y-2">
                <p className="font-mono text-xs text-brand-accent">{p.year}</p>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{p.blurb}</p>
                {p.professionalImpact && (
                  <p className="mt-2 text-sm leading-relaxed text-brand-dim">
                    <span className="font-medium text-brand-fg">Professional impact: </span>
                    {p.professionalImpact}
                  </p>
                )}
                <Gallery images={p.images} alt={p.title} />
                {p.pdfUrl && (
                  <a
                    href={p.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn mt-3"
                  >
                    View Patent PDF
                  </a>
                )}
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
