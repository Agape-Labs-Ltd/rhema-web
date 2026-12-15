import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { initAnalytics } from './lib/analytics'

initAnalytics();

// Public pages arrive pre-rendered (scripts/prerender.mjs), so React picks up
// the existing HTML. /get and the 404 fallback arrive empty and render fresh.
const root = document.getElementById("root")!;
if (root.hasChildNodes()) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
