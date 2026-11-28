import { useEffect, useRef, useState } from "react";
import { Check, KeyRound } from "lucide-react";
import { useHashLocation } from "@/hooks/use-hash-location";
import { TopStrip } from "@/components/koel/TopStrip";
import { goToGetStarted } from "@/components/koel/KoelNav";
import { KoelMark, PrimaryButton, SecondaryButton, SlipCard, TokenTag, useKoelBg } from "@/components/koel/shared";
import { Divider, Field, StatusPanel, emailError } from "@/components/koel/form";

const CHECKLIST = [
  "Connect your calendar in a few clicks",
  "Forward your line during the hours you choose",
  "Change or cancel any time during the trial",
];

export default function KoelSignup() {
  const [, navigate] = useHashLocation();
  const [clinic, setClinic] = useState("");
  const [email, setEmail] = useState("");
  const [clinicErr, setClinicErr] = useState<string | null>(null);
  const [emailErr, setEmailErr] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);
  const clinicRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  useKoelBg();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const validateClinic = (v: string) => (v.trim() ? null : "Enter your clinic's name");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const cErr = validateClinic(clinic);
    const eErr = emailError(email);
    setClinicErr(cErr);
    setEmailErr(eErr);
    if (cErr || eErr) {
      (cErr ? clinicRef : emailRef).current?.focus();
      return;
    }
    setDone(true);
  };

  const form = (
    <div className="w-full max-w-[400px]">
      <a
        href="#/concept/koel"
        className="inline-flex items-center min-h-[44px] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]"
        aria-label="Koel, back to overview"
      >
        <KoelMark size={40} />
      </a>
      <h1 className="mt-6 font-display font-bold text-2xl tracking-[-0.02em] text-[var(--k-green)]">
        Create your clinic account
      </h1>

      <div className="mt-8">
        {done ? (
          <StatusPanel title={`You're set, ${clinic.trim()}.`}>
            <p>In a real product your inbox would have a setup link now.</p>
            <a
              href="#/concept/koel"
              className="mt-4 inline-flex items-center min-h-[44px] text-sm font-medium text-[var(--k-leaf-ink)] underline underline-offset-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]"
            >
              Back to overview
            </a>
          </StatusPanel>
        ) : (
          <>
            <form onSubmit={submit} noValidate className="space-y-5">
              <Field
                ref={clinicRef}
                id="koel-signup-clinic"
                label="Clinic name"
                type="text"
                autoComplete="organization"
                required
                value={clinic}
                error={clinicErr}
                onChange={(e) => {
                  setClinic(e.target.value);
                  if (touched) setClinicErr(validateClinic(e.target.value));
                }}
                onBlur={() => {
                  if (touched) setClinicErr(validateClinic(clinic));
                }}
                placeholder="Greenfield Clinic"
              />
              <Field
                ref={emailRef}
                id="koel-signup-email"
                label="Work email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                value={email}
                error={emailErr}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (touched) setEmailErr(emailError(e.target.value));
                }}
                onBlur={() => {
                  if (touched) setEmailErr(emailError(email));
                }}
                placeholder="you@clinic.com"
              />
              <PrimaryButton type="submit" large className="w-full">
                Start free for 14 days
              </PrimaryButton>
            </form>
            <Divider />
            <SecondaryButton onClick={() => setDone(true)} className="w-full">
              <KeyRound className="w-4 h-4" aria-hidden="true" />
              Continue with single sign-on
            </SecondaryButton>
            <p className="mt-7 text-sm text-[var(--k-muted)]">
              Already have an account?{" "}
              <a
                href="#/concept/koel/login"
                className="inline-flex items-center min-h-[44px] -my-3 align-middle font-medium text-[var(--k-leaf-ink)] underline underline-offset-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]"
              >
                Sign in
              </a>
            </p>
            <p className="mt-5 text-xs leading-[1.55] text-[var(--k-muted)]">
              No card needed. This is a concept, so no account is created.
            </p>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="koel-page min-h-screen flex flex-col bg-[var(--k-paper)] text-[var(--k-text)] font-sans">
      <a
        href="#koel-main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[var(--k-green)] focus:text-white focus:text-sm focus:font-medium focus:ring-2 focus:ring-[var(--k-saffron)]"
      >
        Skip to content
      </a>
      <TopStrip />
      <main id="koel-main" tabIndex={-1} className="flex-1 grid lg:grid-cols-2 outline-none">
        {/* left: form */}
        <div className="flex items-center justify-center bg-[var(--k-tint)] px-5 py-16">
          {form}
        </div>

        {/* right: green panel */}
        <div className="relative bg-[var(--k-green)] px-5 sm:px-10 py-16 flex items-center justify-center">
          <button
            type="button"
            onClick={() => goToGetStarted(navigate)}
            className="absolute top-5 right-5 sm:top-7 sm:right-8 inline-flex items-center min-h-[44px] px-2 text-sm font-medium text-[var(--k-on-green)] underline underline-offset-4 decoration-white/30 hover:text-white hover:decoration-white transition-colors cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-saffron)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--k-green)]"
          >
            Book a demo instead
          </button>
          <div className="w-full max-w-[420px] mt-10 lg:mt-0">
            <h2 className="font-display font-bold text-3xl md:text-4xl leading-[1.05] tracking-[-0.02em] text-balance text-white">
              Open tomorrow with the phones already answered.
            </h2>
            <ul className="mt-8 space-y-4">
              {CHECKLIST.map((line) => (
                <li key={line} className="flex items-start gap-3 text-[15px] leading-[1.55] text-[var(--k-on-green)]">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[var(--k-saffron)] grid place-items-center shrink-0">
                    <Check className="w-3 h-3 text-[var(--k-green)]" aria-hidden="true" />
                  </span>
                  {line}
                </li>
              ))}
            </ul>

            <SlipCard className="mt-10 p-5 shadow-[var(--k-shadow)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--k-green)]">Thursday 9:30 am</p>
                  <p className="text-sm text-[var(--k-text)] mt-0.5">Amna K.</p>
                  <p className="text-sm text-[var(--k-muted)]">Cleaning with Dr. Rahman</p>
                </div>
                <TokenTag>Token 14</TokenTag>
              </div>
              <p className="mt-4 pt-3 border-t border-dashed border-[var(--k-line)] text-sm font-medium text-[var(--k-leaf-ink)]">
                Booked by Koel
              </p>
            </SlipCard>
          </div>
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-[var(--k-muted)] bg-[var(--k-paper)]">
        Concept project by Muhammad Ahmed
      </footer>
    </div>
  );
}
