import posthog from "posthog-js";
import type { Campaign } from "@/components/landing/data";
import { currentVisitor } from "@/lib/visitor";

// Same PostHog project as the Rhema app. This is a public project token
// (it can only send events), the same one shipped inside the app.
const POSTHOG_TOKEN = "phc_ShfSnilaH5mB3KUIr2iN50SLW5sDzvoBzuShRfsM8f0";
const POSTHOG_HOST = "https://us.i.posthog.com";

let started = false;

/**
 * Anonymous, cookieless visit tracking for rhema-app.com.
 *
 * - `cookieless_mode: "always"`: no cookies, no local/session storage, so no
 *   cookie banner. PostHog counts unique visitors with a hash on its servers.
 *   Cookieless mode must also be switched on in the PostHog project settings,
 *   or these events are dropped.
 * - Pageviews (including client-side route changes), page leaves and store
 *   button clicks only. No autocapture, replay, flags or person profiles.
 * - Production builds only, so `npm run dev` sends nothing.
 */
export function initAnalytics() {
  if (started || !import.meta.env.PROD) return;
  started = true;
  posthog.init(POSTHOG_TOKEN, {
    api_host: POSTHOG_HOST,
    defaults: "2026-08-30",
    cookieless_mode: "always",
    person_profiles: "never",
    capture_pageview: "history_change",
    capture_pageleave: true,
    // Pin everything else off so project-level settings meant for the app
    // can't switch on extra capture here.
    autocapture: false,
    capture_dead_clicks: false,
    capture_heatmaps: false,
    capture_performance: false,
    capture_exceptions: false,
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_flags: true,
  });
  // in_app_browser and visitor_kind go on every event, so reports can count
  // Meta's automated link checks apart from people (see lib/visitor.ts).
  posthog.register({ site: "rhema-web", ...currentVisitor() });
}

export type Store = "app_store" | "google_play";

/** A visitor clicked a link to the App Store or Google Play. */
export function trackStoreClick(store: Store, placement: Campaign) {
  if (!started) return;
  posthog.capture("store_cta_clicked", { store, placement });
}

/**
 * A phone on rhema-app.com/get is being sent straight to its store. Sent
 * immediately by beacon so it survives the page unloading.
 */
export function trackStoreRedirect(store: Store, campaign: Campaign) {
  if (!started) return;
  posthog.capture(
    "store_redirect",
    { store, campaign },
    { send_instantly: true, transport: "sendBeacon" },
  );
}
