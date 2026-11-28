import { motion, useReducedMotion } from "framer-motion";
import { useEffect, type ReactNode } from "react";

export const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

/* paper background on html/body while a Koel page is mounted (overscroll, footer gaps) */
export function useKoelBg() {
  useEffect(() => {
    document.documentElement.classList.add("koel-active");
    return () => document.documentElement.classList.remove("koel-active");
  }, []);
}

/* ── brand mark: bottle-green tile, white bird head, saffron eye, call arcs ── */
export function KoelMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
      <rect width="32" height="32" rx="8" fill="var(--k-green)" />
      {/* bird head facing right */}
      <circle cx="12.5" cy="15.5" r="5.8" fill="var(--k-surface)" />
      <path d="M17.4 12.4 L24.8 15.6 L17.4 18.8 Z" fill="var(--k-surface)" />
      {/* saffron eye */}
      <circle cx="14" cy="13.6" r="1.5" fill="var(--k-saffron)" />
      {/* call arcs in front of the beak */}
      <path d="M22.6 12.2 a4.6 4.6 0 0 1 0 6.8" fill="none" stroke="var(--k-surface)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M25.4 9.8 a7.6 7.6 0 0 1 0 11.6" fill="none" stroke="var(--k-surface)" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

/* ── appointment slip panel: green, perforated top edge ──── */
export function SlipPanel({
  children,
  className = "",
  light = false,
}: {
  children: ReactNode;
  className?: string;
  light?: boolean;
}) {
  const notch = light ? "var(--k-paper)" : "var(--k-paper)";
  return (
    <div
      className={`relative rounded-[20px] ${light ? "bg-[var(--k-surface)] border border-[var(--k-line)]" : "bg-[var(--k-green)]"} ${className}`}
    >
      {/* perforated top edge: row of paper-coloured semicircles */}
      <div
        aria-hidden="true"
        className="absolute -top-[7px] left-5 right-5 h-[14px] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 11px 7px, ${notch} 6px, transparent 6.8px)`,
          backgroundSize: "24px 14px",
          backgroundRepeat: "repeat-x",
        }}
      />
      {children}
    </div>
  );
}

export function SlipCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl bg-[var(--k-surface)] border border-[var(--k-line)] ${className}`}>
      {children}
    </div>
  );
}

/* ── buttons (no hover-lift; colour change + pressed state) ─ */
const FOCUS_LIGHT =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--k-paper)]";
const FOCUS_GREEN =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-saffron)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--k-green)]";

export function PrimaryButton({
  children,
  onClick,
  large = false,
  type = "button",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  large?: boolean;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[var(--k-green)] text-white font-medium cursor-pointer
        transition-colors hover:bg-[var(--k-green-2)] active:bg-[var(--k-green-3)] ${FOCUS_LIGHT}
        ${large ? "h-14 px-8 text-base" : "h-12 px-6 text-sm"} ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  onClick,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-[var(--k-surface)] text-[var(--k-green)]
        border border-[var(--k-line)] text-sm font-medium cursor-pointer transition-colors
        hover:border-[var(--k-green)] active:bg-[var(--k-tint)] ${FOCUS_LIGHT} ${className}`}
    >
      {children}
    </button>
  );
}

export function WhiteButton({
  children,
  onClick,
  large = false,
  type = "button",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  large?: boolean;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-white text-[var(--k-green)] font-medium cursor-pointer
        transition-colors hover:bg-[var(--k-tint)] active:bg-[var(--k-line)] ${FOCUS_GREEN}
        ${large ? "h-14 px-8 text-base" : "h-12 px-6 text-sm"} ${className}`}
    >
      {children}
    </button>
  );
}

/* ── chips ──────────────────────────────────────────────── */
const CHIP_TONES = {
  leaf: "text-[var(--k-leaf-ink)] bg-[var(--k-leaf)]/10 border-[var(--k-leaf)]/30",
  saffron: "text-[var(--k-saffron-ink)] bg-[var(--k-saffron-tint)] border-[var(--k-saffron)]/40",
  signal: "text-[var(--k-signal)] bg-[var(--k-signal)]/10 border-[var(--k-signal)]/30",
  neutral: "text-[var(--k-muted)] bg-[var(--k-tint)] border-[var(--k-line)]",
  green: "text-[var(--k-green)] bg-[var(--k-tint)] border-[var(--k-green)]/25",
} as const;

export type ChipTone = keyof typeof CHIP_TONES;

export function Chip({
  children,
  tone = "neutral",
  icon,
  className = "",
}: {
  children: ReactNode;
  tone?: ChipTone;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium px-2.5 py-1 rounded-full border ${CHIP_TONES[tone]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}

export function TokenTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center whitespace-nowrap text-xs font-semibold px-2 py-0.5 rounded-md bg-[var(--k-saffron-tint)] text-[var(--k-saffron-ink)] border border-[var(--k-saffron)]/40">
      {children}
    </span>
  );
}

/* ── avatars ────────────────────────────────────────────── */
const AVATAR_COLORS = [
  "bg-[var(--k-green)]/10 text-[var(--k-green)]",
  "bg-[var(--k-saffron-tint)] text-[var(--k-saffron-ink)]",
  "bg-[var(--k-leaf)]/15 text-[var(--k-leaf-ink)]",
  "bg-[var(--k-signal)]/10 text-[var(--k-signal)]",
];

export function Avatar({
  name,
  index = 0,
  size = 28,
}: {
  name: string;
  index?: number;
  size?: number;
}) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-full font-semibold shrink-0 ${AVATAR_COLORS[index % AVATAR_COLORS.length]}`}
      style={{ width: size, height: size, fontSize: Math.max(12, size * 0.36) }}
    >
      {initials}
    </span>
  );
}

/* ── typing indicator ───────────────────────────────────── */
export function TypingDots() {
  const reduce = useReducedMotion();
  return (
    <span className="inline-flex items-center gap-1" aria-label="Koel is typing">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-white/70"
          animate={reduce ? {} : { opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}

export function Waveform({ light = false }: { light?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <span className="inline-flex items-end gap-[3px] h-4" aria-hidden="true">
      {[5, 10, 14, 8, 12, 6, 10, 4].map((h, i) => (
        <motion.span
          key={i}
          className={`w-[3px] rounded-full ${light ? "bg-[var(--k-leaf)]" : "bg-[var(--k-saffron)]"}`}
          style={{ height: h }}
          animate={reduce ? {} : { scaleY: [1, 1.5, 1] }}
          transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.12 }}
        />
      ))}
    </span>
  );
}

/* ── headings ───────────────────────────────────────────── */
export function SectionHeading({
  title,
  sub,
  dark = false,
  align = "left",
  id,
}: {
  title: string;
  sub?: string;
  dark?: boolean;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <h2
        id={id}
        className={`font-display font-bold text-balance text-3xl md:text-[2.25rem] lg:text-[3.25rem] leading-[1.05] tracking-[-0.02em] ${
          dark ? "text-white" : "text-[var(--k-green)]"
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={`mt-5 text-base md:text-lg leading-[1.55] max-w-[68ch] ${
            align === "center" ? "mx-auto" : ""
          } ${dark ? "text-[var(--k-on-green)]" : "text-[var(--k-muted)]"}`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
