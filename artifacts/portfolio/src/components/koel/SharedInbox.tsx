import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { INBOX_CARDS } from "./content";
import { Avatar, Chip } from "./shared";

function InboxCardView({ index }: { index: number }) {
  const card = INBOX_CARDS[index];
  return (
    <div className="rounded-xl bg-[var(--k-surface)] border border-[var(--k-line)] overflow-hidden">
      <div className="flex items-center justify-between px-5 h-12 border-b border-[var(--k-line)]">
        <p className="text-sm font-semibold text-[var(--k-green)]">{card.title}</p>
        <Chip tone="neutral">Shared inbox</Chip>
      </div>
      <div className="p-5 space-y-4">
        {card.messages.map((m, i) => (
          <div key={i} className="flex gap-3">
            {m.ai ? (
              <span className="w-7 h-7 rounded-full bg-[var(--k-green)] grid place-items-center shrink-0 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-[var(--k-saffron)]" aria-hidden="true" />
              </span>
            ) : (
              <Avatar name={m.who} index={i} size={28} />
            )}
            <div className="min-w-0">
              <p className="text-xs mb-0.5">
                <span className="font-semibold text-[var(--k-green)]">{m.who}</span>
                {m.ai && <span className="text-[var(--k-leaf-ink)] font-medium">, AI assistant</span>}
                {m.role && <span className="text-[var(--k-muted)]">, {m.role}</span>}
                <span className="text-[var(--k-muted)]">, {m.time}</span>
              </p>
              <p className="text-sm leading-[1.55] text-[var(--k-text)]">{m.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CardStack() {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const n = INBOX_CARDS.length;
  const prev = () => setIdx((v) => (v - 1 + n) % n);
  const next = () => setIdx((v) => (v + 1) % n);

  return (
    <div className="mt-[124px] lg:mt-0">
      <div className="relative">
        {INBOX_CARDS.map((card, i) => {
          const pos = (i - idx + n) % n;
          return (
            <motion.div
              key={card.title}
              className={pos === 0 ? "relative" : "absolute inset-x-0 top-0"}
              style={{ zIndex: n - pos, pointerEvents: pos === 0 ? "auto" : "none" }}
              animate={{
                y: -40 * pos,
                scale: 1 - 0.05 * pos,
                opacity: pos === 0 ? 1 : pos === 1 ? 0.95 : pos === 2 ? 0.8 : 0.6,
              }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }}
              aria-hidden={pos !== 0}
            >
              <InboxCardView index={i} />
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous inbox thread"
          className="w-11 h-11 rounded-full bg-[var(--k-surface)] border border-[var(--k-line)] grid place-items-center text-[var(--k-green)] cursor-pointer hover:border-[var(--k-green)] active:bg-[var(--k-tint)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>
        <p className="text-sm text-[var(--k-muted)] tabular-nums" aria-live="polite">
          {idx + 1} of {n}
        </p>
        <button
          type="button"
          onClick={next}
          aria-label="Next inbox thread"
          className="w-11 h-11 rounded-full bg-[var(--k-surface)] border border-[var(--k-line)] grid place-items-center text-[var(--k-green)] cursor-pointer hover:border-[var(--k-green)] active:bg-[var(--k-tint)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]"
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function SharedInbox() {
  return (
    <section className="pt-24 md:pt-32" aria-labelledby="koel-inbox-title">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <CardStack />
        </div>
        <div className="order-1 lg:order-2">
          <h2
            id="koel-inbox-title"
            className="font-display font-bold tracking-[-0.02em] text-balance text-3xl md:text-[2.25rem] lg:text-[3.25rem] leading-[1.05] text-[var(--k-green)]"
          >
            One thread for the whole team.
          </h2>
          <p className="mt-5 text-base md:text-lg leading-[1.55] text-[var(--k-muted)] max-w-[68ch]">
            Most assistants answer in a private window nobody else can see. Koel works in a shared
            inbox, so reception, nurses and managers can step into any conversation and pick up where
            it left off.
          </p>
        </div>
      </div>
    </section>
  );
}
