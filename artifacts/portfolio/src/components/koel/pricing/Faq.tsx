import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "What counts as a conversation?",
    a: "One patient enquiry from first message to resolution, on any channel. A booking that takes six texts is one conversation.",
  },
  {
    q: "Can we keep our current phone number?",
    a: "Yes. You forward your existing line to Koel, during set hours or all day. Patients dial the same number.",
  },
  {
    q: "Does Koel give medical advice?",
    a: "No. Clinical questions are passed to your staff with the full conversation attached.",
  },
  {
    q: "What happens if we go over 500 conversations?",
    a: "Nothing stops. Extra conversations are billed at $0.20 each at the end of the month.",
  },
  {
    q: "Is this a real product?",
    a: "No. Koel is a concept designed and built by Muhammad Ahmed as a portfolio project.",
  },
];

export function Faq() {
  return (
    <section className="mt-24 md:mt-32 pt-16 border-t border-[var(--k-line)]" aria-labelledby="koel-faq-title">
      <h2
        id="koel-faq-title"
        className="font-display font-bold text-4xl leading-[1.05] tracking-[-0.02em] text-balance text-[var(--k-green)]"
      >
        Questions clinics ask
      </h2>
      <div className="mt-16 max-w-3xl">
        {FAQS.map((f) => (
          <details key={f.q} className="group border-b border-[var(--k-line)]">
            <summary className="flex items-center justify-between gap-4 min-h-[44px] py-4 cursor-pointer text-left text-base font-semibold text-[var(--k-green)] list-none [&::-webkit-details-marker]:hidden rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]">
              {f.q}
              <ChevronDown
                className="w-4 h-4 shrink-0 text-[var(--k-muted)] transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="pb-5 text-[15px] leading-[1.55] text-[var(--k-text)] max-w-[60ch]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
