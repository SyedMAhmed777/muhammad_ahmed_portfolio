import {
  Bell,
  Calendar,
  Check,
  CreditCard,
  FileText,
  Globe,
  Mail,
  MessageSquare,
  Phone,
} from "lucide-react";
import { CONNECTIONS } from "./content";

const ICONS = { Calendar, Phone, MessageSquare, Globe, Mail, FileText, CreditCard, Bell } as const;

export function Switchboard() {
  return (
    <section className="pt-24 md:pt-32" aria-labelledby="koel-systems-title">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2
            id="koel-systems-title"
            className="font-display font-bold tracking-[-0.02em] text-balance text-3xl md:text-[2.25rem] lg:text-[3.25rem] leading-[1.05] text-[var(--k-green)]"
          >
            Works with the systems you already run.
          </h2>
          <p className="mt-5 text-base md:text-lg leading-[1.55] text-[var(--k-muted)] max-w-[68ch]">
            Koel connects to your calendar, phone line, patient records and payment tools. A
            question that touches three systems still comes back as one clear answer.
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--k-surface)] border border-[var(--k-line)] px-5 sm:px-6">
          <ul className="grid sm:grid-cols-2">
            {CONNECTIONS.map((c, i) => {
              const Icon = ICONS[c.icon];
              return (
                <li
                  key={c.name}
                  className={`flex items-center gap-3 py-3.5 border-[var(--k-line)] ${
                    i < CONNECTIONS.length - (CONNECTIONS.length % 2 === 0 ? 2 : 1)
                      ? "border-b"
                      : ""
                  } ${i % 2 === 1 ? "sm:border-l sm:pl-4" : "sm:pr-4"}`}
                >
                  <Icon className="w-[18px] h-[18px] text-[var(--k-green)] shrink-0" aria-hidden="true" />
                  <span className="flex-1 text-sm font-medium text-[var(--k-text)]">{c.name}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--k-leaf-ink)]">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Connected
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
