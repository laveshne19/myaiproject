import { site } from "@/lib/site";

export type CategoryKey =
  | "vs-plaud"
  | "vs-neosapien"
  | "alternatives"
  | "professions"
  | "languages"
  | "use-cases"
  | "buying-guides"
  | "plans-pricing"
  | "how-to";

export const categories: Record<CategoryKey, string> = {
  "vs-plaud": "Recolx vs Plaud",
  "vs-neosapien": "Recolx vs NeoSapien",
  alternatives: "Alternatives & Comparisons",
  professions: "For Your Profession",
  languages: "Indian Languages",
  "use-cases": "Use Cases & Guides",
  "buying-guides": "Buying Guides",
  "plans-pricing": "Plans & Pricing",
  "how-to": "How-To & Product",
};

export type BlogTable = { headers: string[]; rows: string[][] };

export type BlogSection = {
  h: string;
  p: string[];
  table?: BlogTable;
};

export interface Post {
  slug: string;
  title: string;
  description: string;
  category: CategoryKey;
  date: string;
  intro: string[];
  sections: BlogSection[];
  faqs: { q: string; a: string }[];
  verdict: string;
  /** Adds the "competitor info is public info" disclaimer */
  competitorNote?: boolean;
}

/** Verified product + market facts — the single source every post composes from. */
export const F = {
  price: `₹${site.price.display}`,
  mrp: `₹${site.price.mrp}`,
  off: `${site.price.discountPercent}%`,
  amazon: site.amazonUrl,
  pro: "₹1,399/month (₹6,899/year)",
  unlimited: "₹2,099/month (₹17,399/year)",
  plaudPro: "₹1,999/month (₹9,900/year)",
  plaudUnlimited: "₹2,999/month",
  languages: "112 languages",
  templates: "71 Pro Templates",
  battery: "30-hour battery",
  engine: "GPT-5.2",
  summary: "a Conclusion, a To-Do list, and Suggestions",
};

export const glanceTable: BlogTable = {
  headers: ["Recolx Tap", "Details"],
  rows: [
    ["Price (Amazon.in)", `${F.price} launch offer — ${F.off} off the ${F.mrp} MRP`],
    ["AI engine", `${F.engine} transcription & summaries via the Recolx app`],
    ["Languages", `${F.languages}, including Hindi and major Indian languages`],
    ["Summary formats", `${F.templates} + structured notes (${F.summary})`],
    ["Battery", F.battery],
    ["Free plan", "Core transcription and summaries included — no subscription required"],
  ],
};

export const pricingTable: BlogTable = {
  headers: ["Plan", "Recolx price", "What you get"],
  rows: [
    ["Device", `${F.price} one-time (MRP ${F.mrp})`, "The recorder + free Starter plan"],
    ["Starter", "Free, included", `${F.engine} transcription, Ask Recolx AI, ${F.templates}, standard monthly limit`],
    ["Pro", F.pro, "Higher monthly limits, custom vocabulary, priority processing"],
    ["Unlimited", F.unlimited, "Unlimited transcription, multi-device sync, priority support"],
  ],
};

export const standardSections: BlogSection[] = [
  {
    h: "Recolx Tap at a glance",
    p: [
      `Recolx Tap is a pocket AI voice recorder sold in India. You record on the device, and the Recolx companion app (paired over Bluetooth) uses ${F.engine} to transcribe the audio and structure it into ${F.summary} — so you read a one-page brief, not an hour of raw transcript.`,
    ],
    table: glanceTable,
  },
  {
    h: "Recolx Tap pricing in India",
    p: [
      `The device is currently ${F.price} on Amazon.in — a ${F.off} discount against the ${F.mrp} MRP — and the Starter AI plan is included free. Paid plans are only for heavy users, and they undercut Plaud's equivalent India tiers by roughly 30% (Recolx Pro ${F.pro} vs Plaud ${F.plaudPro}; Recolx Unlimited ${F.unlimited} vs Plaud ${F.plaudUnlimited}).`,
    ],
    table: pricingTable,
  },
];

export const competitorDisclaimer =
  "Competitor names belong to their respective owners. Competitor pricing and features referenced here are from public listings and coverage as of November 2026 and can change — always confirm current details on the official pages before buying.";

const START = Date.UTC(2026, 8, 1); // 1 Sep 2026
const END = Date.UTC(2026, 10, 28); // 28 Nov 2026

export function dateFor(index: number, total: number): string {
  const t = total <= 1 ? 0 : index / (total - 1);
  const d = new Date(START + t * (END - START));
  return d.toISOString().slice(0, 10);
}

type Entry = Omit<Post, "date"> & { date?: string };

/** Build a category's posts: assigns spread-out dates and appends standard product sections. */
export function build(entries: Entry[], opts?: { skipStandard?: boolean }): Post[] {
  return entries.map((e, i) => ({
    ...e,
    date: e.date ?? dateFor(i, entries.length),
    sections: opts?.skipStandard ? e.sections : [...e.sections, ...standardSections],
  }));
}
