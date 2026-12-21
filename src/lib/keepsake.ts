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

/** Foil by plan type, as in the app (KeepsakeFoilStyle): chapter gold, topical silver, featured rose. */
export type Foil = {
  name: "gold" | "silver" | "rose";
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
  rose: {
    name: "rose",
    stops: ["#8A5A52", "#EFC7BD", "#B07A6E", "#F8DDD5", "#94635A", "#DCAEA2"],
    mark: "#EFC7BD",
    frame: "rgba(248, 221, 213, 0.55)",
    art: ["#3A1A2E", "#7A3A55", "#D99A8A"],
  },
};

export const foilFor = (type: string): Foil =>
  type === "chapter" ? FOILS.gold : type === "topical" ? FOILS.silver : FOILS.rose;

/** "?abc123" or "?c=abc123" → "abc123". */
export const codeFromQuery = (search: string): string | undefined => {
  const q = search.replace(/^\?/, "");
  if (!q) return undefined;
  const named = new URLSearchParams(q).get("c");
  if (named) return named;
  const bare = q.split("&")[0];
  return bare.includes("=") ? undefined : decodeURIComponent(bare);
};
