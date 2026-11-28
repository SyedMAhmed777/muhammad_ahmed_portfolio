const COLUMNS = [
  {
    title: "Every plan",
    items: ["Email support", "In-app help", "Setup checklist", "Status page"],
  },
  {
    title: "Clinic",
    items: ["Live chat on weekdays", "Onboarding call", "Reply within one working day"],
  },
  {
    title: "Group",
    items: ["Named contact", "Staff training sessions", "Priority phone line", "Quarterly review"],
  },
];

export function Support() {
  return (
    <section className="mt-24 md:mt-32 pt-16 border-t border-[var(--k-line)]" aria-labelledby="koel-support-title">
      <h2
        id="koel-support-title"
        className="font-display font-bold text-4xl leading-[1.05] tracking-[-0.02em] text-balance text-[var(--k-green)]"
      >
        What support looks like
      </h2>
      <div className="mt-16 grid md:grid-cols-3 gap-10 md:gap-0">
        {COLUMNS.map((col, i) => (
          <div
            key={col.title}
            className={`md:px-8 ${i === 0 ? "md:pl-0" : ""} ${
              i > 0 ? "border-t md:border-t-0 md:border-l border-[var(--k-line)] pt-10 md:pt-0" : ""
            }`}
          >
            <h3 className="text-lg font-semibold tracking-[-0.01em] text-[var(--k-green)] mb-4">{col.title}</h3>
            <ul className="space-y-2.5">
              {col.items.map((it) => (
                <li key={it} className="text-[15px] leading-[1.55] text-[var(--k-text)]">
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
