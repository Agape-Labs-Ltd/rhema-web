/**
 * Search and AI-crawler metadata for rhema-app.com.
 *
 * One source of truth for each public page's title, description and canonical
 * URL. `scripts/prerender.mjs` writes these into the static HTML at build time
 * (what crawlers read); `usePageMeta` in App.tsx keeps them in step when the
 * visitor navigates inside the app.
 */

import rating from "./app-store-rating.json";

export const SITE_URL = "https://rhema-app.com";

/** App Store rating (UK storefront), refreshed at build by scripts/fetch-rating.mjs. */
export const APP_STORE_RATING = {
  value: Math.round(rating.ratingValue * 10) / 10,
  count: rating.ratingCount,
};

export const APP_STORE_URL = "https://apps.apple.com/app/id6750488143";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.agape.rhema";

export const SOCIALS = [
  { id: "instagram", name: "Instagram", url: "https://www.instagram.com/rhema_app_/" },
  { id: "tiktok", name: "TikTok", url: "https://www.tiktok.com/@rhema_app" },
  { id: "youtube", name: "YouTube", url: "https://www.youtube.com/@rhema-app" },
] as const;

export type PageMeta = {
  /** Path as served, without a trailing slash ("/" for home). */
  path: string;
  title: string;
  description: string;
  /** Keep the page out of search results (redirect links, error pages). */
  noindex?: boolean;
  /** Canonical path, when it differs from `path`. */
  canonical?: string;
};

export const PAGES: PageMeta[] = [
  {
    path: "/",
    title: "Rhema: Bible Memory & Meditation App",
    description:
      "Memorise Bible verses and meditate on Scripture in a few minutes a day. Guided plans, spaced repetition and a tree that grows as you do. Free on iPhone and Android.",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Rhema",
    description: "How Rhema, by Agape Labs Ltd, collects, uses and protects your information.",
  },
  {
    path: "/terms",
    title: "Terms of Service | Rhema",
    description: "The terms for using the Rhema app and rhema-app.com, from Agape Labs Ltd.",
  },
  {
    path: "/get",
    title: "Get Rhema for iPhone or Android",
    description: "Download Rhema from the App Store or Google Play.",
    noindex: true,
    canonical: "/",
  },
];

export const NOT_FOUND: PageMeta = {
  path: "/404",
  title: "Page not found | Rhema",
  description: "This page doesn't exist. Rhema helps you memorise and meditate on Scripture.",
  noindex: true,
};

/**
 * rhema-app.com/k?<code>: a keepsake card shared from the app. The page is
 * dist/k.html (GitHub Pages ignores the query and answers 200, so link
 * previews work); the card renders client-side. The first format,
 * /k/<code>, lands on the 404 shell and still opens the card.
 */
export const KEEPSAKE: PageMeta = {
  path: "/k",
  title: "A Rhema keepsake",
  description: "A Bible memory plan, finished and hidden in the heart with Rhema.",
  noindex: true,
};

/**
 * Link-preview text for the 404 shell. The only unknown URLs people share are
 * keepsake links, and crawlers don't run JavaScript, so the shell's Open Graph
 * tags speak for a keepsake (the visible title stays "Page not found").
 */
export const KEEPSAKE_PREVIEW = {
  title: "A keepsake from Rhema",
  description:
    "Scripture hidden in the heart: a Bible memory plan finished in Rhema, the app for memorising and meditating on God's Word.",
};

const KEEPSAKE_PATH = /^\/k\/[^/]+$/;

/** Old Google Play listing URLs that serve the same page. */
const ALIASES: Record<string, string> = { "/privacy.html": "/privacy", "/terms.html": "/terms" };

export function pageFor(pathname: string): PageMeta {
  const clean = ALIASES[pathname] ?? (pathname.replace(/\/+$/, "") || "/");
  if (clean === KEEPSAKE.path) return KEEPSAKE;
  if (KEEPSAKE_PATH.test(clean)) return { ...KEEPSAKE, path: clean.toLowerCase() };
  return PAGES.find((p) => p.path === clean) ?? NOT_FOUND;
}

export const canonicalUrl = (page: PageMeta) => SITE_URL + (page.canonical ?? page.path).replace(/^\/$/, "/");

/**
 * Questions shown on the landing page. The same text goes into FAQPage
 * structured data, which must match what's visible on the page.
 */
export const FAQ: { q: string; a: string }[] = [
  {
    q: "What is Rhema?",
    a: "Rhema is a Bible app for memorising Scripture and meditating on it. Each day you follow a short guided plan: meet a verse, practise it with quick games until you know it by heart, then dwell on it in a guided meditation. Rhema brings each verse back for review just as it starts to fade, so it stays with you.",
  },
  {
    q: "Is Rhema free?",
    a: "Yes. Rhema is free to download, and every verse and every plan is free. On the free plan you take one plan day a day. Rhema Pro is an optional subscription for people who want to go further.",
  },
  {
    q: "What does Rhema Pro include?",
    a: "Pro unlocks unlimited plan days, unlimited meditations and premium translations (the New Living Translation and the New King James Version). Each Pro subscription also gives a free year of Pro to someone who can't afford it.",
  },
  {
    q: "How does Rhema help me memorise Bible verses?",
    a: "Rhema uses spaced repetition, the same method language learners use. You learn a verse in small steps (recognising it, rebuilding it from word tiles, typing it from first letters, then saying it from memory) and Rhema schedules reviews at growing intervals, timed for just before you would forget.",
  },
  {
    q: "What is Scripture meditation in Rhema?",
    a: "Biblical meditation means dwelling on a passage slowly and prayerfully rather than reading it once. Rhema pairs every verse you memorise with a guided meditation, so the words move from your memory into your heart. Memory and meditation are one practice in Rhema, not two separate features.",
  },
  {
    q: "Which Bible translations does Rhema have?",
    a: "Free: the Berean Standard Bible (BSB), King James Version (KJV), American Standard Version (ASV) and World English Bible (WEB). With Pro: the New Living Translation (NLT) and New King James Version (NKJV).",
  },
  {
    q: "How long does it take each day?",
    a: "About five minutes. Plans move verse by verse, so a day is one short session you can fit into a morning coffee or a commute.",
  },
  {
    q: "What happens if I miss a day?",
    a: "Nothing bad. Instead of a streak to protect, you grow a tree that you water each time you memorise or meditate. It grows slowly, missing a day does no harm, and it never dies.",
  },
  {
    q: "Which devices does Rhema work on?",
    a: "Rhema is available on iPhone from the App Store and on Android phones from Google Play.",
  },
];

/** JSON-LD for the home page: the organisation, the app and the FAQ. */
export function homeStructuredData() {
  const org = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#org`,
    name: "Agape Labs Ltd",
    url: "https://agapelabs.co.uk",
    email: "team@agapelabs.co.uk",
    sameAs: SOCIALS.map((s) => s.url),
  };
  const app = {
    "@type": "MobileApplication",
    "@id": `${SITE_URL}/#app`,
    name: "Rhema",
    alternateName: "Rhema: Bible Memory & Meditation App",
    url: `${SITE_URL}/`,
    description: PAGES[0].description,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "iOS, Android",
    image: `${SITE_URL}/og-card.jpg`,
    installUrl: [APP_STORE_URL, PLAY_STORE_URL],
    sameAs: [APP_STORE_URL, PLAY_STORE_URL],
    offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: APP_STORE_RATING.value.toFixed(1),
      ratingCount: APP_STORE_RATING.count,
      bestRating: "5",
      worstRating: "1",
    },
    publisher: { "@id": `${SITE_URL}/#org` },
  };
  const site = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#site`,
    name: "Rhema",
    url: `${SITE_URL}/`,
    publisher: { "@id": `${SITE_URL}/#org` },
  };
  const faq = {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: FAQ.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return { "@context": "https://schema.org", "@graph": [org, site, app, faq] };
}
