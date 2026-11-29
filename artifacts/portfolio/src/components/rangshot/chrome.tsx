import { useState, type ReactNode } from "react";
import { ChevronDown, Menu, X, ArrowLeft, Linkedin, Github, Monitor } from "lucide-react";
import { useHashLocation } from "@/hooks/use-hash-location";
import { RangshotMark, RangshotSheet, SkipLink } from "./shared";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--b-accent)] focus-visible:ring-offset-2";

export function TopStrip() {
  const [, navigate] = useHashLocation();
  return (
    <div className="bg-[var(--b-ink)] text-white text-sm">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <button
          type="button"
          onClick={() => navigate("/")}
          className={`inline-flex items-center gap-2 min-h-[36px] font-medium text-white/85 hover:text-white transition-colors cursor-pointer ${FOCUS}`}
        >
          <ArrowLeft className="w-4 h-4" /> Back to portfolio
        </button>
        <p className="text-white/60">Concept project. Designed and built by Muhammad Ahmed.</p>
      </div>
    </div>
  );
}

const NAV_LINKS: { label: string; href?: string; route?: string; chevron?: boolean }[] = [
  { label: "Product", href: "#b-design", chevron: true },
  { label: "Automate", href: "#b-automate", chevron: true },
  { label: "Agents", href: "#b-agents", chevron: true },
  { label: "Embed", href: "#b-embed" },
  { label: "Pricing", href: "#b-pricing" },
  { label: "Stories", route: "/concept/rangshot/stories", chevron: true },
];

const scrollTo = (hash: string) => {
  document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export function RangshotNav() {
  const [location, navigate] = useHashLocation();
  const [open, setOpen] = useState(false);
  const goLink = (l: (typeof NAV_LINKS)[number]) => {
    if (l.route) {
      navigate(l.route);
    } else if (l.href) {
      const href = l.href;
      if (location === '/concept/rangshot') {
        scrollTo(href);
      } else {
        navigate('/concept/rangshot');
        setTimeout(() => scrollTo(href), 250);
      }
    }
  };
  const goHome = () => {
    if (location !== '/concept/rangshot') navigate('/concept/rangshot');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <nav aria-label="Rangshot" className="bg-[var(--b-paper)]/95 backdrop-blur border-b border-[var(--b-line)] sticky top-0 z-40">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={goHome}
          className={`inline-flex items-center gap-2.5 cursor-pointer ${FOCUS}`}
        >
          <RangshotMark />
          <span className="font-bold text-xl tracking-tight text-[var(--b-ink)]">Rangshot</span>
        </button>

        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((l) => (
            <button
              key={l.label}
              type="button"
              onClick={() => goLink(l)}
              className={`inline-flex items-center gap-1 text-sm text-[var(--b-text)] hover:text-[var(--b-ink)] transition-colors cursor-pointer ${FOCUS}`}
            >
              {l.label}
              {l.chevron && <ChevronDown className="w-3.5 h-3.5 text-[var(--b-muted)]" aria-hidden="true" />}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/concept/rangshot/login")}
            className={`hidden sm:inline-flex text-sm font-medium text-[var(--b-text)] hover:text-[var(--b-ink)] cursor-pointer ${FOCUS}`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => navigate("/concept/rangshot/signup")}
            className={`hidden sm:inline-flex items-center h-9 px-4 rounded-lg bg-[var(--b-accent)] text-white text-sm font-medium hover:bg-[var(--b-accent-2)] transition-colors cursor-pointer ${FOCUS}`}
          >
            Signup
          </button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[var(--b-line)] text-[var(--b-ink)] cursor-pointer ${FOCUS}`}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[var(--b-line)] px-5 py-4 bg-[var(--b-paper)]">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                type="button"
                onClick={() => {
                  setOpen(false);
                  goLink(l);
                }}
                className={`text-left py-3 px-2 rounded-lg text-[var(--b-text)] hover:bg-[var(--b-surface)] cursor-pointer ${FOCUS}`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

const FOOTER_COLS: { title: string; links: string[] }[] = [
  {
    title: "Features",
    links: ["Workflow automations", "Template library", "Rangshot Studio", "Smart resize", "AI design agent", "Rangshot Embed", "Signed URLs", "Brand assets", "Social publishing", "View all features"],
  },
  {
    title: "Solutions",
    links: ["Image generation API", "PDF generation API", "Video generation API", "Banner generation API", "Design tool imports", "For agencies", "For startups", "Visual automation", "Content at scale"],
  },
  {
    title: "Docs and help",
    links: ["Help center", "Documentation", "API reference", "SDKs", "Integrations"],
  },
  {
    title: "Use cases",
    links: ["Ad banners", "Social media images", "eCommerce images", "Property flyers", "Catalogue PDFs"],
  },
  {
    title: "Built with Rangshot",
    links: ["Template generator", "Certificate generator", "Carousel generator", "Screenshot generator", "Link preview generator", "View all tools"],
  },
  {
    title: "Company",
    links: ["About", "Customer stories", "Blog", "Changelog", "Contact", "Open stats"],
  },
];

const FOOTER_ROUTES: Record<string, string> = {
  About: "/concept/rangshot/about",
  "Customer stories": "/concept/rangshot/stories",
};

export function RangshotFooter() {
  const [, navigate] = useHashLocation();
  return (
    <footer className="border-t border-[var(--b-line)]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-14 pb-8">
        <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <RangshotMark />
              <span className="font-bold text-xl tracking-tight text-[var(--b-ink)]">Rangshot</span>
            </div>
            <p className="mt-4 text-sm text-[var(--b-muted)] leading-[1.6] max-w-[26ch]">
              Automated visual content platform for marketing teams.
            </p>
            <div className="flex items-center gap-2.5 mt-5">
              {[Linkedin, Github, Monitor].map((Icon, i) => (
                <span key={i} className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[var(--b-line)] text-[var(--b-muted)]">
                  <Icon className="w-4 h-4" />
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => navigate("/")}
              className={`mt-6 text-sm text-[var(--b-muted)] hover:text-[var(--b-ink)] transition-colors cursor-pointer ${FOCUS}`}
            >
              Back to portfolio
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-10">
            {FOOTER_COLS.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-semibold text-[var(--b-ink)] mb-4">{col.title}</p>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      {FOOTER_ROUTES[link] ? (
                        <button
                          type="button"
                          onClick={() => navigate(FOOTER_ROUTES[link])}
                          className={`text-sm text-[var(--b-muted)] hover:text-[var(--b-ink)] transition-colors cursor-pointer ${FOCUS}`}
                        >
                          {link}
                        </button>
                      ) : (
                        <span className="text-sm text-[var(--b-muted)] hover:text-[var(--b-ink)] transition-colors cursor-default">
                          {link}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[var(--b-line)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--b-muted)]">© 2026 Rangshot. A concept project by Muhammad Ahmed.</p>
          <div className="flex items-center gap-6 text-sm text-[var(--b-muted)]">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function RangshotShell({ children }: { children: ReactNode }) {
  return (
    <RangshotSheet>
      <SkipLink />
      <header>
        <TopStrip />
        <RangshotNav />
      </header>
      <main id="rangshot-main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <RangshotFooter />
    </RangshotSheet>
  );
}
