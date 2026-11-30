import { useState } from "react";
import {
  Check, Copy, Link2, Braces, ArrowUpRight, Play, Users, FolderTree,
  KeyRound, Gauge, LineChart, Globe,
} from "lucide-react";
import { Eyebrow, SectionTitle, CheckPill, ArrowRight } from "./shared";
import { IMG, ToolIcon } from "./images";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--b-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--b-paper)]";

const wrap = "max-w-[1200px] mx-auto px-5 sm:px-8";

/* ── logo wall (fictional, labelled) ────────────────────── */
const LOGOS: { name: string; style: string }[] = [
  { name: "MERIDIAN", style: "font-semibold tracking-[0.18em]" },
  { name: "craftline", style: "font-bold italic" },
  { name: "NOVACORE", style: "font-extrabold tracking-tight" },
  { name: "Tilde & Co", style: "rangshot-serif text-xl" },
  { name: "FERNWAY", style: "font-medium tracking-[0.3em]" },
  { name: "brightloop", style: "font-bold lowercase tracking-tight" },
  { name: "Ostrand", style: "font-semibold" },
  { name: "PIXELMOUTH", style: "font-extrabold tracking-[0.1em]" },
  { name: "quarry.io", style: "font-medium lowercase" },
  { name: "MADRIGAL", style: "font-bold tracking-[0.22em]" },
  { name: "Kraftwrk", style: "font-semibold italic" },
  { name: "looma", style: "rangshot-serif text-xl" },
];

export function LogoWall() {
  return (
    <section className="pt-20 md:pt-28" aria-label="Trusted by">
      <div className={wrap}>
        <p className="text-center text-sm font-medium tracking-[0.22em] text-[var(--b-muted)]">
          TRUSTED BY TEAMS THAT SHIP AT VOLUME
        </p>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] overflow-hidden">
          {LOGOS.map((l, i) => (
            <div key={l.name} className="flex items-center justify-center gap-2 h-20 border-[var(--b-line)] border-b border-r [&:nth-child(6n)]:border-r-0 px-4">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="text-[var(--b-ink)]/60 shrink-0">
                {i % 4 === 0 && <rect x="2" y="2" width="12" height="12" rx="3" fill="currentColor" />}
                {i % 4 === 1 && <circle cx="8" cy="8" r="6.5" fill="currentColor" />}
                {i % 4 === 2 && <path d="M8 1.5 L14.5 13.5 L1.5 13.5 Z" fill="currentColor" />}
                {i % 4 === 3 && <path d="M2 2 h12 v12 h-12 z M2 8 h12 M8 2 v12" stroke="currentColor" strokeWidth="2" fill="none" />}
              </svg>
              <span className={`text-[var(--b-ink)]/75 text-base ${l.style}`}>{l.name}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-[var(--b-muted)]">
          Brand names shown are fictional, written for this concept project.
        </p>
      </div>
    </section>
  );
}

/* ── 01 DESIGN ───────────────────────────────────────────── */
export function Design() {
  return (
    <section id="b-design" className="pt-24 md:pt-32 scroll-mt-20" aria-labelledby="b-design-title">
      <div className={wrap}>
        <Eyebrow num="01" label="DESIGN" />
        <div className="mt-6">
          <SectionTitle
            id="b-design-title"
            line1="Design it once in your brand kit."
            line2="Templates render it everywhere."
            sub="One layout, every size for every platform. Design inside Rangshot, or pull layouts in from the tools your team already uses. Templates are never the bottleneck again."
          />
        </div>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <CheckPill>Prompt to branded templates</CheckPill>
          <CheckPill>Control every layer via API</CheckPill>
          <CheckPill>One design, every size</CheckPill>
          <CheckPill>Video with captions</CheckPill>
          <CheckPill>Import from your editor</CheckPill>
          <CheckPill>More features</CheckPill>
        </div>

        {/* demo panel */}
        <div className="mt-10 rounded-2xl overflow-hidden border border-[var(--b-line)] bg-[var(--b-panel)] text-[#EDE8DD]">
          <div className="aspect-video max-h-[520px] relative overflow-hidden">
            <img src={IMG.deskWide} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[var(--b-panel)]/45" />
            <div className="absolute inset-0"
              style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(24,21,17,0.55), transparent 42%), radial-gradient(circle at 30% 40%, rgba(228,65,31,0.28), transparent 45%), radial-gradient(circle at 75% 70%, rgba(30,138,90,0.2), transparent 40%)" }} />
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-5">
              <button
                type="button"
                aria-label="Play prompt to template demo"
                className={`w-16 h-16 rounded-full bg-[var(--b-accent)] text-white inline-flex items-center justify-center hover:bg-[var(--b-accent-2)] transition-colors cursor-pointer ${FOCUS}`}
              >
                <Play className="w-6 h-6 ml-0.5" />
              </button>
              <p className="text-sm text-[#EDE8DD]">Watch a prompt become six on-brand slides</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-t border-white/10 text-sm">
            <span className="inline-flex items-center gap-2 text-[#EDE8DD]">
              <span className="w-2 h-2 rounded-full bg-[var(--b-accent)]" /> Prompt to branded templates
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#A9A294]">
              Watch full tutorial <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm font-medium">
          <span className="text-[var(--b-accent)] inline-flex items-center gap-1.5 cursor-pointer hover:text-[var(--b-accent-2)]">
            Learn more about prompt to template <ArrowRight className="w-3.5 h-3.5" />
          </span>
          <span className="text-[var(--b-ink)] inline-flex items-center gap-1.5 cursor-pointer hover:text-[var(--b-accent)]">
            Start from 2,000+ templates <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </section>
  );
}

/* ── 02 AUTOMATE & PUBLISH ───────────────────────────────── */
const WORKFLOW_STEPS = [
  { n: "1", t: "On a schedule", d: "Every weekday at 9am, via API or webhook.", tag: "Trigger" },
  { n: "2", t: "Google Sheets", d: "Read this week's product rows.", tag: "Source" },
  { n: "3", t: "Render using Rangshot", d: "Fill the template and render each row.", tag: "Render" },
  { n: "4", t: "Post to LinkedIn", d: "Publish the finished carousel.", tag: "Destination" },
];

const CONNECTORS = ["Schedule", "Webhooks", "Google Sheets", "Airtable", "Notion", "Shopify", "Slack", "Drive", "+8 more"];
const AGENTS = ["Claude", "ChatGPT", "Cursor", "Copilot", "Codex", "VS Code", "Agent skill", "Explore agents"];

const CODE_SNIPPETS: Record<string, string[]> = {
  REST: [
    "curl -X POST https://api.rangshot.studio/v1/render \\",
    '  -H "Authorization: Bearer $RANGSHOT_KEY" \\',
    '  -H "Content-Type: application/json" \\',
    "  -d '{",
    '    "template": "weekly-product-reel",',
    '    "data": {',
    '      "title": "Autumn drop, 50% off",',
    '      "cover_image": "hoodie-rust.png"',
    "    },",
    '    "output": { "format": "mp4", "seconds": 20 },',
    '    "publish": { "channel": "linkedin" }',
    "  }'",
  ],
  "Node.js": [
    'import { Rangshot } from "@rangshot/sdk";',
    "",
    "const rangshot = new Rangshot(process.env.RANGSHOT_KEY);",
    "",
    "const render = await rangshot.render({",
    '  template: "weekly-product-reel",',
    "  data: {",
    '    title: "Autumn drop, 50% off",',
    '    cover_image: "hoodie-rust.png",',
    "  },",
    '  output: { format: "mp4", seconds: 20 },',
    "});",
  ],
  Python: [
    "from rangshot import Rangshot",
    "",
    "client = Rangshot(api_key=os.environ[\"RANGSHOT_KEY\"])",
    "",
    "render = client.render(",
    '    template="weekly-product-reel",',
    "    data={",
    '        "title": "Autumn drop, 50% off",',
    '        "cover_image": "hoodie-rust.png",',
    "    },",
    '    output={"format": "mp4", "seconds": 20},',
    ")",
  ],
  Ruby: [
    'require "rangshot"',
    "",
    "client = Rangshot::Client.new(",
    '  api_key: ENV["RANGSHOT_KEY"]',
    ")",
    "",
    "render = client.render(",
    '  template: "weekly-product-reel",',
    '  data: { title: "Autumn drop, 50% off" },',
    '  output: { format: "mp4", seconds: 20 }',
    ")",
  ],
  PHP: [
    "$client = new \\Rangshot\\Client(",
    '    getenv("RANGSHOT_KEY")',
    ");",
    "",
    "$render = $client->render([",
    '    "template" => "weekly-product-reel",',
    '    "data" => [',
    '        "title" => "Autumn drop, 50% off",',
    "    ],",
    '    "output" => ["format" => "mp4"],',
    "]);",
  ],
};

function ConnectorCards() {
  const cards = [
    {
      icon: Link2, title: "No-code connectors",
      d: "Keep the automation tools already in your stack and point them at Rangshot renders.",
      chips: ["Zapier", "Make", "n8n", "Pipedream", "Webhooks", "Dynamic URLs", "+4 more"],
    },
    {
      icon: Braces, title: "Code and API",
      d: "REST endpoints, SDKs, dynamic URLs, webhooks, signed URLs and a CLI.",
      chips: ["REST API", "Webhooks", "Dynamic URLs", "Signed URLs", "SDKs", "Rangshot CLI"],
    },
    {
      icon: Globe, title: "Publish to channels",
      d: "Publish now, save drafts, or schedule posts across social platforms.",
      chips: ["Instagram", "LinkedIn", "X", "TikTok", "YouTube", "Pinterest", "+10 more"],
    },
  ];
  return (
    <div className="mt-6 grid gap-5 md:grid-cols-3">
      {cards.map((c) => (
        <div key={c.title} className="rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] p-6 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="w-10 h-10 rounded-lg bg-[var(--b-good-tint)] text-[var(--b-good-ink)] inline-flex items-center justify-center">
              <c.icon className="w-5 h-5" />
            </span>
            <ArrowUpRight className="w-4 h-4 text-[var(--b-muted)]" />
          </div>
          <h3 className="mt-5 font-bold text-lg text-[var(--b-ink)]">{c.title}</h3>
          <p className="mt-2 text-sm text-[var(--b-muted)] leading-[1.6]">{c.d}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {c.chips.map((chip) => (
              <span key={chip} className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-md border border-[var(--b-line)] bg-[var(--b-paper)] text-[var(--b-text)]">
                <ToolIcon name={chip} /> {chip}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Automate() {
  const [lang, setLang] = useState<keyof typeof CODE_SNIPPETS>("REST");
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(CODE_SNIPPETS[lang].join("\n"));
    } catch {
      /* clipboard unavailable */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="b-automate" className="pt-24 md:pt-32 scroll-mt-20" aria-labelledby="b-automate-title">
      <div className={wrap}>
        <Eyebrow num="02" label="AUTOMATE AND PUBLISH" />
        <div className="mt-6">
          <SectionTitle
            id="b-automate-title"
            line1="Push reels from templates"
            line2="to every channel, on schedule."
            sub="Native workflows, API calls, webhooks and connectors keep assets flowing from your templates. Even when you are offline."
          />
        </div>
        <div className="mt-8 flex flex-wrap gap-2.5">
          {["99.98% uptime · 612,000+ renders", "Logs, retries and failure alerts", "Agents build the workflows"].map((s) => (
            <span key={s} className="inline-flex items-center gap-2 text-sm font-medium px-3.5 py-2 rounded-full bg-[var(--b-good-tint)] text-[var(--b-good-ink)]">
              <Check className="w-4 h-4" /> {s}
            </span>
          ))}
        </div>

        {/* end-to-end card */}
        <div className="mt-10 rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-6 sm:p-9 border-b lg:border-b-0 lg:border-r border-[var(--b-line)]">
              <p className="text-sm font-medium tracking-[0.14em] text-[var(--b-muted)]">NATIVE WORKFLOWS</p>
              <h3 className="mt-4 font-bold text-2xl sm:text-3xl text-[var(--b-ink)] leading-tight">
                Automate visuals,<br />end to end.
              </h3>
              <ul className="mt-6 space-y-3.5">
                {[
                  "Start on a schedule, or when a new row appears",
                  "Pull live data from Sheets, Airtable or webhooks",
                  "Render, publish and retry, all in one place",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-[var(--b-text)]">
                    <Check className="w-4 h-4 mt-0.5 text-[var(--b-good)] shrink-0" /> {b}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm font-medium tracking-[0.14em] text-[var(--b-muted)]">TRIGGERS, DATA AND DESTINATIONS</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CONNECTORS.map((c) => (
                  <span key={c} className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-[var(--b-line)] bg-[var(--b-paper)] text-[var(--b-text)]">
                    <ToolIcon name={c} /> {c}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-6 sm:p-9 bg-[var(--b-paper)]">
              <p className="text-sm font-semibold text-[var(--b-ink)] mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--b-accent)]" /> Product reels from a catalogue
              </p>
              <div className="space-y-3">
                {WORKFLOW_STEPS.map((s) => (
                  <div key={s.n}>
                    <p className="text-xs text-[var(--b-muted)] mb-1.5 pl-1">{s.tag}</p>
                    <div className="flex items-start gap-3 rounded-xl border border-[var(--b-line)] bg-[var(--b-surface)] px-4 py-3">
                      <span className="w-6 h-6 rounded-full border-2 border-[var(--b-accent)] text-[var(--b-accent-ink)] text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                        {s.n}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[var(--b-ink)]">{s.t}</p>
                        <p className="text-xs text-[var(--b-muted)] mt-0.5">{s.d}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className={`h-1.5 rounded-full ${i === 0 ? "w-8 bg-[var(--b-good)]" : "w-3 bg-[var(--b-line)]"}`} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* agents panel */}
        <div id="b-agents" className="mt-6 rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] overflow-hidden scroll-mt-24">
          <div className="grid lg:grid-cols-[1fr_1.1fr]">
            <div className="p-6 sm:p-9 border-b lg:border-b-0 lg:border-r border-[var(--b-line)]">
              <p className="text-sm font-medium tracking-[0.14em] text-[var(--b-muted)]">DO IT WITH AGENTS</p>
              <h3 className="mt-4 font-bold text-2xl sm:text-3xl text-[var(--b-ink)] leading-tight">
                Ship visuals from <span className="rangshot-serif">any agent.</span>
              </h3>
              <p className="mt-4 text-sm text-[var(--b-muted)] leading-[1.65] max-w-[42ch]">
                Ask your agent to draft on-brand templates, render a batch, or post to your channels. One MCP URL, no image infrastructure to build.
              </p>
              <p className="mt-7 text-xs font-medium tracking-[0.14em] text-[var(--b-muted)]">MCP SERVER URL</p>
              <div className="mt-2 flex items-center gap-2 rounded-lg border border-[var(--b-line)] bg-[var(--b-paper)] px-3 py-2.5">
                <code className="flex-1 text-xs sm:text-sm text-[var(--b-text)] truncate">https://mcp.rangshot.studio/mcp</code>
                <Copy className="w-4 h-4 text-[var(--b-muted)]" />
              </div>
              <p className="mt-4 text-xs font-medium tracking-[0.14em] text-[var(--b-muted)]">CLAUDE CODE</p>
              <div className="mt-2 rounded-lg border border-[var(--b-line)] bg-[var(--b-paper)] px-3 py-2.5">
                <code className="text-xs sm:text-sm text-[var(--b-text)] break-all">claude mcp add rangshot --transport http https://mcp.rangshot.studio/mcp</code>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 bg-[var(--b-paper)]">
              {AGENTS.map((a) => (
                <div key={a} className="border-b border-r border-[var(--b-line)] p-5 flex flex-col items-start gap-3">
                  <span className="w-8 h-8 rounded-md bg-[var(--b-surface)] border border-[var(--b-line)] inline-flex items-center justify-center text-[var(--b-muted)]">
                    <ToolIcon name={a} className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-medium text-[var(--b-text)] flex items-center gap-2">
                    {a} <ArrowUpRight className="w-3.5 h-3.5 text-[var(--b-muted)]" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ConnectorCards />

        {/* code block */}
        <div className="mt-6 rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--b-line)]">
            <div role="tablist" aria-label="Code language" className="flex overflow-x-auto">
              {(Object.keys(CODE_SNIPPETS) as (keyof typeof CODE_SNIPPETS)[]).map((l) => (
                <button
                  key={l}
                  role="tab"
                  aria-selected={lang === l}
                  onClick={() => setLang(l)}
                  className={`px-4 sm:px-5 py-3 text-sm font-medium cursor-pointer border-b-2 -mb-px transition-colors ${FOCUS} ${
                    lang === l ? "border-[var(--b-accent)] text-[var(--b-ink)]" : "border-transparent text-[var(--b-muted)] hover:text-[var(--b-ink)]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 pr-4">
              <button
                type="button"
                onClick={copyCode}
                aria-live="polite"
                className={`inline-flex items-center gap-1.5 text-xs font-medium text-[var(--b-muted)] hover:text-[var(--b-ink)] cursor-pointer ${FOCUS}`}
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[var(--b-good)]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
              <span className="text-xs font-medium text-[var(--b-muted)] hidden sm:inline-flex items-center gap-1">
                API Reference <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
          </div>
          <pre className="p-5 sm:p-7 text-[12px] sm:text-[13px] leading-[1.75] font-mono text-[var(--b-text)] overflow-x-auto bg-[var(--b-surface)]">
            {CODE_SNIPPETS[lang].join("\n")}
          </pre>
        </div>
      </div>
    </section>
  );
}

/* ── 03 EMBED ────────────────────────────────────────────── */
const EMBED_CHIPS = [
  "White-label branding", "Multi-tenant", "Webhooks", "Real-time events",
  "Permissions", "Control it via API", "Domain security", "Your themes",
  "Multi-language", "SDKs",
];

function EmbedMock() {
  const settings = [
    "Enable embed", "Allowed domains", "Authentication (JWT)", "Users and data",
    "Templates", "Downloads and API", "Events and integrations", "Custom buttons",
  ];
  const thumbs = [IMG.peaks, IMG.forest, IMG.coast, IMG.valley, IMG.desert, IMG.lake];
  return (
    <div className="flex flex-col sm:flex-row h-[420px] sm:h-[480px]">
      <div className="w-full sm:w-[230px] shrink-0 border-b sm:border-b-0 sm:border-r border-[var(--b-line)] bg-[var(--b-surface)] p-4 text-xs">
        <div className="flex items-center gap-1.5 font-semibold text-[var(--b-ink)] text-sm mb-1">
          <span className="w-4 h-4 rounded-md bg-[var(--b-accent)]" /> Rangshot Embed
        </div>
        <p className="text-[var(--b-muted)] mb-4">Put Rangshot Studio inside your app so customers design with you.</p>
        <div className="flex gap-2 mb-4">
          <span className="px-2 py-1 rounded border border-[var(--b-line)]">Install SDKs</span>
          <span className="px-2 py-1 rounded border border-[var(--b-line)]">Docs</span>
        </div>
        {settings.map((s) => (
          <div key={s} className="flex items-center justify-between py-2 text-[var(--b-text)]">
            {s}
            {s === "Enable embed" ? (
              <span className="w-7 h-4 rounded-full bg-[var(--b-accent)] relative">
                <span className="absolute right-0.5 top-0.5 w-3 h-3 rounded-full bg-white" />
              </span>
            ) : (
              <span className="text-[var(--b-muted)]">›</span>
            )}
          </div>
        ))}
      </div>
      <div className="flex-1 min-w-0 bg-[var(--b-paper)] flex flex-col">
        <div className="flex items-center justify-center gap-6 px-4 py-2.5 border-b border-[var(--b-line)] bg-[var(--b-surface)] text-xs text-[var(--b-muted)]">
          <span className="font-semibold text-[var(--b-ink)]">Preview</span>
          <span>Embed code</span>
          <span>Your users</span>
        </div>
        <div className="flex-1 p-4 sm:p-6 overflow-hidden">
          <div className="rounded-xl border border-[var(--b-line)] bg-[var(--b-surface)] p-4 h-full">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-[var(--b-ink)] flex items-center gap-2">
                <span className="w-4 h-4 rounded bg-[var(--b-accent)]" /> Embed
              </span>
              <span className="text-xs text-[var(--b-muted)] border border-[var(--b-line)] rounded px-2 py-1">System</span>
            </div>
            <div className="rounded-lg bg-[var(--b-ink)] text-white text-center text-xs font-medium py-2.5 mb-4">
              + Create new template
            </div>
            <div className="rounded-lg border border-[var(--b-line)] px-3 py-2 text-xs text-[var(--b-muted)] mb-4">
              Search templates...
            </div>
            <div className="grid grid-cols-3 gap-3">
              {thumbs.map((src, i) => (
                <div key={i} className="rounded-lg overflow-hidden border border-[var(--b-line)]">
                  <div className="aspect-[4/5] relative">
                    <img src={src} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent p-2 flex flex-col justify-end">
                      <div className="h-1.5 w-3/4 rounded-full bg-white/80 mb-1" />
                      <div className="h-1.5 w-1/2 rounded-full bg-white/50" />
                    </div>
                  </div>
                  <p className="text-[10px] px-2 py-1.5 text-[var(--b-text)] bg-[var(--b-surface)] truncate">
                    {["Autumn promo", "Menu weekly", "Listing flyer", "Class pass", "Launch reel", "Price list"][i]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Embed() {
  return (
    <section id="b-embed" className="pt-24 md:pt-32 scroll-mt-20" aria-labelledby="b-embed-title">
      <div className={wrap}>
        <Eyebrow num="03" label="EMBED" />
        <div className="mt-6">
          <SectionTitle
            id="b-embed-title"
            line1="Ship a full white-label"
            line2="design editor inside your product."
            sub="Drop Rangshot Studio into your React or Vue app and your users design, render and publish under your domain, your brand and your data model. Includes webhook events, per-user data and an optional AI template generator."
          />
        </div>
        <div className="mt-8 flex flex-wrap gap-2.5">
          {EMBED_CHIPS.map((c) => <CheckPill key={c}>{c}</CheckPill>)}
        </div>
        <div className="mt-10 rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] shadow-[0_30px_80px_-30px_rgba(24,21,17,0.2)] overflow-hidden">
          <EmbedMock />
        </div>
      </div>
    </section>
  );
}

/* ── FOR TEAMS ───────────────────────────────────────────── */
const TEAM_CARDS = [
  { icon: FolderTree, title: "Organize with workspaces", d: "Separate workspaces per client, campaign or project, each with its own assets.", kind: "ws" },
  { icon: Users, title: "Collaborate with your team", d: "Invite designers, developers and clients into the same workspace with roles.", kind: "team" },
  { icon: KeyRound, title: "AI tools built in", d: "Duplicate, restyle and resize templates with one prompt, inside the editor.", kind: "menu" },
  { icon: LineChart, title: "Logs and usage insights", d: "Every render, error and response time in searchable, exportable logs.", kind: "chart" },
  { icon: Braces, title: "Bring your own storage", d: "Point renders at your own S3 or R2 bucket. Your files stay yours.", kind: "keys" },
  { icon: Gauge, title: "Fast renders", d: "Templates render in under a second on average. Track it in live stats.", kind: "stat" },
];

function CardThumb({ kind }: { kind: string }) {
  const line = "h-1.5 rounded-full bg-[var(--b-line)]";
  return (
    <div className="h-36 rounded-t-2xl bg-[var(--b-paper)] border-b border-[var(--b-line)] p-4 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-[220px] rounded-lg border border-[var(--b-line)] bg-[var(--b-surface)] p-3 shadow-sm">
        {kind === "ws" && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[var(--b-ink)]"><span className="w-3 h-3 rounded bg-[var(--b-accent)]" /> Workspace</div>
            {["Acme studio", "Shared with you", "North retail"].map((r, i) => (
              <div key={r} className="flex justify-between text-[10px] text-[var(--b-muted)]">
                <span className={i === 0 ? "text-[var(--b-text)] font-medium" : ""}>{r}</span>
                <span>{["Owner", "Admin", "Member"][i]}</span>
              </div>
            ))}
          </div>
        )}
        {kind === "team" && (
          <div className="space-y-1.5">
            {["mina@studio.co", "omar@client.co", "sara@studio.co"].map((r, i) => (
              <div key={r} className="flex justify-between text-[10px] text-[var(--b-muted)]">
                <span>{r}</span>
                <span className={i === 2 ? "text-[var(--b-accent-ink)]" : "text-[var(--b-good-ink)]"}>{["Accepted", "Accepted", "Pending"][i]}</span>
              </div>
            ))}
          </div>
        )}
        {kind === "menu" && (
          <div className="space-y-1.5 text-[10px] text-[var(--b-text)]">
            {["Duplicate template", "Restyle to dark", "Resize for stories", "Translate to Urdu"].map((r) => (
              <div key={r} className="rounded px-1.5 py-1 hover:bg-[var(--b-paper)]">{r}</div>
            ))}
          </div>
        )}
        {kind === "chart" && (
          <svg viewBox="0 0 200 70" className="w-full h-16">
            <path d="M0 60 C25 55 30 20 55 30 C80 40 85 50 110 42 C135 34 145 15 170 22 C185 26 195 20 200 18" fill="none" stroke="var(--b-accent)" strokeWidth="2" />
            <path d="M0 60 C25 55 30 20 55 30 C80 40 85 50 110 42 C135 34 145 15 170 22 C185 26 195 20 200 18 L200 70 L0 70 Z" fill="var(--b-accent)" opacity="0.08" />
          </svg>
        )}
        {kind === "keys" && (
          <div className="space-y-1.5">
            {["Access key ID", "Secret key", "Bucket name"].map((r) => (
              <div key={r}>
                <p className="text-[9px] text-[var(--b-muted)]">{r}</p>
                <div className={`${line} w-full`} />
              </div>
            ))}
          </div>
        )}
        {kind === "stat" && (
          <div>
            <p className="text-[9px] text-[var(--b-muted)] mb-1">Average render time, last 30 days</p>
            <p className="text-2xl font-bold text-[var(--b-ink)]">842<span className="text-sm font-medium text-[var(--b-muted)]">ms</span></p>
          </div>
        )}
      </div>
    </div>
  );
}

export function Teams() {
  return (
    <section className="pt-24 md:pt-32" aria-labelledby="b-teams-title">
      <div className={wrap}>
        <Eyebrow label="FOR TEAMS" />
        <div className="mt-6">
          <SectionTitle
            id="b-teams-title"
            line1="Workspaces, audit logs and"
            line2="boring reliability."
            sub="Isolate renders per client or campaign with unlimited workspaces. Bring your own storage. Track every render, error and response time in searchable logs. The boring stuff, handled so you can ship faster."
          />
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_CARDS.map((c) => (
            <div key={c.title} className="rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] overflow-hidden">
              <CardThumb kind={c.kind} />
              <div className="p-6">
                <h3 className="font-bold text-lg text-[var(--b-ink)] flex items-center justify-between">
                  {c.title} <ArrowUpRight className="w-4 h-4 text-[var(--b-muted)]" />
                </h3>
                <p className="mt-2 text-sm text-[var(--b-muted)] leading-[1.6]">{c.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
