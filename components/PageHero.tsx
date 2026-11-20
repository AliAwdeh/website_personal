type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
};

/** Top-of-page heading block used by every inner page. */
export function PageHero({ eyebrow, title, lead, children }: PageHeroProps) {
  return (
    <section className="container pb-2 pt-14 sm:pt-20">
      <div className="max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-5xl">{title}</h1>
        {lead && <p className="p-dim mt-5 text-lg leading-relaxed">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
