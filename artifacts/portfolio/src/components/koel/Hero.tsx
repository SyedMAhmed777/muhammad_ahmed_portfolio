import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRightLeft,
  Check,
  Clock,
  FileText,
  Flag,
  Globe,
  MessageSquare,
  Pause,
  Phone,
  Play,
} from "lucide-react";
import { SCENARIOS, type Scenario } from "./content";
import {
  Avatar,
  Chip,
  KoelMark,
  PrimaryButton,
  SlipPanel,
  TokenTag,
  TypingDots,
  Waveform,
  scrollToId,
} from "./shared";

const CHANNEL_ICONS = { sms: MessageSquare, web: Globe, phone: Phone } as const;
const CHIP_ICONS = {
  check: Check,
  clock: Clock,
  flag: Flag,
  move: ArrowRightLeft,
} as const;

function ChatBubble({
  from,
  text,
  person,
  colorIndex,
  isCall,
}: {
  from: "patient" | "koel";
  text: string;
  person: string;
  colorIndex: number;
  isCall: boolean;
}) {
  const isKoel = from === "koel";
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-end gap-2 ${isKoel ? "flex-row-reverse" : ""}`}
    >
      {isKoel ? (
        <span className="w-6 h-6 rounded-full bg-[var(--k-green)] grid place-items-center shrink-0" aria-hidden="true">
          <KoelMark size={14} />
        </span>
      ) : isCall ? (
        <span className="w-6 h-6 rounded-full bg-[var(--k-saffron-tint)] grid place-items-center shrink-0" aria-hidden="true">
          <Phone className="w-3 h-3 text-[var(--k-saffron-ink)]" />
        </span>
      ) : (
        <Avatar name={person} index={colorIndex} size={24} />
      )}
      <div className={`max-w-[80%] ${isKoel ? "text-right" : ""}`}>
        {isKoel && (
          <span className="block text-xs font-medium text-[var(--k-muted)] mb-1">Koel, AI assistant</span>
        )}
        <div
          className={`rounded-2xl px-3.5 py-2.5 text-sm leading-[1.5] text-left ${
            isKoel
              ? "bg-[var(--k-green)] text-white rounded-br-md"
              : "bg-[var(--k-tint)] text-[var(--k-text)] rounded-bl-md border border-[var(--k-line)]"
          }`}
        >
          {text}
        </div>
      </div>
    </motion.div>
  );
}

function SchedulePanel({ scenario, done }: { scenario: Scenario; done: boolean }) {
  return (
    <div className="rounded-xl bg-[var(--k-surface)] border border-[var(--k-line)] p-4 sm:p-5 h-full">
      <h3 className="text-sm font-semibold text-[var(--k-green)] mb-3">
        Today at Greenfield Clinic
      </h3>

      {scenario.source && (
        <div
          className={`mb-3 rounded-lg border border-[var(--k-line)] px-3 py-2.5 flex items-center gap-2.5 transition-opacity duration-300 ${done ? "opacity-100" : "opacity-60"}`}
        >
          <FileText className="w-4 h-4 text-[var(--k-leaf-ink)] shrink-0" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[var(--k-muted)]">{scenario.source.title}</p>
            <p className="text-xs text-[var(--k-text)] truncate">{scenario.source.note}</p>
          </div>
        </div>
      )}

      <ul className="space-y-2">
        {scenario.rows.map((row) => {
          const active = done && row.hot;
          const ChipIcon = row.chipIcon ? CHIP_ICONS[row.chipIcon] : Check;
          return (
            <li
              key={`${row.time}-${row.name}`}
              className={`rounded-lg border px-3 py-2.5 transition-colors duration-500 ${
                active ? "bg-[var(--k-saffron)]/10 border-[var(--k-saffron)]/50" : "bg-[var(--k-surface)] border-[var(--k-line)]"
              }`}
            >
              <div className="flex items-start gap-3 flex-wrap">
                <span className="text-sm font-semibold text-[var(--k-green)] w-14 shrink-0 tabular-nums pt-0.5">
                  {row.time}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-medium text-[var(--k-text)]">{row.name}</p>
                    <TokenTag>{row.token}</TokenTag>
                  </div>
                  <p className="text-xs text-[var(--k-muted)] mt-0.5">
                    {row.type}, {row.doctor}
                  </p>
                </div>
                {row.chip && done && (
                  <span className="w-full sm:w-auto sm:ml-auto pl-[68px] sm:pl-0">
                    <Chip
                      tone={row.chipIcon === "flag" ? "signal" : row.chipIcon === "clock" ? "saffron" : "leaf"}
                      icon={<ChipIcon className="w-3.5 h-3.5" aria-hidden="true" />}
                    >
                      {row.chip}
                    </Chip>
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const iRef = useRef(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const scenario = SCENARIOS[activeIdx];
  const autoAdvance = !reduce && !interacted && !paused && !focusPaused;
  const estimatedSeconds = scenario.messages.length * 0.9 + 4;

  /* reset on scenario change */
  useEffect(() => {
    iRef.current = 0;
    setShown(0);
    setTyping(false);
    setDone(false);
    if (reduce) {
      iRef.current = scenario.messages.length;
      setShown(scenario.messages.length);
      setDone(true);
    }
  }, [activeIdx, reduce, scenario]);

  /* message reveal runner (pauses with the toggle / focus / reduced motion) */
  useEffect(() => {
    if (reduce || paused) return;
    let cancelled = false;
    let t: ReturnType<typeof setTimeout>;
    const msgs = scenario.messages;
    const step = () => {
      if (cancelled) return;
      if (iRef.current >= msgs.length) {
        setDone(true);
        return;
      }
      const m = msgs[iRef.current];
      if (m.from === "koel") {
        setTyping(true);
        t = setTimeout(() => {
          if (cancelled) return;
          setTyping(false);
          iRef.current += 1;
          setShown(iRef.current);
          step();
        }, 900);
      } else {
        t = setTimeout(
          () => {
            if (cancelled) return;
            iRef.current += 1;
            setShown(iRef.current);
            step();
          },
          iRef.current === 0 ? 350 : 900,
        );
      }
    };
    step();
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [activeIdx, reduce, paused, scenario]);

  /* auto-advance after completion */
  useEffect(() => {
    if (!autoAdvance || !done) return;
    const t = setTimeout(() => setActiveIdx((v) => (v + 1) % SCENARIOS.length), 4000);
    return () => clearTimeout(t);
  }, [autoAdvance, done, activeIdx]);

  const selectTab = useCallback((i: number, viaKeyboard = false) => {
    setActiveIdx(i);
    setInteracted(true);
    if (viaKeyboard) tabRefs.current[i]?.focus();
  }, []);

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (activeIdx + 1) % SCENARIOS.length;
    else if (e.key === "ArrowLeft") next = (activeIdx - 1 + SCENARIOS.length) % SCENARIOS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = SCENARIOS.length - 1;
    if (next < 0) return;
    e.preventDefault();
    selectTab(next, true);
  };

  const ChannelIcon = CHANNEL_ICONS[scenario.channelType];
  const isCall = scenario.channelType === "phone";

  return (
    <section className="pt-12 md:pt-16" aria-labelledby="koel-hero-title">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-9">
            <h1
              id="koel-hero-title"
              className="font-display font-bold tracking-[-0.02em] text-balance text-[var(--k-green)] text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.05]"
            >
              The front desk that never{" "}
              <br className="hidden lg:block" />
              puts a patient on hold.
            </h1>
            <p className="mt-6 text-base md:text-lg text-[var(--k-text)] leading-[1.55] max-w-[52ch]">
              Koel answers calls, texts and web chats for your clinic, books the visit, and keeps
              your schedule full, day and night.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <PrimaryButton onClick={() => scrollToId("get-started")}>Book a demo</PrimaryButton>
              <button
                type="button"
                onClick={() => {
                  selectTab(3);
                  scrollToId("demo");
                }}
                className="inline-flex items-center gap-2 h-12 px-1 text-sm font-medium text-[var(--k-green)] cursor-pointer underline-offset-4 hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                Watch it take a call
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* interactive demo on the appointment slip panel */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-8 mt-16" id="demo">
        <SlipPanel className="shadow-[var(--k-shadow)] scroll-mt-8 pt-6">
          {/* scenario tabs + pause toggle on the green */}
          <div className="flex items-center gap-2 px-2 sm:px-3">
            <div
              role="tablist"
              aria-label="Demo scenarios"
              onKeyDown={onTabKeyDown}
              className="flex gap-1 overflow-x-auto flex-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {SCENARIOS.map((s, i) => {
                const active = i === activeIdx;
                return (
                  <button
                    key={s.label}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`koel-tab-${i}`}
                    aria-selected={active}
                    aria-controls="koel-demo-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => selectTab(i)}
                    className={`relative shrink-0 px-3 min-h-[44px] text-sm font-medium cursor-pointer whitespace-nowrap
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-saffron)] rounded-md
                      ${active ? "text-white" : "text-[var(--k-on-green)] hover:text-white"}`}
                  >
                    {s.label}
                    {active && !autoAdvance ? (
                      <span className="absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-[var(--k-saffron)]" aria-hidden="true" />
                    ) : active ? (
                      <motion.span
                        key={activeIdx}
                        className="absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-[var(--k-saffron)] origin-left"
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: estimatedSeconds, ease: "linear" }}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
              className="inline-flex shrink-0 items-center gap-2 min-h-[44px] px-3 rounded-md text-sm font-medium text-white cursor-pointer
                hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-saffron)]"
            >
              {paused ? (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" /> Play demo
                </>
              ) : (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" /> Pause demo
                </>
              )}
            </button>
          </div>

          {/* dashed tear line */}
          <div className="mx-2 sm:mx-3 my-3 border-t border-dashed border-white/25" aria-hidden="true" />

          {/* slip cards */}
          <div
            onFocus={() => setFocusPaused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocusPaused(false);
            }}
          >
            <div
              role="tabpanel"
              id="koel-demo-panel"
              aria-labelledby={`koel-tab-${activeIdx}`}
              className="grid lg:grid-cols-[58%_1fr] gap-3 px-2 pb-2 sm:px-3 sm:pb-3"
            >
              {/* conversation thread */}
              <div className="rounded-xl bg-[var(--k-surface)] border border-[var(--k-line)] p-4 sm:p-5 min-h-[340px] flex flex-col">
                <div className="flex items-center gap-3 pb-3 mb-4 border-b border-[var(--k-line)]">
                  <span className="w-9 h-9 rounded-full bg-[var(--k-green)]/10 grid place-items-center shrink-0">
                    <ChannelIcon className="w-4 h-4 text-[var(--k-green)]" aria-hidden="true" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-[var(--k-muted)]">{scenario.channel}</p>
                    <p className="text-sm font-semibold text-[var(--k-green)] truncate">
                      {isCall ? `${scenario.person}, call transcript` : scenario.person}
                    </p>
                  </div>
                  {isCall && <Waveform />}
                </div>

                <div className="space-y-3 flex-1" aria-live="polite">
                  {scenario.messages.slice(0, shown).map((m, i) => (
                    <ChatBubble
                      key={`${activeIdx}-${i}`}
                      from={m.from}
                      text={m.text}
                      person={scenario.person}
                      colorIndex={activeIdx}
                      isCall={isCall}
                    />
                  ))}
                  {typing && (
                    <div className="flex items-end gap-2 flex-row-reverse">
                      <span className="w-6 h-6 rounded-full bg-[var(--k-green)] grid place-items-center shrink-0" aria-hidden="true">
                        <KoelMark size={14} />
                      </span>
                      <span className="rounded-2xl rounded-br-md bg-[var(--k-green)] px-4 py-3">
                        <TypingDots />
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <SchedulePanel scenario={scenario} done={done} />
            </div>
          </div>
        </SlipPanel>
      </div>
    </section>
  );
}
