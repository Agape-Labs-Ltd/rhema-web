import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, type ReactNode } from "react";
import AuroraBackground from "@/components/AuroraBackground";
import Index from "./pages/Index";
import Get from "./pages/Get";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";
import Keepsake from "./pages/Keepsake";
import { canonicalUrl, pageFor } from "./seo";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const setMeta = (selector: string, attr: string, value: string) => {
  document.head.querySelector(selector)?.setAttribute(attr, value);
};

/** Keeps the title, description and canonical right after in-app navigation. */
const PageMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pageFor(pathname);
    document.title = page.title;
    setMeta('meta[name="description"]', "content", page.description);
    setMeta('link[rel="canonical"]', "href", canonicalUrl(page));
    setMeta('meta[property="og:url"]', "content", canonicalUrl(page));
  }, [pathname]);

  return null;
};

/** Every route. Shared by the browser (BrowserRouter) and the build-time prerender (StaticRouter). */
export const AppRoutes = () => (
  <>
    <ScrollToTop />
    <PageMeta />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/get" element={<Get />} />
      {/* The Bible quiz was retired 15 Dec 2026; old links land on the home page. */}
      <Route path="/quiz" element={<Navigate to="/" replace />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/privacy.html" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/terms.html" element={<Terms />} />
      {/* Shared keepsake cards from the app: rhema-app.com/k?<code> is served
          from dist/k.html with a 200, so link previews work. /k/<code> (the
          first format, from the 404 shell) still opens the card. */}
      <Route path="/k" element={<Keepsake />} />
      <Route path="/k/:code" element={<Keepsake />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);

export const AppProviders = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuroraBackground />
      {children}
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => (
  <AppProviders>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </AppProviders>
);

export default App;
