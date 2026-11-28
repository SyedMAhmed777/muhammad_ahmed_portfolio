import { Check } from "lucide-react";
import { useHashLocation } from "@/hooks/use-hash-location";
import { goToGetStarted } from "../KoelNav";
import { PrimaryButton, WhiteButton } from "../shared";

const CLINIC_FEATURES = [
  "500 conversations a month included",
  "Phone, SMS, web chat and email",
  "Calendar and patient record sync",
  "Unlimited staff accounts",
  "$0.20 per extra conversation",
];

const GROUP_FEATURES = [
  "Volume pricing across locations",
  "Shared waitlist between branches",
  "Guided setup and staff training",
  "Priority support line",
];

export function Plans() {
  const [, navigate] = useHashLocation();
  return (
    <div className="grid md:grid-cols-2 gap-5 mt-16">
      {/* Clinic */}
      <div className="rounded-2xl bg-[var(--k-surface)] border border-[var(--k-line)] p-6 sm:p-8 flex flex-col">
        <h2 className="font-display font-bold text-2xl tracking-[-0.02em] text-[var(--k-green)]">Clinic</h2>
        <p className="mt-1 text-sm text-[var(--k-muted)]">For a single practice.</p>
        <p className="mt-6">
          <span className="font-display font-bold text-5xl tracking-[-0.02em] text-[var(--k-green)]">$149</span>
        </p>
        <p className="mt-1 text-sm text-[var(--k-muted)]">per location, per month</p>
        <PrimaryButton onClick={() => navigate("/concept/koel/signup")} className="mt-7 w-full">
          Start free for 14 days
        </PrimaryButton>
        <hr className="my-7 border-[var(--k-line)]" />
        <ul className="space-y-3">
          {CLINIC_FEATURES.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--k-text)]">
              <Check className="w-4 h-4 mt-0.5 text-[var(--k-leaf-ink)] shrink-0" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Group */}
      <div className="rounded-2xl bg-[var(--k-green)] p-6 sm:p-8 flex flex-col">
        <h2 className="font-display font-bold text-2xl tracking-[-0.02em] text-white">Group</h2>
        <p className="mt-1 text-sm text-[var(--k-on-green)]">For practices with several locations.</p>
        <p className="mt-6">
          <span className="font-display font-bold text-5xl tracking-[-0.02em] text-white">Custom</span>
        </p>
        <p className="mt-1 text-sm text-[var(--k-on-green)]">shaped to your locations and volume</p>
        <WhiteButton onClick={() => goToGetStarted(navigate)} className="mt-7 w-full">
          Talk to us
        </WhiteButton>
        <hr className="my-7 border-white/16" />
        <p className="text-sm font-medium text-white mb-3">Everything in Clinic, plus:</p>
        <ul className="space-y-3">
          {GROUP_FEATURES.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--k-on-green)]">
              <Check className="w-4 h-4 mt-0.5 text-[var(--k-saffron)] shrink-0" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
