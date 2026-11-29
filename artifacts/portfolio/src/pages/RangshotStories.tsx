import { useEffect, useState } from "react";
import { RangshotShell } from "@/components/rangshot/chrome";
import { Eyebrow, SectionTitle, DarkButton } from "@/components/rangshot/shared";
import { STORIES } from "@/components/rangshot/sections2";
import { avatar } from "@/components/rangshot/images";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--b-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--b-paper)]";

const PILL_STYLES = [
  "bg-[var(--b-accent-tint)] text-[var(--b-accent-ink)]",
  "bg-[var(--b-good-tint)] text-[var(--b-good-ink)]",
  "bg-[#EDE8F7] text-[#5B3FA8]",
  "bg-[#FDE8C8] text-[#8A5200]",
];

const FILTERS = ["All", "Template automation", "AI agents", "Real estate", "Agencies", "eCommerce", "Social publishing"];

export default function RangshotStories() {
  const [filter, setFilter] = useState("All");
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const shown = filter === "All" ? STORIES : STORIES.filter((s) => s.tag === filter);

  return (
    <RangshotShell>
      <section className="pt-14 md:pt-20 pb-24" aria-labelledby="bs-title">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Eyebrow label="CUSTOMER STORIES" />
          <div className="mt-6">
            <SectionTitle
              id="bs-title"
              line1="Teams that stopped"
              line2="designing the same thing twice."
              sub="Founders, agencies and engineers share how they run visual production on Rangshot, from a single template to thousands of renders a day."
            />
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 min-h-11 rounded-full border text-sm font-medium transition-colors cursor-pointer ${FOCUS} ${
                  filter === f
                    ? "bg-[var(--b-ink)] text-white border-[var(--b-ink)]"
                    : "bg-[var(--b-surface)] text-[var(--b-muted)] border-[var(--b-line)] hover:text-[var(--b-ink)]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 gap-5 [&>*]:mb-5 [&>*]:break-inside-avoid">
            {shown.map((s) => (
              <figure key={s.name} className="rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] p-6">
                <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${PILL_STYLES[s.tint]}`}>
                  {s.tag}
                </span>
                <blockquote className="mt-4 text-[15px] leading-[1.65] text-[var(--b-text)]">{s.quote}</blockquote>
                <figcaption className="mt-5 pt-4 border-t border-[var(--b-line)] flex items-center gap-3">
                  <img src={avatar(s.face)} alt="" aria-hidden="true" className="w-9 h-9 rounded-full object-cover" />
                  <span>
                    <span className="block text-sm font-semibold text-[var(--b-ink)]">{s.name}</span>
                    <span className="block text-xs text-[var(--b-muted)]">{s.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-[var(--b-muted)]">
            Names, companies and quotes are written for this concept project.
          </p>

          <div className="mt-16 rounded-2xl border border-[var(--b-line)] bg-[var(--b-ink)] text-white p-8 sm:p-12 text-center">
            <h2 className="font-bold text-2xl sm:text-3xl tracking-tight text-balance">
              Render your first batch <span className="rangshot-serif">in five minutes.</span>
            </h2>
            <p className="mt-3 text-white/70 max-w-[48ch] mx-auto">25 free credits, every feature unlocked. Templates, workflows and publishing in one place.</p>
            <div className="mt-7 flex justify-center">
              <DarkButton className="!bg-white !text-[var(--b-ink)] hover:!bg-white/90">Start free</DarkButton>
            </div>
          </div>
        </div>
      </section>
    </RangshotShell>
  );
}
