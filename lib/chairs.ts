import fs from "node:fs";
import path from "node:path";

/** Mirrors .claude/skills/add-chair/chair-schema.json */
export type Tier = "premium" | "upper-mid" | "mid" | "budget";
export type Range = { min: number | null; max: number | null };
export type LinkStatus = "ok" | "broken" | "out-of-stock" | "unchecked";

export interface Chair {
  slug: string;
  brand: string;
  model: string;
  tier: Tier;
  type: "office" | "gaming" | "kneeling" | "saddle" | "stool";
  specs: {
    seatHeightCm?: Range;
    seatDepthCm?: Range & { adjustable?: boolean | null };
    seatWidthCm?: number | null;
    backrestHeightCm?: number | null;
    armrests?: string | null;
    lumbar?: string | null;
    headrest?: boolean | null;
    recline?: { maxDegrees?: number | null; tiltLock?: boolean | null };
    seatMaterial?: string | null;
    backMaterial?: string | null;
    maxWeightKg?: number | null;
    recommendedUserHeightCm?: Range;
    warrantyYears?: number | null;
    certifications?: string[];
  };
  notes?: Record<string, string | number>;
  measured: null | {
    date: string;
    seatHeightCm?: Range;
    seatDepthCm?: Range;
    armrestHeightCm?: Range;
    notes?: string;
  };
  prices: { store: string; amount: number | null; currency: string; checkedAt: string }[];
  affiliateLinks: {
    program: string;
    store?: string;
    url: string;
    addedAt: string;
    lastChecked?: string;
    status?: LinkStatus;
  }[];
  images: { src: string; alt: string; own: boolean }[];
  sources: string[];
  todo: string[];
  lastVerified: string;
}

const DIR = path.join(process.cwd(), "data", "chairs");

export function getAllChairs(): Chair[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Chair)
    .sort((a, b) => a.model.localeCompare(b.model));
}

/** Throws at build time if content references a chair that has no data file. */
export function getChair(slug: string): Chair {
  const file = path.join(DIR, `${slug}.json`);
  if (!fs.existsSync(file)) throw new Error(`No chair data file: data/chairs/${slug}.json`);
  return JSON.parse(fs.readFileSync(file, "utf8")) as Chair;
}

export const chairName = (c: Chair) => `${c.brand} ${c.model}`;

/** The lowest dated price we have, or null. */
export function bestPrice(c: Chair) {
  const known = c.prices.filter((p) => p.amount !== null);
  if (!known.length) return null;
  return known.reduce((a, b) => ((a.amount ?? Infinity) <= (b.amount ?? Infinity) ? a : b));
}

/** The link the AffiliateButton should use: first one not broken. */
export function primaryLink(c: Chair) {
  return c.affiliateLinks.find((l) => l.status !== "broken") ?? null;
}

const n1 = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1));
export function fmtRange(r: Range | undefined, unit: string): string | null {
  if (!r || (r.min === null && r.max === null)) return null;
  if (r.min !== null && r.max !== null) return r.min === r.max ? `${n1(r.min)} ${unit}` : `${n1(r.min)}–${n1(r.max)} ${unit}`;
  return r.max !== null ? `up to ${n1(r.max)} ${unit}` : `from ${n1(r.min as number)} ${unit}`;
}
export function fmtNum(v: number | null | undefined, unit: string): string | null {
  return v === null || v === undefined ? null : `${n1(v)} ${unit}`;
}

const LUMBAR: Record<string, string> = {
  none: "None",
  fixed: "Fixed",
  "adjustable-height": "Height-adjustable",
  "adjustable-depth": "Depth-adjustable",
  "adjustable-height-depth": "Height- and depth-adjustable",
  dynamic: "Self-adjusting",
};
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).replace("-", " ");

/** Spec rows shared by SpecTable and CompareTable. */
export function specRows(c: Chair) {
  const s = c.specs;
  const m = c.measured;
  return [
    { label: "Seat height", claimed: fmtRange(s.seatHeightCm, "cm"), measured: fmtRange(m?.seatHeightCm, "cm") },
    {
      label: "Seat depth",
      claimed:
        fmtRange(s.seatDepthCm, "cm") === null
          ? null
          : `${fmtRange(s.seatDepthCm, "cm")}${s.seatDepthCm?.adjustable === false ? " (fixed)" : s.seatDepthCm?.adjustable ? " (adjustable)" : ""}`,
      measured: fmtRange(m?.seatDepthCm, "cm"),
    },
    { label: "Seat width", claimed: fmtNum(s.seatWidthCm, "cm"), measured: null },
    { label: "Backrest height", claimed: fmtNum(s.backrestHeightCm, "cm"), measured: null },
    { label: "Armrests", claimed: s.armrests ?? null, measured: null },
    { label: "Lumbar support", claimed: s.lumbar ? LUMBAR[s.lumbar] ?? s.lumbar : null, measured: null },
    { label: "Headrest", claimed: s.headrest === null || s.headrest === undefined ? null : s.headrest ? "Yes" : "No", measured: null },
    { label: "Max recline", claimed: fmtNum(s.recline?.maxDegrees, "°"), measured: null },
    {
      label: "Seat / back",
      claimed: s.seatMaterial && s.backMaterial ? `${cap(s.seatMaterial)} / ${cap(s.backMaterial)}` : null,
      measured: null,
    },
    { label: "Max user weight", claimed: fmtNum(s.maxWeightKg, "kg"), measured: null },
    { label: "Recommended user height", claimed: fmtRange(s.recommendedUserHeightCm, "cm"), measured: null },
    { label: "Warranty", claimed: s.warrantyYears === null || s.warrantyYears === undefined ? null : `${s.warrantyYears} years`, measured: null },
  ];
}
