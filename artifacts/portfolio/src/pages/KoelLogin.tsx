import { useEffect, useState } from "react";
import { KeyRound } from "lucide-react";
import { TopStrip } from "@/components/koel/TopStrip";
import { KoelMark, PrimaryButton, SecondaryButton, useKoelBg } from "@/components/koel/shared";
import { Divider, Field, StatusPanel, emailError } from "@/components/koel/form";

export default function KoelLogin() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);

  useKoelBg();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const validate = emailError;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const err = validate(email);
    setError(err);
    if (!err) setDone(true);
  };

  return (
    <div className="koel-page min-h-screen flex flex-col bg-[var(--k-paper)] text-[var(--k-text)] font-sans">
      <a
        href="#koel-main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[var(--k-green)] focus:text-white focus:text-sm focus:font-medium focus:ring-2 focus:ring-[var(--k-saffron)]"
      >
        Skip to content
      </a>
      <TopStrip />
      <main id="koel-main" tabIndex={-1} className="flex-1 flex items-center justify-center px-5 py-16 outline-none">
        <div className="w-full max-w-[380px]">
          <a
            href="#/concept/koel"
            className="inline-flex items-center min-h-[44px] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]"
            aria-label="Koel, back to overview"
          >
            <KoelMark size={40} />
          </a>
          <h1 className="mt-6 font-display font-bold text-2xl tracking-[-0.02em] text-[var(--k-green)]">
            Sign in to Koel
          </h1>

          <div className="mt-8">
            {done ? (
              <StatusPanel title="Check your inbox.">
                <p>That is what would happen next. Koel is a concept, so no sign-in link was sent.</p>
                <a
                  href="#/concept/koel"
                  className="mt-4 inline-flex items-center min-h-[44px] text-sm font-medium text-[var(--k-leaf-ink)] underline underline-offset-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]"
                >
                  Back to overview
                </a>
              </StatusPanel>
            ) : (
              <>
                <form onSubmit={submit} noValidate>
                  <Field
                    id="koel-login-email"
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
                  <PrimaryButton type="submit" large className="mt-5 w-full">
                    Continue with email
                  </PrimaryButton>
                </form>
                <Divider />
                <SecondaryButton onClick={() => setDone(true)} className="w-full">
                  <KeyRound className="w-4 h-4" aria-hidden="true" />
                  Continue with single sign-on
                </SecondaryButton>
                <p className="mt-7 text-sm text-[var(--k-muted)]">
                  New to Koel?{" "}
                  <a
                    href="#/concept/koel/signup"
                    className="inline-flex items-center min-h-[44px] -my-3 align-middle font-medium text-[var(--k-leaf-ink)] underline underline-offset-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]"
                  >
                    Create an account
                  </a>
                </p>
              </>
            )}
          </div>
        </div>
      </main>
      <footer className="py-8 text-center text-sm text-[var(--k-muted)]">
        Concept project by Muhammad Ahmed
      </footer>
    </div>
  );
}
