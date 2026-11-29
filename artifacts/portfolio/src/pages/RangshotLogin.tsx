import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { RangshotSheet, SkipLink, RangshotMark } from "@/components/rangshot/shared";
import { TopStrip } from "@/components/rangshot/chrome";
import { Field, GoogleButton, ConceptNote } from "@/components/rangshot/auth";
import { useHashLocation } from "@/hooks/use-hash-location";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--b-accent)] focus-visible:ring-offset-2";

export default function RangshotLogin() {
  const [, navigate] = useHashLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Enter a valid email address.";
    if (!password) errs.password = "Enter your password.";
    setErrors(errs);
    if (!Object.keys(errs).length) setDone(true);
  };

  return (
    <RangshotSheet>
      <SkipLink />
      <header><TopStrip /></header>
      <main id="rangshot-main" tabIndex={-1} className="flex-1 flex items-center justify-center px-5 py-16 outline-none">
        <div className="w-full max-w-[420px]">
          <button type="button" onClick={() => navigate("/concept/rangshot")} className={`mx-auto flex items-center gap-2.5 mb-10 cursor-pointer ${FOCUS}`}>
            <RangshotMark />
            <span className="font-bold text-xl tracking-tight text-[var(--b-ink)]">Rangshot</span>
          </button>

          <div className="rounded-2xl border border-[var(--b-line)] bg-[var(--b-surface)] p-7 sm:p-9">
            <h1 className="font-bold text-2xl tracking-tight text-[var(--b-ink)] text-center">Welcome back</h1>
            <p className="mt-2 text-sm text-[var(--b-muted)] text-center">Log in to your workspace.</p>

            {done ? (
              <div className="mt-7 rounded-xl border border-[var(--b-good)]/40 bg-[var(--b-good-tint)] p-5">
                <p className="flex items-center gap-2 font-semibold text-[var(--b-good-ink)]">
                  <Check className="w-5 h-5" /> Logged in
                </p>
                <p className="mt-2 text-sm text-[var(--b-good-ink)]/90 leading-[1.55]">
                  Well, almost. This is a concept project, so there is no real account to enter.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-7 space-y-4" noValidate>
                <GoogleButton />
                <div className="flex items-center gap-3 text-xs text-[var(--b-muted)]">
                  <span className="h-px flex-1 bg-[var(--b-line)]" /> or <span className="h-px flex-1 bg-[var(--b-line)]" />
                </div>
                <Field label="Work email" type="email" value={email} onChange={setEmail} error={errors.email} placeholder="you@studio.co" autoComplete="email" />
                <Field label="Password" type="password" value={password} onChange={setPassword} error={errors.password} placeholder="Your password" autoComplete="current-password" />
                <button
                  type="submit"
                  className={`w-full h-12 rounded-lg bg-[var(--b-ink)] text-white text-sm font-medium hover:bg-black transition-colors cursor-pointer ${FOCUS}`}
                >
                  Log in
                </button>
                <p className="text-center text-sm">
                  <span className="text-[var(--b-accent)] font-medium cursor-pointer hover:text-[var(--b-accent-2)]">Forgot your password?</span>
                </p>
              </form>
            )}
          </div>

          <p className="mt-6 text-center text-sm text-[var(--b-muted)]">
            New to Rangshot?{" "}
            <button type="button" onClick={() => navigate("/concept/rangshot/signup")} className={`font-medium text-[var(--b-accent)] hover:text-[var(--b-accent-2)] cursor-pointer ${FOCUS}`}>
              Create an account
            </button>
          </p>
          <ConceptNote />
        </div>
      </main>
    </RangshotSheet>
  );
}
