/**
 * Keepsake cards: rhema-app.com/k/<code>.
 *
 * When someone finishes a plan in Rhema they get a keepsake card. Its back
 * prints rhema-app.com/k/<code> and a QR code, and the share text carries the
 * same link. This page shows that card's front to anyone who opens it.
 *
 * Data comes from the Rhema Supabase RPC `keepsake_public` (migration
 * 20261221170000_keepsake_public.sql in the Rhema repo), which returns only
 * plan facts, the serial and dates: never who finished it.
 */

// Rhema's Supabase project. The publishable key is public by design (the same
// project the app talks to); it can only call what anon is granted.
const SUPABASE_URL = "https://mnpuehkoxgmfgpxnxskl.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_j4hEp9NoCnoUa_ylMgKFaw_6SXZwoPd";

export type PlanType = "chapter" | "topical" | "featured";

export type Keepsake = {
  plan_title: string;
  plan_slug: string;
  plan_type: PlanType;
  serial: number;
  verse_count: number;
  /** UTC dates, "YYYY-MM-DD". */
  started_on: string;
  completed_on: string;
  /** Gold, or silver once over half the verses are a month unrecalled. */
  foil?: "gold" | "silver";
};

/** Codes from claim_plan_keepsake: 6 characters, a–z and 2–9. */
export const isPlausibleCode = (code: string) => /^[a-z0-9]{4,16}$/i.test(code.trim());

/** The card for `code`, or null when there is no such card. Throws on network/server errors. */
export async function fetchKeepsake(code: string, signal?: AbortSignal): Promise<Keepsake | null> {
  if (!isPlausibleCode(code)) return null;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/keepsake_public`, {
    method: "POST",
    headers: { apikey: SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ p_code: code.trim().toLowerCase() }),
    signal,
  });
  if (!res.ok) throw new Error(`keepsake_public ${res.status}`);
  const data = (await res.json()) as Keepsake | null;
  return data && typeof data.plan_title === "string" ? data : null;
}

/** Calendar days from start to finish, both counted (as on the app's card). */
export function daysBetween(startedOn: string, completedOn: string): number {
  const start = Date.parse(`${startedOn}T00:00:00Z`);
  const end = Date.parse(`${completedOn}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(end)) return 1;
  return Math.max(1, Math.round((end - start) / 86_400_000) + 1);
}

export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/**
 * The card's foil, as in the app (KeepsakeFoilStyle): gold, fading to
 * silver when more than half the plan's verses haven't been recalled in
 * over a month. keepsake_public works it out.
 */
export type Foil = {
  name: "gold" | "silver";
  /** Metallic gradient stops, light catching the foil. */
  stops: string[];
  /** "HIDDEN IN THE HEART" and other foil text. */
  mark: string;
  /** Thin inset frame line. */
  frame: string;
  /** Landscape art: deep sky, mid sky, sun. */
  art: [string, string, string];
};

const FOILS: Record<Foil["name"], Foil> = {
  gold: {
    name: "gold",
    stops: ["#7D5F24", "#E9CF8A", "#A98436", "#F6E7B4", "#8F6D2C", "#D9BB6E"],
    mark: "#E9CF8A",
    frame: "rgba(246, 231, 180, 0.55)",
    art: ["#0F3E48", "#1F6F80", "#D9A85A"],
  },
  silver: {
    name: "silver",
    stops: ["#6F7378", "#E6E9EC", "#9AA0A6", "#F7F8F9", "#7D838A", "#CFD3D7"],
    mark: "#E6E9EC",
    frame: "rgba(240, 242, 246, 0.55)",
    art: ["#2B3550", "#5A6A8E", "#B9C2D6"],
  },
};

export const foilFor = (foil?: string): Foil => (foil === "silver" ? FOILS.silver : FOILS.gold);

/**
 * A plan with no bundled art: the app's plum or rose topic tone (Plans
 * tab), picked by slug exactly as keepsakeToneFor does in the app.
 */
export const toneFor = (slug: string): string => {
  const tones = [
    ["#6E3A70", "#3B2140"],
    ["#8A4A5E", "#46243A"],
  ];
  let sum = 0;
  for (let i = 0; i < slug.length; i++) sum += slug.charCodeAt(i);
  const [a, b] = tones[sum % tones.length];
  return `linear-gradient(160deg, ${a} 0%, ${b} 100%)`;
};

/** "?abc123" or "?c=abc123" → "abc123". */
export const codeFromQuery = (search: string): string | undefined => {
  const q = search.replace(/^\?/, "");
  if (!q) return undefined;
  const named = new URLSearchParams(q).get("c");
  if (named) return named;
  const bare = q.split("&")[0];
  return bare.includes("=") ? undefined : decodeURIComponent(bare);
};

/**
 * Every plan, for its keepsake page (dist/k/<slug>.html, written at build so
 * link previews carry the plan's title and art). From the plan table on
 * 21 Dec 2026; a plan added later still opens from the 404 shell, with the
 * generic preview, until it is listed here.
 */
export const KEEPSAKE_PLANS: { slug: string; title: string }[] = [
  { slug: "gospels-with-jesus", title: "A Walk through the Gospels with Jesus" },
  { slug: "anxiety", title: "Anxiety" },
  { slug: "starter-plan", title: "Starter Plan" },
  { slug: "romans-8", title: "Romans 8" },
  { slug: "fear", title: "Fear" },
  { slug: "romans-6", title: "Romans 6" },
  { slug: "psalms-with-david", title: "A Walk through the Psalms with David" },
  { slug: "spiritual-warfare", title: "Spiritual Warfare" },
  { slug: "depression", title: "Depression" },
  { slug: "1-corinthians-13", title: "1 Corinthians 13" },
  { slug: "doubt", title: "Doubt" },
  { slug: "john-15", title: "John 15" },
  { slug: "in-the-beginning", title: "In the Beginning" },
  { slug: "temptation", title: "Temptation" },
  { slug: "psalm-23", title: "Psalm 23" },
  { slug: "identity-in-christ", title: "My Identity in Christ" },
  { slug: "psalm-1", title: "Psalm 1" },
  { slug: "psalm-19", title: "Psalm 19" },
  { slug: "starter-peace-in-the-storm", title: "Peace in the Storm" },
  { slug: "starter-gods-love", title: "God’s Love" },
  { slug: "starter-knowing-jesus", title: "Knowing Jesus" },
  { slug: "starter-teach-us-to-pray", title: "Teach us to Pray" },
  { slug: "starter-trusting-gods-promises", title: "Trusting God’s Promises" },
];

/**
 * The app's bundled cover art (public/plan-covers/<slug>.jpg, 1200×675) and
 * where each subject sits across the width, as a CSS object-position: the
 * app's PlanCover crop anchors (-1..1) mapped to 0..100%.
 */
const COVER_ANCHORS: Record<string, number> = {
  "spiritual-warfare": -0.9,
  "in-the-beginning": -0.3,
  "psalms-with-david": -0.36,
  "gospels-with-jesus": -0.1,
  "identity-in-christ": -0.04,
  "starter-teach-us-to-pray": -0.6,
  "starter-gods-love": 0,
  "starter-knowing-jesus": 0.02,
  "starter-peace-in-the-storm": -0.02,
  "starter-trusting-gods-promises": 0.04,
};

export const coverFor = (slug: string): { src: string; position: string } | null => {
  const anchor = COVER_ANCHORS[slug];
  if (anchor === undefined) return null;
  return { src: `/plan-covers/${slug}.jpg`, position: `${((anchor + 1) / 2) * 100}% 50%` };
};
