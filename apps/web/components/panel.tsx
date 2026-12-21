import type { ReactNode } from "react";

interface PanelProps {
  id: string;
  title: string;
  eyebrow: string;
  children: ReactNode;
}

export function Panel({ id, title, eyebrow, children }: PanelProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="flex scroll-mt-20 flex-col gap-4 rounded-lg border border-border bg-card p-5 text-card-foreground md:p-6"
    >
      <div className="flex flex-col gap-1">
        <p className="text-xs font-medium uppercase tracking-widest text-primary">{eyebrow}</p>
        <h2 id={headingId} className="font-display text-2xl font-semibold uppercase">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
