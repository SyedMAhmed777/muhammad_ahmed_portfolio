import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarPlus, Check, Clock, Flag, Hand } from "lucide-react";
import { ROLES, type RoleId } from "./content";
import { Avatar, Chip, SectionHeading } from "./shared";

/* ── per-role mini UIs ──────────────────────────────────── */
const INBOX_SAMPLE = [
  { name: "Amna K.", preview: "Cleaning booked for Thursday 9:30", time: "9:31", chip: "Handled by Koel", tone: "leaf" as const, chipIcon: Check },
  { name: "Bilal S.", preview: "Moved to Wednesday 4:00 pm", time: "9:04", chip: "Handled by Koel", tone: "leaf" as const, chipIcon: Check },
  { name: "Maha R.", preview: "Asking about an invoice from March", time: "10:12", chip: "Needs you", tone: "saffron" as const, chipIcon: Hand },
  { name: "Sara M.", preview: "Referral upload pending", time: "10:48", chip: "Waiting on patient", tone: "neutral" as const, chipIcon: Clock },
  { name: "Yusuf A.", preview: "Physio confirmed for 11:00", time: "11:02", chip: "Handled by Koel", tone: "leaf" as const, chipIcon: Check },
];

function ReceptionUI() {
  return (
    <ul className="divide-y divide-[var(--k-line)]">
      {INBOX_SAMPLE.map((c, i) => (
        <li key={c.name} className="flex items-center gap-3 py-3 first:pt-1 last:pb-1">
          <Avatar name={c.name} index={i} size={32} />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-semibold text-[var(--k-green)] truncate">{c.name}</p>
              <span className="text-xs text-[var(--k-muted)] tabular-nums shrink-0">{c.time}</span>
            </div>
            <p className="text-xs text-[var(--k-muted)] truncate">{c.preview}</p>
          </div>
          <span className="hidden sm:block shrink-0">
            <Chip tone={c.tone} icon={<c.chipIcon className="w-3.5 h-3.5" aria-hidden="true" />}>
              {c.chip}
            </Chip>
          </span>
        </li>
      ))}
    </ul>
  );
}

/* weekly bookings by channel; series stack bottom-to-top in legend order */
const WEEK = [
  { d: "Mon", v: [3, 4, 2, 1] },
  { d: "Tue", v: [4, 3, 3, 1] },
  { d: "Wed", v: [2, 5, 3, 2] },
  { d: "Thu", v: [5, 4, 2, 1] },
  { d: "Fri", v: [3, 3, 4, 0] },
  { d: "Sat", v: [1, 2, 1, 0] },
  { d: "Sun", v: [0, 1, 1, 0] },
];
const CHANNELS = [
  { label: "Phone", color: "var(--k-green)" },
  { label: "SMS", color: "var(--k-green-2)" },
  { label: "Web chat", color: "var(--k-leaf)" },
  { label: "Email", color: "var(--k-saffron)" },
];

function ManagerUI() {
  const max = 13;
  return (
    <div>
      <p className="text-xs font-semibold text-[var(--k-muted)] mb-4">
        Bookings by channel, this week
      </p>
      <div className="flex items-end gap-2 sm:gap-3 h-40" role="img" aria-label="Sample bar chart of weekly bookings by channel">
        {WEEK.map((day) => {
          const total = day.v.reduce((a, b) => a + b, 0);
          return (
            <div key={day.d} className="flex-1 flex flex-col items-center gap-1.5 h-full">
              <div className="flex-1 w-full max-w-[36px] flex flex-col justify-end">
                <span className="text-xs font-semibold text-[var(--k-green)] text-center tabular-nums mb-1">
                  {total}
                </span>
                <div className="w-full flex flex-col-reverse rounded-md overflow-hidden bg-[var(--k-tint)]" style={{ height: "100%" }}>
                  {day.v.map((seg, i) => (
                    <div key={i} style={{ height: `${(seg / max) * 100}%`, background: CHANNELS[i].color }} />
                  ))}
                </div>
              </div>
              <span className="text-xs text-[var(--k-muted)]">{day.d}</span>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-4">
        {CHANNELS.map((c) => (
          <span key={c.label} className="inline-flex items-center gap-1.5 text-xs text-[var(--k-text)]">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: c.color }} aria-hidden="true" />
            {c.label}
          </span>
        ))}
      </div>
      <p className="mt-2 text-xs text-[var(--k-muted)]">Segments stack bottom to top in legend order.</p>

      {/* same data as an accessible table */}
      <table className="sr-only">
        <caption>Bookings by channel per day (sample data)</caption>
        <thead>
          <tr>
            <th>Day</th>
            {CHANNELS.map((c) => (
              <th key={c.label}>{c.label}</th>
            ))}
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {WEEK.map((day) => (
            <tr key={day.d}>
              <td>{day.d}</td>
              {day.v.map((seg, i) => (
                <td key={i}>{seg}</td>
              ))}
              <td>{day.v.reduce((a, b) => a + b, 0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const HUDDLE = [
  { name: "B. Ahmed", reason: "Toothache, worsening overnight", flag: "Urgent", tone: "signal" as const, time: "8:15", icon: Flag },
  { name: "Sara M.", reason: "Physio intake, referral attached", flag: "First visit", tone: "leaf" as const, time: "11:00", icon: Check },
  { name: "Lena P.", reason: "Post-extraction check", flag: "Follow-up", tone: "saffron" as const, time: "10:15", icon: Clock },
];

function CliniciansUI() {
  return (
    <div>
      <p className="text-xs font-semibold text-[var(--k-muted)] mb-3">Morning huddle</p>
      <ul className="space-y-2.5">
        {HUDDLE.map((p, i) => (
          <li key={p.name} className="flex items-center gap-3 rounded-xl border border-[var(--k-line)] px-3.5 py-3">
            <Avatar name={p.name} index={i + 1} size={32} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[var(--k-green)]">
                {p.time}, {p.name}
              </p>
              <p className="text-xs text-[var(--k-muted)] truncate">{p.reason}</p>
            </div>
            <Chip tone={p.tone} icon={<p.icon className="w-3.5 h-3.5" aria-hidden="true" />} className="shrink-0">
              {p.flag}
            </Chip>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PatientsUI() {
  return (
    <div className="flex justify-center">
      <div className="w-[220px] rounded-[26px] border border-[var(--k-line)] bg-[var(--k-paper)] p-2.5">
        <div className="rounded-[18px] bg-[var(--k-surface)] border border-[var(--k-line)] p-3 space-y-2.5">
          <div className="w-10 h-1 rounded-full bg-[var(--k-line)] mx-auto" aria-hidden="true" />
          <div className="rounded-xl rounded-bl-sm bg-[var(--k-tint)] border border-[var(--k-line)] px-3 py-2 text-xs text-[var(--k-text)] max-w-[85%]">
            Hi, anything this week for a cleaning?
          </div>
          <div className="rounded-xl rounded-br-sm bg-[var(--k-green)] px-3 py-2 text-xs text-white max-w-[85%] ml-auto">
            Thursday 9:30 am with Dr. Rahman. Shall I book it?
          </div>
          <div className="rounded-xl border border-[var(--k-leaf)]/40 bg-[var(--k-leaf)]/10 px-3 py-2.5">
            <p className="text-xs font-semibold text-[var(--k-green)]">Thursday 9:30 am</p>
            <p className="text-xs text-[var(--k-muted)]">Dr. Rahman, Cleaning</p>
            <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[var(--k-leaf-ink)]">
              <CalendarPlus className="w-3 h-3" aria-hidden="true" />
              Add to calendar
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const ROLE_UI: Record<RoleId, () => React.ReactElement> = {
  reception: ReceptionUI,
  manager: ManagerUI,
  clinicians: CliniciansUI,
  patients: PatientsUI,
};

/* ── stat card ──────────────────────────────────────────── */
function StatText({ stat }: { stat: string }) {
  if (stat.includes(" of ")) {
    const [a, b] = stat.split(" of ");
    return (
      <p className="font-display font-bold tracking-[-0.02em] text-[var(--k-green)] whitespace-nowrap">
        <span className="text-4xl md:text-5xl">{a}</span>
        <span className="text-2xl md:text-3xl text-[var(--k-muted)]"> of </span>
        <span className="text-4xl md:text-5xl">{b}</span>
      </p>
    );
  }
  return (
    <p className="font-display font-bold text-4xl md:text-5xl tracking-[-0.02em] text-[var(--k-green)] whitespace-nowrap">
      {stat}
    </p>
  );
}

function StatVisual({ role }: { role: RoleId }) {
  if (role === "reception") {
    return (
      <div className="flex gap-2" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={`w-3.5 h-3.5 rounded-full ${i < 4 ? "bg-[var(--k-leaf)]" : "bg-[var(--k-line)]"}`} />
        ))}
      </div>
    );
  }
  if (role === "manager") {
    return (
      <svg viewBox="0 0 120 32" className="w-full h-8" aria-hidden="true">
        <polyline
          points="0,26 15,22 30,24 45,16 60,18 75,10 90,12 105,6 120,8"
          fill="none"
          stroke="var(--k-green-2)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (role === "clinicians") {
    return (
      <div className="flex flex-wrap gap-1.5" aria-hidden="true">
        <Chip tone="signal" icon={<Flag className="w-3.5 h-3.5" />}>Urgent</Chip>
        <Chip tone="leaf" icon={<Check className="w-3.5 h-3.5" />}>First visit</Chip>
        <Chip tone="saffron" icon={<Clock className="w-3.5 h-3.5" />}>Follow-up</Chip>
      </div>
    );
  }
  return (
    <div aria-hidden="true">
      <div className="h-2 rounded-full bg-[var(--k-tint)] overflow-hidden">
        <div className="h-full w-[22%] rounded-full bg-[var(--k-leaf)]" />
      </div>
      <p className="mt-1.5 text-xs text-[var(--k-muted)]">first reply, seconds</p>
    </div>
  );
}

export function Roles() {
  const reduce = useReducedMotion();
  const [role, setRole] = useState<RoleId>("reception");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = ROLES.find((r) => r.id === role)!;
  const RoleUI = ROLE_UI[role];
  const activeIdx = ROLES.findIndex((r) => r.id === role);

  const select = (i: number, focus = false) => {
    setRole(ROLES[i].id);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (activeIdx + 1) % ROLES.length;
    else if (e.key === "ArrowLeft") next = (activeIdx - 1 + ROLES.length) % ROLES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = ROLES.length - 1;
    if (next < 0) return;
    e.preventDefault();
    select(next, true);
  };

  return (
    <section className="py-24 md:py-32 bg-[var(--k-tint)]" aria-labelledby="koel-roles-title">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <SectionHeading
          id="koel-roles-title"
          title="Built for everyone in the building."
          sub="Reception gets its time back, managers see what is happening, clinicians start the day prepared, and patients get an answer in seconds."
        />

        <div
          role="tablist"
          aria-label="Team roles"
          onKeyDown={onKeyDown}
          className="mt-16 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {ROLES.map((r, i) => {
            const selected = r.id === role;
            return (
              <button
                key={r.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`koel-role-tab-${r.id}`}
                aria-selected={selected}
                aria-controls={`koel-role-panel-${r.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                className={`shrink-0 rounded-full px-5 min-h-[44px] text-sm font-medium border cursor-pointer transition-colors whitespace-nowrap
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]
                  ${
                    selected
                      ? "bg-[var(--k-green)] text-white border-[var(--k-green)]"
                      : "bg-[var(--k-surface)] text-[var(--k-text)] border-[var(--k-line)] hover:border-[var(--k-green)]"
                  }`}
              >
                {r.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={role}
              role="tabpanel"
              id={`koel-role-panel-${role}`}
              aria-labelledby={`koel-role-tab-${role}`}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? {} : { opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid md:grid-cols-[1.9fr_1fr] gap-4"
            >
              <div className="rounded-2xl bg-[var(--k-surface)] border border-[var(--k-line)] p-5 sm:p-6">
                <RoleUI />
              </div>
              <div className="rounded-2xl bg-[var(--k-surface)] border border-[var(--k-line)] p-5 sm:p-6 flex flex-col justify-between gap-5 min-h-[240px]">
                <p className="text-xs font-semibold text-[var(--k-muted)]">{active.statLabel}</p>
                <div>
                  <StatText stat={active.stat} />
                  <p className="mt-2 text-sm leading-[1.55] text-[var(--k-muted)]">
                    {active.statCaption}
                  </p>
                </div>
                <StatVisual role={role} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
