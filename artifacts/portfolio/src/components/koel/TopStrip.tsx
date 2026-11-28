import { ArrowLeft } from "lucide-react";
import { useBackNavigation } from "@/hooks/use-back-navigation";

export function TopStrip() {
  const { goBack } = useBackNavigation();
  return (
    <div className="bg-[var(--k-green)] text-[var(--k-on-green)]">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 min-h-9 py-1.5 flex items-center justify-between gap-4 text-xs sm:text-sm">
        <button
          type="button"
          onClick={() => goBack()}
          className="inline-flex items-center gap-1.5 min-h-[32px] text-white hover:text-[var(--k-saffron)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-saffron)] rounded-sm shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to portfolio
        </button>
        <p className="text-right leading-snug">Concept project. Designed and built by Muhammad Ahmed.</p>
      </div>
    </div>
  );
}
