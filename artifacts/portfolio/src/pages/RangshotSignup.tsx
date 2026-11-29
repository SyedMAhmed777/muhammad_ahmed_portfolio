import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { RangshotSheet, SkipLink } from "@/components/rangshot/shared";
import { TopStrip } from "@/components/rangshot/chrome";
import { AuthShell, Field, GoogleButton, ConceptNote } from "@/components/rangshot/auth";
import { useHashLocation } from "@/hooks/use-hash-location";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--b-accent)] focus-visible:ring-offset-2";

export default function RangshotSignup() {
  const [, navigate] = useHashLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Enter a valid email address.";
    if (password.length < 8) errs.password = "Use at least 8 characters.";
    setErrors(errs);
    if (!Object.keys(errs).length) setDone(true);
  };

  return (
    <RangshotSheet>
      <SkipLink />
      <header><TopStrip /></header>
      <main id="rangshot-main" tabIndex={-1} className="flex-1 flex flex-col outline-none">
        <AuthShell
          title="Create your workspace"
          sub="25 free credits, every feature unlocked. No card required."
          asideTitle="Your brand kit, your agent, your render pipeline. One account."
          asidePoints={[
            "Templates, workflows and publishing in one place",
            "Connect Claude, ChatGPT or Cursor in a minute",
            "Invite your team and split work by client",
          ]}
          footer={<ConceptNote />}
        >
          {done ? (
            <div className="rounded-xl border border-[var(--b-good)]/40 bg-[var(--b-good-tint)] p-5">
              <p className="flex items-center gap-2 font-semibold text-[var(--b-good-ink)]">
                <Check className="w-5 h-5" /> Workspace created
              </p>
              <p className="mt-2 text-sm text-[var(--b-good-ink)]/90 leading-[1.55]">
                Well, it would be. This is a concept project, so nothing was sent anywhere.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4" noValidate>
              <GoogleButton />
              <div className="flex items-center gap-3 text-xs text-[var(--b-muted)]">
                <span className="h-px flex-1 bg-[var(--b-line)]" /> or with email <span className="h-px flex-1 bg-[var(--b-line)]" />
              </div>
              <Field label="Your name" value={name} onChange={setName} error={errors.name} placeholder="Mina Rahman" autoComplete="name" />
              <Field label="Work email" type="email" value={email} onChange={setEmail} error={errors.email} placeholder="you@studio.co" autoComplete="email" />
              <Field label="Password" type="password" value={password} onChange={setPassword} error={errors.password} placeholder="8+ characters" autoComplete="new-password" />
              <button
                type="submit"
                className={`w-full h-12 rounded-lg bg-[var(--b-ink)] text-white text-sm font-medium hover:bg-black transition-colors cursor-pointer ${FOCUS}`}
              >
                Create account
              </button>
              <p className="text-xs text-[var(--b-muted)]">
                By creating an account you agree to the fictional terms of this concept.
              </p>
            </form>
          )}
          <p className="mt-6 text-sm text-[var(--b-muted)]">
            Already have a workspace?{" "}
            <button type="button" onClick={() => navigate("/concept/rangshot/login")} className={`font-medium text-[var(--b-accent)] hover:text-[var(--b-accent-2)] cursor-pointer ${FOCUS}`}>
              Log in
            </button>
          </p>
        </AuthShell>
      </main>
    </RangshotSheet>
  );
}
