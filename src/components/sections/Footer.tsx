import { navItems, site } from "@/content/site";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="on-dark pb-sticky bg-surface-dark text-ink-inverse">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <Logo height={40} />
            <p className="mt-6 max-w-xl rounded-[var(--radius-md)] border border-line-dark p-4 text-sm leading-relaxed text-ink-inverse-muted">
              <strong className="block font-display text-base font-bold uppercase tracking-wider text-ink-inverse">
                A note on your health
              </strong>
              {site.healthNote}
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-1 md:grid-cols-1">
              {navItems.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="inline-flex min-h-11 items-center text-ink-inverse-muted hover:text-ink-inverse">
                    {n.label}
                  </a>
                </li>
              ))}
              {site.legalLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-11 items-center text-ink-inverse-muted hover:text-ink-inverse">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line-dark pt-6 text-sm text-ink-inverse-muted sm:flex-row sm:justify-between">
          <p>&copy; {site.copyrightYear} {site.brand}.</p>
          <p>{site.brandLine}</p>
        </div>
      </div>
    </footer>
  );
}
