import { BENEFITS } from "./content";

export function Benefits() {
  return (
    <section className="pt-24 md:pt-32" aria-label="Key benefits">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-3 md:divide-x md:divide-[var(--k-line)]">
          {BENEFITS.map((b, i) => (
            <div
              key={b.title}
              className={`py-2 md:py-0 ${i === 0 ? "md:pr-10" : i === 2 ? "md:pl-10" : "md:px-10"} ${
                i > 0 ? "border-t border-[var(--k-line)] md:border-t-0 pt-8 md:pt-0" : ""
              }`}
            >
              <h3 className="font-display font-semibold text-lg tracking-[-0.02em] text-[var(--k-green)] mb-2">
                {b.title}
              </h3>
              <p className="text-base leading-[1.55] text-[var(--k-muted)]">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
