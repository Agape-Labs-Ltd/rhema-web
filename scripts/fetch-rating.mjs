// Build step 1: refresh the App Store rating shown in the hero and in the
// home page's structured data (src/app-store-rating.json) from Apple's public
// lookup API. Ratings are per storefront; we use the UK store, where Agape
// Labs is based. If Apple can't be reached, the committed file is kept so the
// build never fails or shows a made-up number.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const APP_ID = "6750488143";
const STOREFRONT = "gb";
const file = path.resolve(import.meta.dirname, "../src/app-store-rating.json");

try {
  const res = await fetch(`https://itunes.apple.com/lookup?id=${APP_ID}&country=${STOREFRONT}`, {
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const app = (await res.json()).results?.[0];
  const ratingValue = Number(app?.averageUserRating);
  const ratingCount = Number(app?.userRatingCount);
  if (!(ratingCount > 0 && ratingValue >= 1 && ratingValue <= 5)) throw new Error("no rating in response");

  const next = { storefront: STOREFRONT, ratingValue, ratingCount, checked: new Date().toISOString().slice(0, 10) };
  await writeFile(file, JSON.stringify(next, null, 2) + "\n");
  console.log(`fetch-rating: ${ratingValue.toFixed(2)} from ${ratingCount} ratings (${STOREFRONT})`);
} catch (err) {
  const kept = JSON.parse(await readFile(file, "utf8"));
  console.warn(`fetch-rating: kept ${kept.ratingValue} / ${kept.ratingCount} from ${kept.checked} (${err.message})`);
}
