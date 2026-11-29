import { useState } from "react";
import {
  Sparkles, Play, Image as ImageIcon, Type, Square, Layers, Wand2, UploadCloud,
  MousePointerClick, Clock, Database, PenTool, Share2, ChevronDown, Plus, Search,
} from "lucide-react";
import { DarkButton, OutlineButton, Eyebrow } from "./shared";
import { IMG } from "./images";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--b-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--b-paper)]";

const TABS = ["Ask your agent", "Design templates", "Automate via API", "Run workflows"] as const;
type Tab = (typeof TABS)[number];

function FloatChip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`absolute z-20 hidden md:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full
        bg-[var(--b-accent)] text-white shadow-[0_8px_20px_-6px_rgba(228,65,31,0.55)] ${className}`}
    >
      {children}
    </span>
  );
}

function Poster() {
  return (
    <div className="relative w-full max-w-[400px] aspect-[3/4] mx-auto rounded-lg overflow-hidden shadow-lg"
      style={{ background: "linear-gradient(160deg,#EFE8DA 0%,#E4DCCB 60%,#D9CDB6 100%)" }}
    >
      <div className="absolute inset-0 flex flex-col items-center pt-8 px-6 text-center">
        <span className="text-[10px] font-semibold tracking-[0.28em] px-2.5 py-1 rounded-full bg-[#181511] text-white">
          MONSOON EDIT
        </span>
        <p className="mt-5 text-[2rem] leading-none font-bold text-[#181511]">Northern</p>
        <p className="rangshot-serif text-[2.4rem] leading-none text-[var(--b-accent)]">Getaways</p>
        <p className="mt-3 text-[11px] text-[#57534B] max-w-[22ch]">Seven hill stations to bookmark for your next road trip</p>
        <div className="mt-5 w-full flex items-end justify-center gap-3">
          <img src={IMG.swat} alt="" aria-hidden="true"
            className="w-[34%] aspect-[3/4] object-cover rounded-md shadow-md rotate-[-3deg]" />
          <img src={IMG.hunza} alt="" aria-hidden="true"
            className="w-[38%] aspect-[3/4] object-cover rounded-md shadow-lg" />
          <img src={IMG.skardu} alt="" aria-hidden="true"
            className="w-[34%] aspect-[3/4] object-cover rounded-md shadow-md rotate-[3deg]" />
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 px-4 py-2.5 flex items-center justify-between text-[10px] text-[#57534B]">
        <span className="font-medium">rangshot.studio</span>
        <span>Page 1 of 6</span>
      </div>
    </div>
  );
}

function LayersPanel() {
  const layers = [
    { icon: Type, label: "Monsoon Edit" },
    { icon: Type, label: "Northern" },
    { icon: Type, label: "Getaways" },
    { icon: Square, label: "Cover photo" },
    { icon: ImageIcon, label: "Swat valley" },
    { icon: ImageIcon, label: "Hunza ridge" },
    { icon: ImageIcon, label: "Skardu lake" },
    { icon: Type, label: "Caption row" },
    { icon: Square, label: "Footer bar" },
  ];
  return (
    <div className="w-[170px] shrink-0 border-r border-[var(--b-line)] bg-[var(--b-surface)] hidden sm:flex flex-col">
      <div className="flex items-center gap-1.5 px-3 py-2.5 border-b border-[var(--b-line)] text-xs font-semibold text-[var(--b-ink)]">
        <RangshotTiny /> Northern Getaways
      </div>
      <div className="flex items-center justify-between px-3 py-2 text-xs text-[var(--b-muted)]">
        <span className="font-semibold">Pages</span>
        <Plus className="w-3.5 h-3.5" />
      </div>
      <div className="mx-3 mb-2 px-2 py-1.5 rounded-md bg-[var(--b-accent-tint)] text-xs font-medium text-[var(--b-accent-ink)]">
        Travel Collage
      </div>
      <div className="px-3 py-2 text-xs font-semibold text-[var(--b-muted)] border-t border-[var(--b-line)]">Layers</div>
      <div className="flex-1 overflow-hidden">
        {layers.map((l) => (
          <div key={l.label} className="flex items-center gap-2 px-3 py-[5px] text-xs text-[var(--b-text)]">
            <l.icon className="w-3.5 h-3.5 text-[var(--b-muted)]" /> {l.label}
          </div>
        ))}
      </div>
    </div>
  );
}

function RangshotTiny() {
  return <span className="w-4 h-4 rounded-md bg-[var(--b-accent)] inline-block" aria-hidden="true" />;
}

function StylesPanel() {
  return (
    <div className="w-[190px] shrink-0 border-l border-[var(--b-line)] bg-[var(--b-surface)] hidden lg:block p-3 text-xs">
      <p className="font-semibold text-[var(--b-ink)] mb-3">Styles</p>
      {[
        ["Size", "W 1080   H 1350"],
        ["Smart resize", "On"],
        ["Background", "EFE8DA  100%"],
        ["Border", "0   Solid"],
        ["Shadow", "Soft large"],
      ].map(([k, v]) => (
        <div key={k} className="mb-3">
          <p className="text-[var(--b-muted)] mb-1">{k}</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 px-2 py-1.5 rounded border border-[var(--b-line)] text-[var(--b-text)]">{v}</div>
            <ChevronDown className="w-3.5 h-3.5 text-[var(--b-muted)]" />
          </div>
        </div>
      ))}
      <div className="mt-4 pt-3 border-t border-[var(--b-line)]">
        <p className="text-[var(--b-muted)] mb-2">Data bindings</p>
        {["title", "cover_image", "cta_label"].map((d) => (
          <div key={d} className="flex items-center gap-2 mb-1.5 text-[var(--b-text)]">
            <Database className="w-3 h-3 text-[var(--b-accent)]" />
            <code className="text-[11px]">{`{{${d}}}`}</code>
          </div>
        ))}
      </div>
    </div>
  );
}

function EditorMock() {
  return (
    <div className="flex h-[380px] sm:h-[460px]">
      <LayersPanel />
      <div className="flex-1 min-w-0 flex flex-col bg-[var(--b-paper)]">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--b-line)] bg-[var(--b-surface)]">
          <div className="flex items-center gap-2 text-xs text-[var(--b-muted)]">
            <Search className="w-3.5 h-3.5" /> Travel Collage
          </div>
          <div className="flex items-center gap-2">
            {[
              { icon: Wand2, label: "Automate" },
              { icon: UploadCloud, label: "Publish" },
              { icon: MousePointerClick, label: "Smart resize" },
            ].map((b) => (
              <span key={b.label} className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-md border border-[var(--b-line)] bg-[var(--b-surface)] text-[var(--b-text)]">
                <b.icon className="w-3.5 h-3.5" /> <span className="hidden sm:inline">{b.label}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-hidden py-6 px-4 flex items-start justify-center">
          <Poster />
        </div>
      </div>
      <StylesPanel />
    </div>
  );
}

function AgentMock() {
  const rows = [
    { who: "you", text: "Make a 6-page carousel for our hill-station guide." },
    { who: "agent", text: "Done. Rendered 6 pages in your Summer brand kit, 1080 x 1350 each." },
  ];
  return (
    <div className="flex h-[380px] sm:h-[460px]">
      <LayersPanel />
      <div className="flex-1 min-w-0 flex flex-col items-center justify-center gap-4 px-6 bg-[var(--b-paper)]">
        {rows.map((r) => (
          <div
            key={r.who}
            className={`max-w-[440px] w-full rounded-xl border p-4 text-sm leading-[1.55] ${
              r.who === "you"
                ? "border-[var(--b-line)] bg-[var(--b-surface)] text-[var(--b-text)]"
                : "border-[var(--b-accent)]/30 bg-[var(--b-accent-tint)] text-[var(--b-ink)]"
            }`}
          >
            <p className="text-xs font-semibold mb-1 text-[var(--b-muted)]">{r.who === "you" ? "You, via Claude" : "Rangshot agent"}</p>
            {r.text}
          </div>
        ))}
        <div className="flex gap-3">
          {[IMG.peaks, IMG.valley, IMG.ridge].map((src, i) => (
            <img key={i} src={src} alt="" aria-hidden="true"
              className="w-20 aspect-[3/4] object-cover rounded-md shadow-md" />
          ))}
        </div>
      </div>
      <StylesPanel />
    </div>
  );
}

function ApiMock() {
  const code = [
    'curl -X POST https://api.rangshot.studio/v1/render \\',
    '  -H "Authorization: Bearer $RANGSHOT_KEY" \\',
    '  -d \'{',
    '    "template": "northern-getaways",',
    '    "data": { "title": "Hunza in autumn",',
    '      "cover_image": "hunza.jpg" },',
    '    "output": { "format": "png", "count": 6 }',
    "  }'",
  ];
  return (
    <div className="flex h-[380px] sm:h-[460px]">
      <LayersPanel />
      <div className="flex-1 min-w-0 bg-[var(--b-panel)] p-5 sm:p-7 overflow-hidden flex flex-col justify-center">
        <pre className="text-left text-[12px] sm:text-[13px] leading-[1.7] text-[#EDE8DD] font-mono whitespace-pre-wrap">
          {code.join("\n")}
        </pre>
        <div className="mt-5 flex items-center gap-2 text-xs text-[#A9A294]">
          <span className="w-2 h-2 rounded-full bg-[var(--b-good)]" />
          200 OK · 6 renders queued · 840ms
        </div>
      </div>
      <StylesPanel />
    </div>
  );
}

function WorkflowMock() {
  const steps = [
    { n: "1", t: "On a schedule", d: "Every weekday at 9am, or on a webhook.", icon: Clock },
    { n: "2", t: "Read the data", d: "Pull rows from Sheets, Notion or Airtable.", icon: Database },
    { n: "3", t: "Render with Rangshot", d: "Fill the template and render every row.", icon: PenTool },
    { n: "4", t: "Post the result", d: "Publish or save drafts to your channel.", icon: Share2 },
  ];
  return (
    <div className="flex h-[380px] sm:h-[460px]">
      <LayersPanel />
      <div className="flex-1 min-w-0 bg-[var(--b-paper)] p-5 sm:p-8 overflow-hidden">
        <p className="text-xs font-semibold text-[var(--b-muted)] mb-4">WORKFLOW · WEEKLY GUIDE</p>
        <div className="space-y-2.5 max-w-[420px]">
          {steps.map((s) => (
            <div key={s.n} className="flex items-start gap-3 rounded-xl border border-[var(--b-line)] bg-[var(--b-surface)] px-4 py-3">
              <span className="w-6 h-6 rounded-md bg-[var(--b-accent-tint)] text-[var(--b-accent-ink)] text-xs font-bold inline-flex items-center justify-center mt-0.5">
                {s.n}
              </span>
              <div>
                <p className="text-sm font-semibold text-[var(--b-ink)]">{s.t}</p>
                <p className="text-xs text-[var(--b-muted)] mt-0.5">{s.d}</p>
              </div>
              <s.icon className="w-4 h-4 text-[var(--b-muted)] ml-auto mt-1" />
            </div>
          ))}
        </div>
      </div>
      <StylesPanel />
    </div>
  );
}

const MOCKS: Record<Tab, React.ComponentType> = {
  "Ask your agent": AgentMock,
  "Design templates": EditorMock,
  "Automate via API": ApiMock,
  "Run workflows": WorkflowMock,
};

export function RangshotHero() {
  const [tab, setTab] = useState<Tab>("Design templates");
  const Mock = MOCKS[tab];

  return (
    <section className="pt-14 md:pt-20" aria-labelledby="rangshot-hero-title">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 text-center">
        <Eyebrow label="Native render workflows" num="New" />
        <h1
          id="rangshot-hero-title"
          className="mt-7 font-sans font-bold text-[2.6rem] sm:text-6xl md:text-[4.5rem] leading-[1.03] tracking-[-0.03em] text-balance text-[var(--b-ink)]"
        >
          <span className="text-[var(--b-accent)]">Automated creative</span> production
          <br className="hidden sm:block" /> for busy brands.
        </h1>
        <p className="mt-6 text-base md:text-lg text-[var(--b-muted)] max-w-[46ch] mx-auto leading-[1.6]">
          Rangshot renders carousels, ad creatives, videos and PDFs from your
          templates, for agencies, brands and startups.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <DarkButton>
            Start automating for free <Play className="w-4 h-4" aria-hidden="true" />
          </DarkButton>
          <OutlineButton>
            <Sparkles className="w-4 h-4 text-[var(--b-accent)]" aria-hidden="true" /> Set up with AI agents
          </OutlineButton>
        </div>
      </div>

      {/* tab bar */}
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 mt-14">
        <div role="tablist" aria-label="Product preview" className="flex items-center justify-center gap-1 sm:gap-2 border-b border-[var(--b-line)] overflow-x-auto">
          {TABS.map((t, i) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`whitespace-nowrap inline-flex items-center gap-2 px-3 sm:px-5 py-3 text-sm font-medium cursor-pointer border-b-2 -mb-px transition-colors ${FOCUS} ${
                tab === t
                  ? "border-[var(--b-ink)] text-[var(--b-ink)]"
                  : "border-transparent text-[var(--b-muted)] hover:text-[var(--b-ink)]"
              }`}
            >
              {i === 0 && <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />}
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* product mockup */}
      <div className="relative max-w-[1120px] mx-auto px-5 sm:px-8 mt-6 mb-2">
        <div className="relative rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] shadow-[0_30px_80px_-30px_rgba(24,21,17,0.25)] overflow-hidden">
          <Mock />
        </div>
        <FloatChip className="top-10 -left-2 lg:-left-6"><Layers className="w-3.5 h-3.5" /> Brand kit</FloatChip>
        <FloatChip className="top-32 -left-2 lg:-left-6"><Type className="w-3.5 h-3.5" /> Custom fonts</FloatChip>
        <FloatChip className="top-16 -right-2 lg:-right-6"><Sparkles className="w-3.5 h-3.5" /> Batch renders</FloatChip>
        <FloatChip className="top-44 -right-2 lg:-right-6"><Play className="w-3.5 h-3.5" /> Video timelines</FloatChip>
        <FloatChip className="-bottom-4 left-16"><Wand2 className="w-3.5 h-3.5" /> Animations</FloatChip>
        <FloatChip className="-bottom-4 right-16"><Layers className="w-3.5 h-3.5" /> Dynamic layers</FloatChip>
      </div>
    </section>
  );
}
