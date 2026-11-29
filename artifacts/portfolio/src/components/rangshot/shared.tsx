import { useEffect, type ReactNode } from "react";

/* paper background on html/body while a Rangshot page is mounted */
export function useRangshotBg() {
  useEffect(() => {
    document.documentElement.classList.add("rangshot-active");
    return () => document.documentElement.classList.remove("rangshot-active");
  }, []);
}

/* brand mark: vermilion tile, white fan of color swatches (rang = color) */
export function RangshotMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
      <rect width="32" height="32" rx="8" fill="var(--b-accent)" />
      {/* swatch fan: three rotated cards */}
      <g transform="rotate(-22 16 18)">
        <rect x="10.5" y="9" width="11" height="15" rx="2.5" fill="#fff" opacity="0.45" />
      </g>
      <g transform="rotate(22 16 18)">
        <rect x="10.5" y="9" width="11" height="15" rx="2.5" fill="#fff" opacity="0.7" />
      </g>
      <rect x="10.5" y="8" width="11" height="15" rx="2.5" fill="#fff" />
      <rect x="13" y="10.5" width="6" height="3.5" rx="1.2" fill="var(--b-accent)" />
    </svg>
  );
}

export function SkipLink() {
  return (
    <a
      href="#rangshot-main"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById("rangshot-main")?.focus();
      }}
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:inline-flex focus:items-center focus:min-h-[44px] focus:px-5 focus:rounded-full focus:bg-[var(--b-ink)] focus:text-white focus:text-sm focus:font-medium focus:ring-2 focus:ring-[var(--b-accent)]"
    >
      Skip to content
    </a>
  );
}

/* centred sheet on dark backdrop at >=1024px; full-bleed paper below */
export function RangshotSheet({ children, className = "" }: { children: ReactNode; className?: string }) {
  useRangshotBg();
  return (
    <div className="rangshot-backdrop min-h-screen lg:py-8 lg:px-6">
      <div
        className={`rangshot-page font-sans w-full max-w-[1400px] mx-auto lg:rounded-[20px] overflow-x-clip lg:overflow-hidden
          lg:shadow-[0_48px_120px_-24px_rgba(0,0,0,0.7)] min-h-screen lg:min-h-[calc(100vh-4rem)]
          flex flex-col bg-[var(--b-paper)] text-[var(--b-text)] text-base leading-[1.55] ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--b-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--b-paper)]";

export function DarkButton({
  children,
  className = "",
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[var(--b-ink)] text-white text-sm font-medium
        cursor-pointer transition-colors hover:bg-black active:bg-black ${FOCUS} ${className}`}
    >
      {children}
    </button>
  );
}

export function OutlineButton({
  children,
  className = "",
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[var(--b-surface)] text-[var(--b-ink)]
        border border-[var(--b-line)] text-sm font-medium cursor-pointer transition-colors
        hover:border-[var(--b-muted)] active:bg-[var(--b-paper)] ${FOCUS} ${className}`}
    >
      {children}
    </button>
  );
}

/* numbered section eyebrow chip, e.g. "01 — DESIGN" */
export function Eyebrow({ num, label }: { num?: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium px-3 py-1 rounded-full border border-[var(--b-line)] bg-[var(--b-surface)] text-[var(--b-muted)]">
      {num && <span className="text-[var(--b-accent)] font-semibold">{num}</span>}
      {num && <span aria-hidden="true">-</span>}
      {label}
    </span>
  );
}

/* section heading: strong line + optional serif-italic second line */
export function SectionTitle({
  line1,
  line2,
  sub,
  id,
  center = false,
}: {
  line1: string;
  line2?: string;
  sub?: string;
  id?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      <h2
        id={id}
        className="font-sans font-bold text-3xl md:text-[2.75rem] lg:text-[3.5rem] leading-[1.06] tracking-[-0.02em] text-balance text-[var(--b-ink)]"
      >
        {line1}
        {line2 && (
          <>
            {" "}
            <span className="rangshot-serif">{line2}</span>
          </>
        )}
      </h2>
      {sub && (
        <p className={`mt-5 text-base md:text-lg leading-[1.6] max-w-[62ch] text-[var(--b-muted)] ${center ? "mx-auto" : ""}`}>
          {sub}
        </p>
      )}
    </div>
  );
}

/* small white feature pill with accent check */
export function CheckPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium px-3.5 py-2 rounded-full border border-[var(--b-line)] bg-[var(--b-surface)] text-[var(--b-text)]">
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
        <circle cx="7" cy="7" r="7" fill="var(--b-accent)" />
        <path d="M4 7.2 L6.2 9.4 L10 5" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {children}
    </span>
  );
}

export function ArrowRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M2 8h11M9.5 3.5 14 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
