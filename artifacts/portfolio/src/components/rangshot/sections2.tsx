import { useMemo, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Eyebrow, SectionTitle, ArrowRight, DarkButton } from "./shared";
import { avatar } from "./images";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--b-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--b-paper)]";

const wrap = "max-w-[1200px] mx-auto px-5 sm:px-8";

/* ── CUSTOMER STORIES (fictional, labelled) ──────────────── */
const PILL_STYLES = [
  "bg-[var(--b-accent-tint)] text-[var(--b-accent-ink)]",
  "bg-[var(--b-good-tint)] text-[var(--b-good-ink)]",
  "bg-[#EDE8F7] text-[#5B3FA8]",
  "bg-[#FDE8C8] text-[#8A5200]",
];

export const STORIES = [
  {
    tag: "Template automation", tint: 0,
    quote: "We moved our banner pipeline over in a week. The editor feels like the tools our designers already know, and the API just does what the docs say.",
    name: "Rana Iqbal", face: 12, role: "Founder, Meridian Studio",
  },
  {
    tag: "AI agents", tint: 1,
    quote: "Our support agent now drafts reply graphics on its own. We describe the post in chat and Rangshot returns finished, on-brand cards.",
    name: "Ayesha Karim", face: 47, role: "Ops lead, Brightloop",
  },
  {
    tag: "Real estate", tint: 2,
    quote: "Every listing gets a flyer, a reel and a price sheet the moment it goes live. What took a designer a day now takes about a minute.",
    name: "Danish Qureshi", face: 59, role: "Broker, Ostrand Homes",
  },
  {
    tag: "Agencies", tint: 0,
    quote: "We run four client brands from one workspace. Handoffs got quieter. Nobody is resizing the same post in five tabs anymore.",
    name: "Mira Chen", face: 25, role: "Creative director, Kraftwrk",
  },
  {
    tag: "Content teams", tint: 1,
    quote: "The catalog team writes a row in Sheets and the carousel appears in the channel draft. We review and press post.",
    name: "Tariq Mahmood", face: 7, role: "Content lead, Fernway",
  },
  {
    tag: "eCommerce", tint: 3,
    quote: "Product images for a 400-item drop used to be a sprint of its own. Now it is a workflow step we barely think about.",
    name: "Sofia Reyes", face: 45, role: "Founder, Looma Goods",
  },
  {
    tag: "PDF reports", tint: 1,
    quote: "Monthly client reports generate themselves, tables, charts and all. Our account managers just attach them.",
    name: "Hamza Sheikh", face: 11, role: "CEO, Quarry Digital",
  },
  {
    tag: "Social publishing", tint: 0,
    quote: "Drafts land in our scheduler already sized for each platform. Scheduling a week of content is a ten-minute job.",
    name: "Noor Fatima", face: 44, role: "Marketer, Novacore",
  },
  {
    tag: "Product review", tint: 2,
    quote: "Of the render APIs we tried, this one needed the least babysitting. Failed renders retry on their own and the logs actually explain things.",
    name: "Emma Walsh", face: 30, role: "CTO, Tilde and Co",
  },
];

export function Stories() {
  return (
    <section id="b-stories" className="pt-24 md:pt-32 scroll-mt-20" aria-labelledby="b-stories-title">
      <div className={wrap}>
        <Eyebrow label="CUSTOMER STORIES" />
        <div className="mt-6">
          <SectionTitle
            id="b-stories-title"
            line1="How teams put visual production"
            line2="on autopilot with Rangshot."
            sub="Workflows from founders, agencies and engineering teams shipping images, PDFs and videos through agents, no-code pipelines and plain REST calls."
          />
        </div>
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-5 [&>*]:mb-5 [&>*]:break-inside-avoid">
          {STORIES.map((s) => (
            <figure key={s.name} className="rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] p-6">
              <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${PILL_STYLES[s.tint]}`}>
                {s.tag}
              </span>
              <blockquote className="mt-4 text-[15px] leading-[1.65] text-[var(--b-text)]">
                {s.quote}
              </blockquote>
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
      </div>
    </section>
  );
}

/* ── THE NUMBERS (sample, labelled) ──────────────────────── */
export function Numbers() {
  const stats = [
    ["612K+", "Renders processed"],
    ["9,800+", "Templates serving"],
    ["99.98%", "Uptime"],
    ["842ms", "Avg render time"],
  ];
  const points = "0,58 30,55 60,57 90,50 120,52 150,46 180,44 210,40 240,38 270,33 300,30 330,26 360,22 400,18";
  return (
    <section className="pt-24 md:pt-32" aria-labelledby="b-numbers-title">
      <div className={wrap}>
        <Eyebrow label="THE NUMBERS" />
        <div className="mt-6">
          <SectionTitle
            id="b-numbers-title"
            line1="Rendered in production."
            line2="Every single day."
            sub="Live render counts from teams shipping through the Rangshot API, refreshed straight from the public stats feed."
          />
        </div>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(([v, l]) => (
            <div key={l}>
              <p className="font-bold text-3xl sm:text-4xl tracking-tight text-[var(--b-ink)]">{v}</p>
              <p className="mt-1.5 text-sm text-[var(--b-muted)]">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <svg viewBox="0 0 400 80" preserveAspectRatio="none" className="w-full h-40" role="img" aria-label="Area chart of cumulative renders rising over three months">
            <defs>
              <linearGradient id="bchart" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--b-accent)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="var(--b-accent)" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <polygon points={`${points} 400,80 0,80`} fill="url(#bchart)" />
            <polyline points={points} fill="none" stroke="var(--b-accent)" strokeWidth="2" />
            {points.split(" ").map((p) => {
              const [x, y] = p.split(",").map(Number);
              return <circle key={p} cx={x} cy={y} r="2.2" fill="var(--b-accent)" />;
            })}
          </svg>
          <div className="flex justify-between text-xs text-[var(--b-muted)]">
            <span>Aug 1</span><span>Sep 1</span><span>Oct 1</span><span>Nov 1</span>
          </div>
        </div>
        <p className="mt-4 text-xs text-[var(--b-muted)]">Figures are sample data for this concept product.</p>
      </div>
    </section>
  );
}

/* ── PRICING ─────────────────────────────────────────────── */
type Plan = {
  name: string; tag: string; price: number; credits: string; popular?: boolean;
  features: string[];
};

const PLANS: Plan[] = [
  {
    name: "Hatch", tag: "#hatch35", price: 35, credits: "1,500",
    features: [
      "1,500 credits a month", "About 1.5k images or 25 video minutes",
      "200 automation runs a month", "3 active workflows, 5 steps each",
      "Multi-page templates", "1 workspace", "2 team members",
      "Basic embed", "Pay-as-you-go overages", "50 AI credits a month",
    ],
  },
  {
    name: "Flock", tag: "#flock149", price: 149, credits: "20,000", popular: true,
    features: [
      "20,000 credits a month", "About 20k images or 330 video minutes",
      "800 automation runs a month", "10 active workflows, 6 steps each",
      "Multi-page templates", "4 workspaces", "6 team members",
      "Advanced embed with webhooks", "Pay-as-you-go overages", "400 AI credits a month",
    ],
  },
  {
    name: "Flight", tag: "#flight329", price: 329, credits: "75,000",
    features: [
      "75,000 credits a month", "About 75k images or 1.2k video minutes",
      "2,500 automation runs a month", "30 active workflows, 10 steps each",
      "Multi-page templates", "10 workspaces", "14 team members",
      "Advanced embed, events and custom picker", "Pay-as-you-go overages", "1,200 AI credits a month",
    ],
  },
];

export function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [credits, setCredits] = useState(20000);
  const recommended = useMemo(
    () => (credits <= 5000 ? PLANS[0] : credits <= 40000 ? PLANS[1] : PLANS[2]),
    [credits]
  );
  const price = (p: Plan) => (annual ? Math.round(p.price * 0.83) : p.price);

  return (
    <section id="b-pricing" className="pt-24 md:pt-32 scroll-mt-20" aria-labelledby="b-pricing-title">
      <div className={wrap}>
        <Eyebrow label="PRICING" />
        <div className="mt-6">
          <SectionTitle
            id="b-pricing-title"
            line1="Start free."
            line2="Scale when you're ready."
            sub="Try every feature with 25 free credits. No card required. Upgrade only when it earns its keep."
          />
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12">
          <div role="group" aria-label="Billing period" className="inline-flex rounded-full border border-[var(--b-line)] bg-[var(--b-surface)] p-1">
            {(["Monthly", "Annual"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={(m === "Annual") === annual}
                onClick={() => setAnnual(m === "Annual")}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium cursor-pointer transition-colors ${FOCUS} ${
                  (m === "Annual") === annual ? "bg-[var(--b-ink)] text-white" : "text-[var(--b-muted)] hover:text-[var(--b-ink)]"
                }`}
              >
                {m}
                {m === "Annual" && (
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${annual ? "bg-[var(--b-good-tint)] text-[var(--b-good-ink)]" : "bg-[var(--b-good-tint)] text-[var(--b-good-ink)]"}`}>
                    2 months free
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="w-full sm:w-auto sm:flex-1 max-w-[420px]">
            <div className="flex items-center justify-between text-sm text-[var(--b-muted)] mb-2">
              <span>Credits per month <strong className="text-[var(--b-ink)]">{credits.toLocaleString()}</strong></span>
              <span aria-hidden="true">Suggesting: {recommended.name}</span>
            </div>
            <input
              type="range"
              min={1000}
              max={150000}
              step={1000}
              value={credits}
              onChange={(e) => setCredits(Number(e.target.value))}
              aria-label="Credits needed per month"
              className="w-full"
            />
            <p className="text-xs text-[var(--b-muted)]">1 image, PDF page or video second = 1 credit</p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl border bg-[var(--b-surface)] p-7 relative ${
                p.popular ? "border-[var(--b-accent)] shadow-[0_24px_60px_-30px_rgba(228,65,31,0.4)]" : "border-[var(--b-line)]"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-7 text-xs font-bold px-3 py-1 rounded-full bg-[var(--b-accent)] text-white">
                  POPULAR
                </span>
              )}
              <div className="flex items-baseline justify-between">
                <h3 className="font-bold text-xl text-[var(--b-ink)]">{p.name}</h3>
                <span className="text-xs text-[var(--b-muted)]">{p.tag}</span>
              </div>
              <p className="mt-4 text-xs font-medium tracking-[0.12em] text-[var(--b-muted)]">CREDITS / MONTH</p>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="text-sm font-bold px-2.5 py-1 rounded-md bg-[var(--b-ink)] text-white">{p.credits}</span>
              </div>
              <p className="mt-5">
                <span className="font-bold text-4xl tracking-tight text-[var(--b-ink)]">${price(p)}</span>
                <span className="text-sm text-[var(--b-muted)]"> /month</span>
              </p>
              {annual && <p className="mt-1 text-xs text-[var(--b-muted)]">Billed yearly</p>}
              <DarkButton className="w-full mt-5 !rounded-lg">Start free</DarkButton>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--b-text)]">
                    <Check className="w-4 h-4 mt-0.5 text-[var(--b-good)] shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] p-7">
            <h3 className="font-bold text-xl text-[var(--b-ink)]">Social publishing</h3>
            <p className="mt-3"><span className="font-bold text-3xl text-[var(--b-ink)]">$12</span><span className="text-sm text-[var(--b-muted)]"> /month per account</span></p>
            <ul className="mt-5 space-y-2.5">
              {["Render and publish to 10+ channels via API", "Publish now, schedule, or save drafts"].map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--b-text)]">
                  <Check className="w-4 h-4 mt-0.5 text-[var(--b-good)] shrink-0" /> {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] p-7">
            <h3 className="font-bold text-xl text-[var(--b-ink)]">Enterprise</h3>
            <p className="mt-3 font-bold text-3xl text-[var(--b-ink)]">Talk to us</p>
            <ul className="mt-5 space-y-2.5">
              {["Custom limits, SLAs and support", "Dedicated embed instances", "Custom APIs and integrations"].map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--b-text)]">
                  <Check className="w-4 h-4 mt-0.5 text-[var(--b-good)] shrink-0" /> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 text-sm text-[var(--b-muted)]">
          Need more credits or a custom plan? <span className="text-[var(--b-accent)] font-medium inline-flex items-center gap-1 cursor-pointer">Talk to us about enterprise <ArrowRight className="w-3.5 h-3.5" /></span>
        </p>
        <p className="mt-1.5 text-xs text-[var(--b-muted)]">Prices shown are sample figures for a concept product.</p>
      </div>
    </section>
  );
}

/* ── FAQ ─────────────────────────────────────────────────── */
const FAQS = [
  { q: "What is Rangshot?", a: "An automation platform that renders on-brand images, videos and PDFs from your templates, on demand or on a schedule, via a UI, an API, or your AI agent." },
  { q: "Is Rangshot free to try?", a: "Yes. You get 25 free credits to try every feature. No card required." },
  { q: "What is creative automation?", a: "Instead of editing one design at a time, you build a template once and let workflows fill it with live data, render it, and publish the result." },
  { q: "How do I create a template?", a: "Design it in Rangshot Studio, import a layout from your editor, or ask the AI agent to draft one from a prompt." },
  { q: "Which integrations does it support?", a: "Sheets, Airtable, Notion, Shopify, Slack and Drive natively, plus Zapier, Make, n8n, plain webhooks and dynamic URLs." },
  { q: "Can my AI agent use Rangshot?", a: "Yes. There is a public MCP server URL, a CLI and agent skills, so Claude, ChatGPT or Cursor can render on your behalf." },
  { q: "What is a workspace?", a: "A separate space per client or campaign with its own templates, data, members and logs, so renders never mix." },
  { q: "What counts as a credit?", a: "One rendered image, one PDF page, or one video second each costs one credit." },
  { q: "Do failed renders charge me?", a: "No. Renders that fail do not use credits, and the logs tell you why they failed." },
  { q: "Is Rangshot a real product?", a: "No. It is a concept project designed and built by Muhammad Ahmed to show product design and front-end skills." },
];

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="pt-24 md:pt-32 pb-24 md:pb-32" aria-labelledby="b-faq-title">
      <div className={wrap}>
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10">
          <div>
            <Eyebrow label="QUESTIONS" />
            <div className="mt-6">
              <SectionTitle id="b-faq-title" line1="The" line2="usual stuff." />
            </div>
            <p className="mt-5 text-base text-[var(--b-muted)] leading-[1.6] max-w-[36ch]">
              Can't find what you're after? Email us, and we usually reply the same day.
            </p>
          </div>
          <div className="space-y-3">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className={`rounded-xl border ${isOpen ? "border-[var(--b-accent)]/50" : "border-dashed border-[var(--b-line)]"} bg-[var(--b-surface)] overflow-hidden`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`bfaq-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className={`w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer ${FOCUS}`}
                  >
                    <span className="text-sm font-medium text-[var(--b-ink)]">{f.q}</span>
                    <ChevronDown className={`w-4 h-4 text-[var(--b-muted)] shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <div id={`bfaq-${i}`} hidden={!isOpen} className="px-5 pb-5 -mt-1">
                    <p className="text-sm text-[var(--b-muted)] leading-[1.65]">{f.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
