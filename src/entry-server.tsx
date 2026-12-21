import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppProviders, AppRoutes } from "./App";

/** Build-time only: renders one route to HTML for scripts/prerender.mjs. */
export function render(url: string) {
  return renderToString(
    <AppProviders>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </AppProviders>,
  );
}

export { KEEPSAKE_PLANS, coverFor } from "./lib/keepsake";
export { PAGES, NOT_FOUND, KEEPSAKE, KEEPSAKE_PREVIEW, canonicalUrl, homeStructuredData, SITE_URL } from "./seo";
