import Link from "next/link";

const navItems = [
  { href: "#live-matches", label: "Live" },
  { href: "#ball-by-ball", label: "Ball by ball" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="Krikbuzz Live home">
          <span aria-hidden="true" className="size-3 rounded-full bg-accent" />
          <span className="font-display text-2xl font-bold uppercase tracking-wide">Krikbuzz</span>
          <span className="rounded-sm bg-primary px-1.5 py-0.5 font-display text-xs font-semibold uppercase tracking-widest text-primary-foreground">
            Live
          </span>
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
