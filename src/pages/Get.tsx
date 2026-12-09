import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import LandingB from "@/components/landing/LandingB";
import { appStoreUrl, playStoreUrl, type Campaign } from "@/components/landing/data";
import { trackStoreClick, trackStoreRedirect, type Store } from "@/lib/analytics";
import logo from "@/assets/rhema_logo_light.svg";
import "@/components/landing/landing.css";

/**
 * rhema-app.com/get — one link for bios, posts, QR codes and emails.
 *
 * Phones go straight to their store, tagged so installs are credited to the
 * source: /get?c=instagram → campaign `get-instagram` (App Store `ct`,
 * Google Play `utm_campaign`). Desktops and crawlers see the landing page at
 * its download section, so search engines never follow a redirect.
 */

const CRAWLER = /bot|crawl|spider|slurp|lighthouse|headless|preview|facebookexternalhit|embedly/i;

function detectStore(): Store | null {
  const ua = navigator.userAgent;
  if (CRAWLER.test(ua)) return null;
  if (/android/i.test(ua)) return "google_play";
  // iPadOS reports itself as a Mac; touch support gives it away.
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) {
    return "app_store";
  }
  return null;
}

/** `c` (or utm_source) → a short, store-safe campaign name. */
function campaignFrom(params: URLSearchParams): Campaign {
  const raw = params.get("c") ?? params.get("utm_source") ?? "";
  const source = raw
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24);
  return source ? `get-${source}` : "get";
}

const STORE_NAME: Record<Store, string> = { app_store: "the App Store", google_play: "Google Play" };

const Get = () => {
  const [params] = useSearchParams();
  const store = useMemo(detectStore, []);
  const campaign = useMemo(() => campaignFrom(params), [params]);
  const url = store === "app_store" ? appStoreUrl(campaign) : playStoreUrl(campaign);

  useEffect(() => {
    if (!store) {
      document.getElementById("get-the-app")?.scrollIntoView();
      return;
    }
    trackStoreRedirect(store, campaign);
    // replace(): the back button returns to wherever the link was tapped,
    // not to this page (which would redirect again).
    const timer = window.setTimeout(() => window.location.replace(url), 150);
    return () => window.clearTimeout(timer);
  }, [store, campaign, url]);

  if (!store) return <LandingB />;

  return (
    <div className="lb" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <main style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, padding: 32, textAlign: "center" }}>
        <img src={logo} alt="Rhema" className="lb-logo" />
        <p className="lb-display" style={{ fontSize: 28, lineHeight: 1.2, margin: 0 }}>
          Opening {STORE_NAME[store]}…
        </p>
        <a
          className="lb-btn lb-btn-primary"
          href={url}
          onClick={() => trackStoreClick(store, campaign)}
        >
          Tap here if nothing happens
        </a>
        <Link to="/" style={{ color: "var(--muted)", fontSize: 15 }}>
          Learn more about Rhema
        </Link>
      </main>
    </div>
  );
};

export default Get;
