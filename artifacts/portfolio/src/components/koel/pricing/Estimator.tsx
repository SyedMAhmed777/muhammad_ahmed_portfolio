import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { SlipPanel } from "../shared";
import { ADDONS, estimateCost, fmt, type AddOnId } from "./estimate";

const btn =
  "w-11 h-11 inline-flex items-center justify-center rounded-full border border-[var(--k-line)] text-[var(--k-green)] bg-[var(--k-surface)] cursor-pointer transition-colors hover:bg-[var(--k-tint)] active:scale-95 disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-green)]";

export function Estimator() {
  const [locations, setLocations] = useState(1);
  const [conversations, setConversations] = useState(800);
  const [addOns, setAddOns] = useState<AddOnId[]>([]);

  const toggleAddOn = (id: AddOnId) =>
    setAddOns((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));

  const r = estimateCost({ locations, conversations, addOns });

  return (
    <div className="mt-16 rounded-2xl bg-[var(--k-surface)] border border-[var(--k-line)] overflow-hidden">
      <div className="grid md:grid-cols-2">
        {/* controls */}
        <div className="p-6 sm:p-8 space-y-9">
          <div>
            <span className="block text-sm font-semibold text-[var(--k-green)]" id="koel-loc-label">
              Locations
            </span>
            <div className="mt-3 flex items-center gap-4" role="group" aria-labelledby="koel-loc-label">
              <button
                type="button"
                className={btn}
                onClick={() => setLocations((v) => Math.max(1, v - 1))}
                disabled={locations <= 1}
                aria-label="Fewer locations"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span aria-live="polite" className="w-10 text-center font-display font-bold text-2xl text-[var(--k-green)] tabular-nums">
                {locations}
              </span>
              <button
                type="button"
                className={btn}
                onClick={() => setLocations((v) => Math.min(10, v + 1))}
                disabled={locations >= 10}
                aria-label="More locations"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="koel-conv" className="block text-sm font-semibold text-[var(--k-green)]">
              Conversations per month
            </label>
            <output htmlFor="koel-conv" className="mt-1.5 block font-display font-bold text-2xl text-[var(--k-green)] tabular-nums">
              {conversations.toLocaleString("en-US")}
            </output>
            <input
              id="koel-conv"
              type="range"
              min={100}
              max={5000}
              step={100}
              value={conversations}
              onChange={(e) => setConversations(Number(e.target.value))}
              className="mt-3 w-full h-11 cursor-pointer"
            />
            <div className="flex justify-between text-xs text-[var(--k-muted)]">
              <span>100</span>
              <span>5,000</span>
            </div>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-[var(--k-green)] mb-3">Add-ons</legend>
            <ul className="space-y-1">
              {ADDONS.map((a) => (
                <li key={a.id}>
                  <label
                    htmlFor={`koel-addon-${a.id}`}
                    className="flex items-center gap-3 rounded-lg px-2 py-2.5 min-h-[44px] cursor-pointer hover:bg-[var(--k-tint)]/60 transition-colors"
                  >
                    <input
                      id={`koel-addon-${a.id}`}
                      type="checkbox"
                      checked={addOns.includes(a.id)}
                      onChange={() => toggleAddOn(a.id)}
                      className="shrink-0"
                    />
                    <span className="text-sm text-[var(--k-text)]">
                      {a.label}, ${a.price} per location
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        </div>

        {/* slip summary */}
        <div className="bg-[var(--k-paper)] border-t md:border-t-0 md:border-l border-[var(--k-line)] p-4 sm:p-6 flex">
          <SlipPanel light className="flex-1 flex flex-col p-6">
            <p className="text-xs font-semibold text-[var(--k-muted)] mb-5">Your estimate</p>
            <dl className="space-y-3.5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--k-text)]">Clinic plan x {locations}</dt>
                <dd className="font-medium text-[var(--k-green)] tabular-nums">{fmt.format(r.base)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--k-text)]">
                  Extra conversations ({r.extraConversations.toLocaleString("en-US")})
                </dt>
                <dd className="font-medium text-[var(--k-green)] tabular-nums">{fmt.format(r.usage)}</dd>
              </div>
              <div className="flex justify-between gap-4 -mt-1">
                <dt className="text-xs text-[var(--k-muted)]">{r.included.toLocaleString("en-US")} included</dt>
                <dd />
              </div>
              {r.addOnLines.map((a) => (
                <div key={a.label} className="flex justify-between gap-4">
                  <dt className="text-[var(--k-text)]">{a.label}</dt>
                  <dd className="font-medium text-[var(--k-green)] tabular-nums">{fmt.format(a.total)}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto pt-8">
              <div className="mb-5 border-t border-dashed border-[var(--k-line)]" aria-hidden="true" />
              <div className="flex justify-between items-baseline gap-4" aria-live="polite">
                <span className="text-sm font-semibold text-[var(--k-green)]">Estimated total per month</span>
                <span className="font-display font-bold text-3xl tracking-[-0.02em] text-[var(--k-green)] tabular-nums">
                  {fmt.format(r.total)}
                </span>
              </div>
              <p className="mt-5 text-xs text-[var(--k-muted)]">Estimate only. Sample prices for a concept project.</p>
            </div>
          </SlipPanel>
        </div>
      </div>
    </div>
  );
}
