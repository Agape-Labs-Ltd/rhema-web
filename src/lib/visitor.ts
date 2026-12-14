/**
 * Who is visiting: a person, or one of Meta's automated link checks.
 *
 * When a link is added to an ad, a post or a bio, Meta loads it straight away
 * from its own machines, posing as ordinary phones and computers (iPhone
 * Safari, Android Chrome, Windows Chrome) with facebook.com as the referrer.
 * Those loads run our JavaScript, so on /get they fire `store_redirect` like a
 * real visitor would.
 *
 * Real people who tap a link inside Instagram, Facebook, Messenger or Threads
 * open it in that app's own browser, which adds the app's name to the user
 * agent. So a visit that says it came from a Meta site but carries no Meta app
 * token is treated as an automated check.
 */

export type InAppBrowser = "instagram" | "facebook" | "messenger" | "threads";

export type VisitorKind = "person" | "meta_check" | "automated";

/** The Meta app whose built-in browser this is, if any. */
export function detectInAppBrowser(ua: string): InAppBrowser | null {
  if (/\bInstagram\b/i.test(ua)) return "instagram";
  if (/\bBarcelona\b/i.test(ua)) return "threads";
  if (/MessengerForiOS|MessengerLite|Orca-Android|FBAN\/Messenger/i.test(ua)) return "messenger";
  if (/FBAN\/|FBAV\/|FB_IAB\/|FBIOS|FB4A/i.test(ua)) return "facebook";
  return null;
}

/** True for a referrer on facebook.com, instagram.com or threads.net (any subdomain). */
export function isMetaReferrer(referrer: string): boolean {
  if (!referrer) return false;
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    return /(^|\.)(facebook\.com|instagram\.com|threads\.net|threads\.com)$/.test(host);
  } catch {
    return false;
  }
}

export function classifyVisitor(input: {
  ua: string;
  referrer: string;
  webdriver: boolean;
}): VisitorKind {
  // Browsers driven by automation say so through navigator.webdriver.
  if (input.webdriver) return "automated";
  if (isMetaReferrer(input.referrer) && !detectInAppBrowser(input.ua)) return "meta_check";
  return "person";
}

/** The same, read from the current page. */
export function currentVisitor() {
  const ua = navigator.userAgent;
  return {
    in_app_browser: detectInAppBrowser(ua),
    visitor_kind: classifyVisitor({
      ua,
      referrer: document.referrer,
      webdriver: navigator.webdriver === true,
    }),
  };
}
