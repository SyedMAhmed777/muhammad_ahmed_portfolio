import { useState } from "react";
import { Calendar, Check, PhoneCall, Plus } from "lucide-react";
import { Field, StatusPanel, emailError } from "./form";
import { Chip, PrimaryButton, SectionHeading, scrollToId } from "./shared";

function MockCalendar() {
  return (
    <div className="rounded-xl bg-[var(--k-surface)] border border-[var(--k-line)] p-4">
      <div className="flex items-center gap-2 mb-3">
        <Calendar className="w-4 h-4 text-[var(--k-green)]" aria-hidden="true" />
        <p className="text-xs font-semibold text-[var(--k-green)]">Connect Greenfield Calendar</p>
      </div>
      <p className="text-xs text-[var(--k-text)] leading-[1.55] mb-3.5">
        Allow Koel to view and book appointments
      </p>
      <div className="flex gap-2">
        <span className="flex-1 text-center text-xs font-medium text-[var(--k-muted)] border border-[var(--k-line)] rounded-full py-2">
          Cancel
        </span>
        <span className="flex-1 text-center text-xs font-medium text-white bg-[var(--k-leaf-ink)] rounded-full py-2">
          Allow
        </span>
      </div>
    </div>
  );
}

function MockCall() {
  return (
    <div className="rounded-xl bg-[var(--k-surface)] border border-[var(--k-line)] p-4">
      <div className="flex items-center gap-2.5 mb-3">
        <span className="w-9 h-9 rounded-full bg-[var(--k-saffron-tint)] grid place-items-center">
          <PhoneCall className="w-4 h-4 text-[var(--k-saffron-ink)]" aria-hidden="true" />
        </span>
        <div>
          <p className="text-xs font-semibold text-[var(--k-green)]">Incoming call</p>
          <p className="text-xs text-[var(--k-muted)]">Forwarded from front desk line</p>
        </div>
      </div>
      <div className="flex items-center justify-between rounded-lg bg-[var(--k-tint)] px-3 py-2.5">
        <span className="inline-flex items-end gap-[3px] h-4" aria-hidden="true">
          {[4, 9, 13, 7, 11, 5, 8].map((h, i) => (
            <span key={i} className="w-[3px] rounded-full bg-[var(--k-leaf-ink)]" style={{ height: h }} />
          ))}
        </span>
        <Chip tone="leaf" icon={<Check className="w-3.5 h-3.5" aria-hidden="true" />}>Answered by Koel</Chip>
      </div>
    </div>
  );
}

function MockRules() {
  return (
    <div className="rounded-xl bg-[var(--k-surface)] border border-[var(--k-line)] p-4 space-y-2">
      {[
        { l: "Tone", t: "Friendly, short, no jargon" },
        { l: "Hours", t: "No bookings after 6 pm Fridays" },
      ].map((r) => (
        <div key={r.l} className="flex items-center gap-2.5 rounded-full border border-[var(--k-line)] pl-2 pr-3 py-1.5">
          <span className="text-xs font-semibold text-[var(--k-muted)] bg-[var(--k-tint)] rounded-full px-2 py-0.5 w-14 text-center shrink-0">
            {r.l}
          </span>
          <span className="text-xs text-[var(--k-text)] truncate">{r.t}</span>
        </div>
      ))}
      <div className="flex items-center gap-2 rounded-full border border-dashed border-[var(--k-muted)]/50 px-3 py-2">
        <Plus className="w-3.5 h-3.5 text-[var(--k-muted)]" aria-hidden="true" />
        <span className="text-xs text-[var(--k-muted)]">Add a rule</span>
      </div>
    </div>
  );
}

const STEPS = [
  {
    n: "1",
    title: "Connect your calendar",
    text: "Link your booking system in a few clicks. Koel reads your real availability from the start.",
    Mock: MockCalendar,
  },
  {
    n: "2",
    title: "Forward your phone line",
    text: "Calls, texts and web chat arrive in one inbox, answered from the first message.",
    Mock: MockCall,
  },
  {
    n: "3",
    title: "Teach it your rules",
    text: "Add policies when you are ready. Koel is useful on day one and sharper every week.",
    Mock: MockRules,
  },
];

export function GetStarted() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = emailError;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const err = validate(email);
    setError(err);
    if (!err) setSent(true);
  };

  return (
    <section id="get-started" className="py-24 md:py-32 scroll-mt-8" aria-labelledby="koel-cta-title">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <SectionHeading id="koel-cta-title" title="Ready to give your front desk a hand?" />

        <div className="mt-16 grid md:grid-cols-3 gap-10 md:gap-6">
          {STEPS.map((s) => (
            <div key={s.n}>
              <div className="md:h-[200px] rounded-2xl bg-[var(--k-surface)] border border-[var(--k-line)] p-4 flex items-center">
                <div className="w-full">
                  <s.Mock />
                </div>
              </div>
              <div className="mt-5 px-1">
                <h3 className="font-display font-bold text-lg tracking-[-0.02em] text-[var(--k-green)]">
                  <span className="text-[var(--k-leaf-ink)] mr-2">{s.n}.</span>
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.55] text-[var(--k-muted)]">{s.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-xl">
          {sent ? (
            <div>
              <StatusPanel title="Demo requested.">
                <p>Koel is a concept project, so nothing was sent.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setEmail("");
                    setTouched(false);
                    setError(null);
                  }}
                  className="mt-3 inline-flex items-center min-h-[44px] px-1 text-sm font-medium text-[var(--k-green)] cursor-pointer underline underline-offset-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]"
                >
                  Request another
                </button>
              </StatusPanel>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                <div className="flex-1">
                  <Field
                    id="koel-email"
                    label="Work email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    value={email}
                    error={error}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (touched) setError(validate(e.target.value));
                    }}
                    onBlur={() => {
                      if (touched) setError(validate(email));
                    }}
                    placeholder="you@clinic.com"
                  />
                </div>
                <PrimaryButton type="submit" large className="sm:mt-[30px]">
                  Book a demo
                </PrimaryButton>
              </div>
            </form>
          )}
          <p className="mt-6">
            <button
              type="button"
              onClick={() => scrollToId("demo")}
              className="inline-flex items-center min-h-[44px] px-1 text-sm font-medium text-[var(--k-muted)] underline underline-offset-4 decoration-[var(--k-line)] hover:text-[var(--k-green)] cursor-pointer transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]"
            >
              See the demo again
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
