import { useHashLocation } from "@/hooks/use-hash-location";
import { goToGetStarted } from "../KoelNav";
import { WhiteButton } from "../shared";

export function ClosingBand() {
  const [, navigate] = useHashLocation();
  return (
    <section className="bg-[var(--k-green)]">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-24 md:py-32">
        <h2 className="font-display font-bold text-4xl md:text-[3.25rem] leading-[1.05] tracking-[-0.02em] text-balance text-white max-w-[18ch]">
          See it answer your clinic's calls.
        </h2>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <WhiteButton onClick={() => goToGetStarted(navigate)}>Book a demo</WhiteButton>
          <a
            href="#/concept/koel"
            className="inline-flex items-center min-h-[48px] px-2 text-base font-medium text-[var(--k-on-green)] underline underline-offset-4 decoration-white/30 hover:text-white hover:decoration-white transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-saffron)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--k-green)]"
          >
            Back to overview
          </a>
        </div>
      </div>
    </section>
  );
}
