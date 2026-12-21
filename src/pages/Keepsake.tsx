import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import KeepsakeCard from "@/components/keepsake/KeepsakeCard";
import StoreButtons from "@/components/landing/StoreButtons";
import { codeFromQuery, daysBetween, fetchKeepsake, foilFor, plural, type Keepsake as Card } from "@/lib/keepsake";
import { SITE_URL } from "@/seo";
import logo from "@/assets/rhema_logo_light.svg";
import "@/components/landing/landing.css";
import "@/components/keepsake/keepsake.css";

type State =
  | { status: "loading" }
  | { status: "found"; card: Card }
  | { status: "missing" }
  | { status: "error" };

const setMeta = (selector: string, value: string) =>
  document.head.querySelector(selector)?.setAttribute("content", value);

/**
 * rhema-app.com/k?<code>: the public page for a shared keepsake card
 * (also opened as /k/<code>, the first link format, and /k#<code>).
 * Shows the card's front and the plan's facts, never who finished it.
 */
const Keepsake = () => {
  const params = useParams();
  const { search, hash } = useLocation();
  // /k/<slug>?<code> (shared from the app), /k?<code> (printed on the card),
  // or /k/<code> (the first format).
  const fromQuery = codeFromQuery(search) ?? (hash.replace(/^#/, "") || undefined);
  const code = fromQuery ?? params.code ?? "";
  const [state, setState] = useState<State>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    setState({ status: "loading" });
    fetchKeepsake(code, ctrl.signal)
      .then((card) => setState(card ? { status: "found", card } : { status: "missing" }))
      .catch(() => {
        if (!ctrl.signal.aborted) setState({ status: "error" });
      });
    return () => ctrl.abort();
  }, [code, attempt]);

  // Title and preview text for this card, for browsers and any link preview
  // that runs JavaScript. (Crawlers that don't get the 404 shell's tags.)
  useEffect(() => {
    if (state.status !== "found") {
      document.title = state.status === "missing" ? "Keepsake not found | Rhema" : "A Rhema keepsake";
      return;
    }
    const { card } = state;
    const title = `No. ${card.serial} to finish ${card.plan_title} | Rhema`;
    const description = `${card.plan_title}: ${plural(card.verse_count, "verse")} hidden in the heart in ${plural(
      daysBetween(card.started_on, card.completed_on),
      "day",
    )} with Rhema.`;
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[property="og:url"]', `${SITE_URL}/k?${code.toLowerCase()}`);
  }, [state, code]);

  return (
    <div className="lb ks-page">
      <header className="ks-top">
        <Link to="/" aria-label="Rhema home">
          <img src={logo} alt="Rhema" className="lb-logo" />
        </Link>
      </header>

      <main className="ks-main">
        {state.status === "loading" && <div className="ks-card-skeleton" aria-label="Loading the keepsake" />}

        {state.status === "found" && <Found card={state.card} />}

        {state.status === "missing" && (
          <section className="ks-empty">
            <h1 className="lb-display ks-empty-title">We couldn’t find this keepsake</h1>
            <p className="lb-lede">
              The link may be mistyped, or the card may no longer be shared. Rhema helps you hide God’s Word in your
              heart, one verse at a time.
            </p>
            <Link to="/" className="lb-btn lb-btn-primary">
              Discover Rhema
            </Link>
          </section>
        )}

        {state.status === "error" && (
          <section className="ks-empty">
            <h1 className="lb-display ks-empty-title">This keepsake didn’t load</h1>
            <p className="lb-lede">Check your connection and try again.</p>
            <div className="ks-actions">
              <button type="button" className="lb-btn lb-btn-primary" onClick={() => setAttempt((n) => n + 1)}>
                Try again
              </button>
              <Link to="/" className="lb-btn lb-btn-white ks-outline">
                Go to Rhema
              </Link>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

const Found = ({ card }: { card: Card }) => {
  const foil = foilFor(card.plan_type);
  const days = daysBetween(card.started_on, card.completed_on);
  return (
    <>
      <KeepsakeCard title={card.plan_title} verseCount={card.verse_count} foil={foil} slug={card.plan_slug} />
      <section className="ks-facts">
        <p className="lb-label">A Rhema keepsake</p>
        <h2 className="lb-display ks-serial">
          No. {card.serial} to finish {card.plan_title}
        </h2>
        <p className="ks-stats">
          {plural(card.verse_count, "verse")} · {plural(days, "day")}
        </p>
        <p className="lb-lede ks-pitch">
          Rhema helps you memorise Scripture and meditate on it in a few minutes a day. Start a plan of your own.
        </p>
        <StoreButtons placement="keepsake" />
        <Link to="/" className="ks-more">
          Learn more about Rhema
        </Link>
      </section>
    </>
  );
};

export default Keepsake;
