import { useHashLocation } from "@/hooks/use-hash-location";
import { KoelMark, PrimaryButton, scrollToId } from "./shared";

export const GET_STARTED_FLAG = "koel_scroll_get_started";

export function goToGetStarted(navigate: (to: string) => void) {
  sessionStorage.setItem(GET_STARTED_FLAG, "1");
  navigate("/concept/koel");
}

export function consumeGetStartedFlag() {
  if (sessionStorage.getItem(GET_STARTED_FLAG)) {
    sessionStorage.removeItem(GET_STARTED_FLAG);
    scrollToId("get-started");
  }
}

const linkClass =
  "items-center min-h-[44px] px-2 text-sm font-medium text-[var(--k-text)] hover:text-[var(--k-green)] hover:underline underline-offset-4 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]";

export function KoelNav({ onLanding = false }: { onLanding?: boolean }) {
  const [, navigate] = useHashLocation();

  return (
    <nav className="max-w-[1120px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between" aria-label="Koel">
      <a
        href="#/concept/koel"
        className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]"
        aria-label="Koel home"
      >
        <KoelMark size={30} />
        <span className="font-display font-bold text-xl tracking-[-0.02em] text-[var(--k-green)] lowercase">
          koel
        </span>
      </a>
      <div className="flex items-center gap-2 sm:gap-6">
        <a href="#/concept/koel/pricing" className={`${linkClass} hidden sm:inline-flex`}>
          Pricing
        </a>
        <a href="#/concept/koel/login" className={`${linkClass} inline-flex`}>
          Sign in
        </a>
        <PrimaryButton
          onClick={() => (onLanding ? scrollToId("get-started") : goToGetStarted(navigate))}
          className="!h-11 !px-5"
        >
          Book a demo
        </PrimaryButton>
      </div>
    </nav>
  );
}
