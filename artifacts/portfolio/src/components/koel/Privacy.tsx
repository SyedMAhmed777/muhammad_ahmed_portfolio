import { PRIVACY_ITEMS } from "./content";
import { SectionHeading } from "./shared";

export function Privacy() {
  return (
    <section className="py-24 md:py-32 bg-[var(--k-green)]" aria-labelledby="koel-privacy-title">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <SectionHeading
          dark
          id="koel-privacy-title"
          title="Private by design."
          sub="Patient conversations are sensitive. Koel is designed around the access rules your clinic already has, and it shows its work."
        />

        <dl className="mt-16 grid grid-cols-1 sm:grid-cols-2">
          {PRIVACY_ITEMS.map((item, i) => (
            <div
              key={item.title}
              className={`py-7 border-white/16 ${
                i % 2 === 0 ? "sm:pr-8 sm:border-r" : "sm:pl-8"
              } ${i < 3 ? "border-b" : ""} ${i === 2 ? "sm:border-b-0" : ""}`}
            >
              <dt className="font-display font-bold text-lg tracking-[-0.02em] text-white mb-2">
                {item.title}
              </dt>
              <dd className="text-sm leading-[1.55] text-[var(--k-on-green)]">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
