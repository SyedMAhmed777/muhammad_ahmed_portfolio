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

export function KoelShell({
  children,
  onLanding = false,
}: {
  children: ReactNode;
  onLanding?: boolean;
}) {
  useKoelBg();
  return (
    <div className="koel-page font-sans min-h-screen flex flex-col overflow-x-clip bg-[var(--k-paper)] text-[var(--k-text)] text-base leading-[1.55]">
      <SkipLink />
      <header>
        <TopStrip />
        <KoelNav onLanding={onLanding} />
      </header>
      <main id="koel-main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <KoelFooter />
    </div>
  );
}
