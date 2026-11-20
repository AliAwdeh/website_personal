export function Timeline({ items }: { items: { year: string; title: string; subtitle?: string }[] }) {
  return (
    <ol className="relative ml-1.5 border-l border-white/10">
      {items.map((it) => (
        <li key={`${it.year}-${it.title}`} className="relative pb-8 pl-7 last:pb-0">
          <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-brand-accent bg-brand-bg" />
          <p className="font-mono text-xs text-brand-accent">{it.year}</p>
          <h3 className="mt-1 text-lg font-medium">{it.title}</h3>
          {it.subtitle && <p className="mt-1 leading-relaxed text-brand-dim">{it.subtitle}</p>}
        </li>
      ))}
    </ol>
  );
}
