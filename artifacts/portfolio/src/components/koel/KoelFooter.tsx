const linkClass =
  "inline-flex items-center min-h-[44px] px-3 text-sm font-medium text-[var(--k-muted)] hover:text-[var(--k-green)] hover:underline underline-offset-4 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]";

export function KoelFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--k-line)]">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-sm text-[var(--k-muted)]">© {year} Koel. A concept by Muhammad Ahmed.</p>
        <nav className="flex items-center gap-1" aria-label="Footer">
          <a href="#/concept/koel/pricing" className={linkClass}>Pricing</a>
          <a href="#/concept/koel/login" className={linkClass}>Sign in</a>
          <a href="#/" className={linkClass}>Portfolio</a>
          <a href="#/projects" className={linkClass}>All projects</a>
        </nav>
      </div>
    </footer>
  );
}
