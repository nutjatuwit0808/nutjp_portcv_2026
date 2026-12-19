/** A plain inline list of technologies, separated like map legend entries. */
export function TechList({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <p className={`text-[0.8rem] leading-relaxed text-ink-2 ${className}`}>
      {items.map((t, i) => (
        <span key={t}>
          {i > 0 && <span className="mx-1.5 text-rule">/</span>}
          <span className="whitespace-nowrap">{t}</span>
        </span>
      ))}
    </p>
  );
}
