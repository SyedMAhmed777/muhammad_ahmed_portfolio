import { useEffect } from "react";
import { KoelShell } from "@/components/koel/KoelShell";
import { Plans } from "@/components/koel/pricing/Plans";
import { Estimator } from "@/components/koel/pricing/Estimator";
import { Support } from "@/components/koel/pricing/Support";
import { Faq } from "@/components/koel/pricing/Faq";
import { ClosingBand } from "@/components/koel/pricing/ClosingBand";

export default function KoelPricing() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <KoelShell onLanding={false}>
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-24 md:pt-32 pb-24 md:pb-32">
        <h1 className="font-display font-bold text-[2.75rem] md:text-[3.5rem] leading-[1.05] tracking-[-0.02em] text-balance text-[var(--k-green)] max-w-[16ch]">
          One clinic, one price. No per-seat maths.
        </h1>
        <p className="mt-5 text-lg leading-[1.55] text-[var(--k-muted)] max-w-[52ch]">
          Sample pricing for a concept product. Every plan includes all four channels and unlimited
          staff accounts.
        </p>

        <Plans />

        <div className="mt-24 md:mt-32">
          <h2 className="font-display font-bold text-4xl leading-[1.05] tracking-[-0.02em] text-balance text-[var(--k-green)]">
            Estimate your monthly cost
          </h2>
          <Estimator />
        </div>

        <Support />
        <Faq />
      </div>
      <ClosingBand />
    </KoelShell>
  );
}
