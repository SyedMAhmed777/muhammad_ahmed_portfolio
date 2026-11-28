import type { ReactNode } from "react";
import { TopStrip } from "./TopStrip";
import { KoelNav } from "./KoelNav";
import { KoelFooter } from "./KoelFooter";
import { useKoelBg } from "./shared";

export function SkipLink() {
  return (
    <a
      href="#koel-main"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById("koel-main")?.focus();
      }}
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:inline-flex focus:items-center focus:min-h-[44px] focus:px-5 focus:rounded-full focus:bg-[var(--k-green)] focus:text-white focus:text-sm focus:font-medium focus:ring-2 focus:ring-[var(--k-saffron)]"
    >
      Skip to content
    </a>
  );
}

/* centred sheet on dark backdrop at >=1024px; full-bleed paper below */
export function KoelSheet({ children, className = "" }: { children: ReactNode; className?: string }) {
  useKoelBg();
  return (
    <div className="koel-backdrop min-h-screen lg:py-8 lg:px-6">
      <div
        className={`koel-page font-sans w-full max-w-[1280px] mx-auto lg:rounded-[20px] overflow-x-clip lg:overflow-hidden
          lg:shadow-[0_48px_120px_-24px_rgba(0,0,0,0.7)] min-h-screen lg:min-h-[calc(100vh-4rem)]
          flex flex-col bg-[var(--k-paper)] text-[var(--k-text)] text-base leading-[1.55] ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

export function KoelShell({
  children,
  onLanding = false,
}: {
  children: ReactNode;
  onLanding?: boolean;
}) {
  return (
    <KoelSheet>
      <SkipLink />
      <header>
        <TopStrip />
        <KoelNav onLanding={onLanding} />
      </header>
      <main id="koel-main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <KoelFooter />
    </KoelSheet>
  );
}
