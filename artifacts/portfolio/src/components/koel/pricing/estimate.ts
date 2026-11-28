export const ADDONS = [
  { id: "phone", label: "Dedicated phone number", price: 29 },
  { id: "lang", label: "Second language", price: 19 },
  { id: "urgent", label: "After-hours urgent line", price: 39 },
] as const;

export type AddOnId = (typeof ADDONS)[number]["id"];

export interface EstimateInput {
  locations: number;
  conversations: number;
  addOns: AddOnId[];
}

export interface EstimateResult {
  base: number;
  included: number;
  extraConversations: number;
  usage: number;
  addOnLines: { label: string; total: number }[];
  addOnTotal: number;
  total: number;
}

export function estimateCost({ locations, conversations, addOns }: EstimateInput): EstimateResult {
  const base = 149 * locations;
  const included = 500 * locations;
  const extraConversations = Math.max(0, conversations - included);
  const usage = extraConversations * 0.2;
  const addOnLines = ADDONS.filter((a) => addOns.includes(a.id)).map((a) => ({
    label: a.label,
    total: a.price * locations,
  }));
  const addOnTotal = addOnLines.reduce((s, a) => s + a.total, 0);
  return { base, included, extraConversations, usage, addOnLines, addOnTotal, total: base + usage + addOnTotal };
}

export const fmt = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
