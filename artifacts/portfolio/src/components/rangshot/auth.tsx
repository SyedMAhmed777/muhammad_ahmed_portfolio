import type { ReactNode } from "react";
import { Check, Sparkles } from "lucide-react";
import { useHashLocation } from "@/hooks/use-hash-location";
import { RangshotMark } from "./shared";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--b-accent)] focus-visible:ring-offset-2";

export function Field({
  label, type = "text", value, onChange, error, placeholder, autoComplete,
}: {
  label: string; type?: string; value: string;
  onChange: (v: string) => void; error?: string; placeholder?: string; autoComplete?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-[var(--b-ink)] mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={`w-full px-3.5 py-3 rounded-lg bg-[var(--b-surface)] border text-sm text-[var(--b-text)]
          outline-none transition-colors placeholder:text-[var(--b-muted)]/70
          ${error ? "border-red-400" : "border-[var(--b-line)] focus:border-[var(--b-accent)]"}`}
      />
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function GoogleButton() {
  return (
    <button
      type="button"
      className={`w-full inline-flex items-center justify-center gap-2.5 h-12 rounded-lg border border-[var(--b-line)]
        bg-[var(--b-surface)] text-sm font-medium text-[var(--b-ink)] hover:border-[var(--b-muted)] transition-colors cursor-pointer ${FOCUS}`}
    >
      <svg viewBox="0 0 18 18" className="w-[18px] h-[18px]" aria-hidden="true">
        <path fill="#4285F4" d="M17.6 9.2c0-.6-.05-1.2-.16-1.76H9v3.34h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.58 2.64-3.9 2.64-6.56z"/>
        <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.26c-.8.55-1.84.87-3.05.87-2.35 0-4.34-1.58-5.05-3.72H.92v2.33A9 9 0 0 0 9 18z"/>
        <path fill="#FBBC05" d="M3.95 10.7A5.4 5.4 0 0 1 3.66 9c0-.6.1-1.17.28-1.7V4.97H.92A9 9 0 0 0 0 9c0 1.45.35 2.83.92 4.03l3.03-2.33z"/>
        <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.34l2.58-2.58A8.98 8.98 0 0 0 9 0 9 9 0 0 0 .92 4.97l3.03 2.33C4.66 5.16 6.65 3.58 9 3.58z"/>
      </svg>
      Continue with Google
    </button>
  );
}

export function ConceptNote() {
  return (
    <p className="mt-6 text-center text-xs text-[var(--b-muted)]">
      Rangshot is a concept project. No account is created and nothing is sent.
    </p>
  );
}

/* left form + right benefits panel, per the Orshot signup reference */
export function AuthShell({
  title, sub, children, asideTitle, asidePoints, footer,
}: {
  title: string; sub: string; children: ReactNode;
  asideTitle: string; asidePoints: string[]; footer?: ReactNode;
}) {
  const [, navigate] = useHashLocation();
  return (
    <div className="flex-1 flex">
      <div className="w-full lg:w-[46%] flex flex-col justify-center px-5 sm:px-12 py-14">
        <button type="button" onClick={() => navigate("/concept/rangshot")} className={`self-start inline-flex items-center gap-2.5 mb-10 cursor-pointer ${FOCUS}`}>
          <RangshotMark />
          <span className="font-bold text-xl tracking-tight text-[var(--b-ink)]">Rangshot</span>
        </button>
        <h1 className="font-bold text-3xl sm:text-4xl tracking-tight text-[var(--b-ink)]">{title}</h1>
        <p className="mt-3 text-[var(--b-muted)] leading-[1.6] max-w-[42ch]">{sub}</p>
        <div className="mt-8 max-w-[400px]">{children}</div>
        {footer}
      </div>
      <div className="hidden lg:flex flex-1 bg-[var(--b-ink)] text-white flex-col justify-center px-14 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-25"
          style={{ backgroundImage: "radial-gradient(circle at 75% 20%, rgba(228,65,31,0.7), transparent 45%), radial-gradient(circle at 20% 85%, rgba(30,138,90,0.5), transparent 40%)" }}
        />
        <div className="relative">
          <span className="inline-flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full border border-white/20 text-white/80">
            <Sparkles className="w-4 h-4 text-[var(--b-accent)]" /> Rendered on autopilot
          </span>
          <h2 className="mt-6 font-bold text-3xl xl:text-4xl leading-tight text-balance">{asideTitle}</h2>
          <ul className="mt-8 space-y-4">
            {asidePoints.map((p) => (
              <li key={p} className="flex items-start gap-3 text-white/85 text-[15px] leading-[1.55]">
                <Check className="w-5 h-5 mt-0.5 text-[var(--b-accent)] shrink-0" /> {p}
              </li>
            ))}
          </ul>
          <p className="mt-10 pt-6 border-t border-white/15 text-sm text-white/55">
            A concept project designed and built by Muhammad Ahmed.
          </p>
        </div>
      </div>
    </div>
  );
}
