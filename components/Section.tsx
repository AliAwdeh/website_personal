type SectionProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  id?: string;
  children: React.ReactNode;
};

export function Section({ title, subtitle, eyebrow, id, children }: SectionProps) {
  return (
    <section className="section" id={id}>
      <div className="mb-10 max-w-3xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="h2">{title}</h2>
        {subtitle && <p className="p-dim mt-3 text-base leading-relaxed sm:text-lg">{subtitle}</p>}
      </div>
      <div className="reveal">{children}</div>
    </section>
  );
}
