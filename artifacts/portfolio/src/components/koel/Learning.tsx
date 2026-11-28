import { COMPOSER_NOTE, RULES } from "./content";
import { Avatar } from "./shared";

export function Learning() {
  return (
    <section className="py-24 md:py-32" aria-labelledby="koel-learn-title">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2
            id="koel-learn-title"
            className="font-display font-bold tracking-[-0.02em] text-balance text-3xl md:text-[2.25rem] lg:text-[3.25rem] leading-[1.05] text-[var(--k-green)]"
          >
            Learns how your clinic runs.
          </h2>
          <p className="mt-5 text-base md:text-lg leading-[1.55] text-[var(--k-muted)] max-w-[68ch]">
            Tell Koel once how you like things done and it stays that way. Correct it in a sentence,
            and the correction applies to every conversation after.
          </p>
        </div>

        <div className="max-w-[420px] w-full">
          {/* staff composer bubble */}
          <div className="flex gap-3 mb-6">
            <Avatar name="Hina" index={1} size={32} />
            <div className="flex-1 rounded-2xl rounded-tl-md bg-[var(--k-surface)] border border-[var(--k-line)] px-4 py-3">
              <p className="text-xs font-medium text-[var(--k-muted)] mb-1">Hina, Reception</p>
              <p className="text-sm text-[var(--k-text)]">{COMPOSER_NOTE}</p>
            </div>
          </div>

          <ul className="space-y-2.5" aria-label="Learned rules">
            {RULES.map((r) => (
              <li
                key={r.label}
                className="flex items-center gap-3 rounded-full bg-[var(--k-surface)] border border-[var(--k-line)] pl-2 pr-4 py-2"
              >
                <span className="text-xs font-semibold text-[var(--k-muted)] bg-[var(--k-tint)] rounded-full px-2.5 py-1 shrink-0 w-[86px] text-center">
                  {r.label}
                </span>
                <span className="text-sm text-[var(--k-text)] flex-1">{r.text}</span>
                {r.fresh && (
                  <span className="shrink-0 text-xs font-semibold text-[var(--k-saffron-ink)] bg-[var(--k-saffron-tint)] border border-[var(--k-saffron)]/40 rounded-full px-2.5 py-1">
                    Learned just now
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
