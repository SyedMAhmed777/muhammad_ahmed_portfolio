import { useEffect } from "react";
import { Play, Check } from "lucide-react";
import { RangshotShell } from "@/components/rangshot/chrome";
import { Eyebrow, SectionTitle, DarkButton } from "@/components/rangshot/shared";
import { avatar, IMG } from "@/components/rangshot/images";
import { useHashLocation } from "@/hooks/use-hash-location";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--b-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--b-paper)]";

const MILESTONES = [
  { year: "2024", text: "Started as a weekend script that resized one template into five ad sizes." },
  { year: "2025", text: "Added render workflows, data sources and the first native connectors." },
  { year: "2026", text: "Opened the agent API so Claude, ChatGPT and Cursor can render for you." },
];

const VALUES = [
  { title: "Templates, not pixels", text: "Design once. Everything after that is data, not design time." },
  { title: "Quiet software", text: "Retries, logs and uptime handled in the background, so teams ship calmly." },
  { title: "Agents are users too", text: "Every action has an API equivalent. If a person can click it, an agent can call it." },
];

const TEAM = [
  { name: "Amara Yusuf", role: "Founder and product", face: 47 },
  { name: "Bilal Chaudhry", role: "Design engineering", face: 12 },
  { name: "Clara Jensen", role: "Render infrastructure", face: 32 },
  { name: "Omar Sadiq", role: "Developer experience", face: 53 },
];

export default function RangshotAbout() {
  const [, navigate] = useHashLocation();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <RangshotShell>
      <section className="pt-14 md:pt-20 pb-24" aria-labelledby="ba-title">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Eyebrow label="ABOUT" />
          <div className="mt-6 max-w-[820px]">
            <SectionTitle
              id="ba-title"
              line1="We think design time"
              line2="is spent better deciding than resizing."
              sub="Rangshot is a concept product for this portfolio. The story below is the one a real version would tell: marketing teams keep producing the same visuals by hand, and the boring parts of that work should run themselves."
            />
          </div>

          {/* video panel */}
          <div className="mt-12 rounded-2xl overflow-hidden border border-[var(--b-line)] relative">
            <img src={IMG.desk} alt="" aria-hidden="true" className="w-full aspect-video max-h-[480px] object-cover" />
            <div className="absolute inset-0 bg-[var(--b-panel)]/55" />
            <div className="absolute inset-0 grid place-items-center">
              <button
                type="button"
                aria-label="Play the Rangshot story"
                className={`w-16 h-16 rounded-full bg-[var(--b-accent)] text-white inline-flex items-center justify-center hover:bg-[var(--b-accent-2)] transition-colors cursor-pointer ${FOCUS}`}
              >
                <Play className="w-6 h-6 ml-0.5" />
              </button>
            </div>
            <div className="absolute bottom-0 inset-x-0 px-6 py-4 text-sm text-white/80">
              The three-minute version of the story above
            </div>
          </div>

          {/* stats */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              ["612K+", "Renders processed"],
              ["120+", "Teams in the story"],
              ["40ms", "API median latency"],
              ["10+", "Native integrations"],
            ].map(([v, l]) => (
              <div key={l}>
                <p className="font-bold text-3xl sm:text-4xl tracking-tight text-[var(--b-ink)]">{v}</p>
                <p className="mt-1.5 text-sm text-[var(--b-muted)]">{l}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-[var(--b-muted)]">Figures are sample data for this concept product.</p>

          {/* milestones + values */}
          <div className="mt-20 grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className="font-bold text-2xl tracking-tight text-[var(--b-ink)]">How it got here</h2>
              <div className="mt-6 space-y-6">
                {MILESTONES.map((m) => (
                  <div key={m.year} className="flex gap-5">
                    <span className="font-bold text-lg text-[var(--b-accent)] w-14 shrink-0">{m.year}</span>
                    <p className="text-[var(--b-text)] leading-[1.6]">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-bold text-2xl tracking-tight text-[var(--b-ink)]">What it believes</h2>
              <div className="mt-6 space-y-5">
                {VALUES.map((v) => (
                  <div key={v.title} className="rounded-xl border border-[var(--b-line)] bg-[var(--b-surface)] p-5">
                    <p className="flex items-center gap-2 font-semibold text-[var(--b-ink)]">
                      <Check className="w-4 h-4 text-[var(--b-accent)]" /> {v.title}
                    </p>
                    <p className="mt-2 text-sm text-[var(--b-muted)] leading-[1.6]">{v.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* fictional team */}
          <div className="mt-20">
            <h2 className="font-bold text-2xl tracking-tight text-[var(--b-ink)]">The team, if it existed</h2>
            <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-5">
              {TEAM.map((t) => (
                <div key={t.name} className="rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] p-5 text-center">
                  <img src={avatar(t.face)} alt="" aria-hidden="true" className="w-16 h-16 rounded-full object-cover mx-auto" />
                  <p className="mt-3 font-semibold text-[var(--b-ink)]">{t.name}</p>
                  <p className="text-xs text-[var(--b-muted)] mt-0.5">{t.role}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-[var(--b-muted)]">Names and faces are fictional placeholders for this concept.</p>
          </div>

          {/* CTA */}
          <div className="mt-20 rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-bold text-2xl tracking-tight text-[var(--b-ink)]">See what it would do</h2>
              <p className="mt-2 text-[var(--b-muted)]">Head back to the landing page and try the product mockups.</p>
            </div>
            <DarkButton onClick={() => navigate("/concept/rangshot")}>Back to the product</DarkButton>
          </div>
        </div>
      </section>
    </RangshotShell>
  );
}
