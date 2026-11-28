import { forwardRef, useEffect, useRef, type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";

export type EmailCheck = "empty" | "bad" | null;

export function checkEmail(value: string): EmailCheck {
  const v = value.trim();
  if (!v) return "empty";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : "bad";
}

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string | null;
}

export const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { id, label, error, className = "", ...rest },
  ref,
) {
  const errId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-[var(--k-green)] mb-1.5">
        {label}
      </label>
      <input
        ref={ref}
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? errId : undefined}
        className={`w-full h-12 rounded-xl bg-[var(--k-surface)] border px-4 text-base text-[var(--k-text)]
          placeholder:text-[var(--k-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--k-green)] focus:border-transparent
          ${error ? "border-[var(--k-signal)]" : "border-[var(--k-line)]"}`}
        {...rest}
      />
      {error && (
        <p id={errId} role="alert" className="mt-2 text-sm text-[var(--k-signal)]">
          {error}
        </p>
      )}
    </div>
  );
});

export function emailError(value: string): string | null {
  const res = checkEmail(value);
  if (res === "empty") return "Enter your work email";
  if (res === "bad") return "Enter an email address like name@clinic.com";
  return null;
}

export function Divider() {
  return (
    <div className="flex items-center gap-4 my-6" aria-hidden="true">
      <span className="h-px flex-1 bg-[var(--k-line)]" />
      <span className="text-sm text-[var(--k-muted)]">or</span>
      <span className="h-px flex-1 bg-[var(--k-line)]" />
    </div>
  );
}

export function StatusPanel({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="rounded-xl border border-[var(--k-leaf)]/40 bg-[var(--k-leaf)]/10 p-5 text-left outline-none"
    >
      <p className="flex items-center gap-2 font-display font-bold text-lg tracking-[-0.02em] text-[var(--k-green)]">
        <CheckCircle2 className="w-5 h-5 text-[var(--k-leaf-ink)]" aria-hidden="true" />
        {title}
      </p>
      <div className="mt-2 text-sm leading-[1.55] text-[var(--k-text)]">{children}</div>
    </div>
  );
}
