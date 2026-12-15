import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Crown, Menu, X } from "lucide-react";
import logo from "@/assets/rhema_logo_light.svg";
import logoDark from "@/assets/landing/rhema-logo-dark.svg";
import foyer from "@/assets/landing/foyer.jpg";
import psalms from "@/assets/landing/psalms-with-david.jpg";
import treeStages from "@/assets/landing/tree-stages.jpg";
import StoreButtons from "./StoreButtons";
import TryVerse from "./TryVerse";
import HowADay from "./HowADay";
import StarterPlans from "./StarterPlans";
import TreePlatter from "./TreePlatter";
import Faq from "./Faq";
import Socials from "./Socials";
import { APP_STORE_RATING } from "@/seo";
import "./landing.css";

const STARS = Array.from({ length: 5 });

const SECTIONS = [
  { href: "#how", label: "How it works" },
  { href: "#plans", label: "Plans" },
  { href: "#tree", label: "Your tree" },
  { href: "#pro", label: "Pro" },
];

/** Desktop: section links + social icons. Phones: both fold into a menu. */
const Nav = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="lb-nav">
      <div className="lb-wrap lb-nav-row">
        <Link to="/" aria-label="Rhema home">
          <img src={logo} alt="Rhema" className="lb-logo" />
        </Link>
        <nav aria-label="Main" className="lb-nav-links">
          {SECTIONS.map((s) => (
            <a key={s.href} href={s.href}>
              {s.label}
            </a>
          ))}
        </nav>
        <Socials className="lb-nav-socials" />
        <button
          type="button"
          className="lb-burger"
          aria-expanded={open}
          aria-controls="lb-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>
      <div id="lb-menu" className="lb-menu" hidden={!open}>
        <nav aria-label="Menu" className="lb-wrap lb-menu-links">
          {SECTIONS.map((s) => (
            <a key={s.href} href={s.href} onClick={() => setOpen(false)}>
              {s.label}
            </a>
          ))}
        </nav>
        <Socials className="lb-wrap lb-menu-socials" size={22} />
      </div>
    </header>
  );
};

const Hero = () => (
  <section id="top" className="lb-wrap lb-hero">
    <div className="lb-hero-copy">
      <p className="lb-label lb-hero-eyebrow lb-rise lb-r1">Memorise and meditate on Scripture</p>
      <h1 className="lb-display lb-hero-title lb-rise lb-r2">Hide God’s word in your heart.</h1>
    </div>

    <p className="lb-hero-sub lb-rise lb-r3">
      A few minutes a day. Rhema chooses verses for where you are, helps you learn them by heart, and brings each
      one back just as it starts to fade.
    </p>

    <div className="lb-hero-actions lb-rise lb-r4">
      <StoreButtons placement="hero" />
      <div className="lb-proof">
        <span className="lb-rating">
          <b className="lb-display">{APP_STORE_RATING.value.toFixed(1)}</b>
          <span className="lb-stars" role="img" aria-label={`Rated ${APP_STORE_RATING.value.toFixed(1)} out of 5`}>
            {STARS.map((_, i) => (
              <svg key={i} aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
              </svg>
            ))}
          </span>
          <span>
            <span className="lb-on-the">on the </span>App Store
          </span>
        </span>
        <span>Free to download</span>
      </div>
    </div>

    <div className="lb-art lb-hero-art">
      <img src={foyer} alt="" />
      <div className="lb-scrim" />
      <div className="lb-over lb-hero-verse">
        <p className="lb-label lb-label-art">Matthew 4:4</p>
        <p className="lb-scripture">
          “Man shall not live by bread alone, but by every word that proceeds from the mouth of God.”
        </p>
      </div>
      <div className="lb-over">
        <TryVerse />
      </div>
    </div>
  </section>
);

const Facts = () => (
  <section className="lb-strip" aria-label="Rhema at a glance">
    <div className="lb-wrap lb-facts">
      <div className="lb-fact">
        <b className="lb-display">5 min</b>
        <span>a day is enough</span>
      </div>
      <div className="lb-fact">
        <b className="lb-display">21</b>
        <span>guided plans to walk through</span>
      </div>
      <div className="lb-fact">
        <b className="lb-display">Free</b>
        <span>every verse, every plan, always</span>
      </div>
      <div className="lb-fact">
        <b className="lb-display">For life</b>
        <span>reviews arrive just before you’d forget</span>
      </div>
    </div>
  </section>
);

const Tree = () => (
  <section id="tree" className="lb-tree">
    <div className="lb-wrap lb-tree-row">
      <div className="lb-tree-copy">
        <p className="lb-eyebrow">
          <span className="lb-tag lb-tag-ink">NEW</span>
          <span className="lb-label lb-label-sage">A tree of your own</span>
        </p>
        <h2 className="lb-display lb-h2">Grow as you grow.</h2>
        <p className="lb-lede">
          Each time you memorise or meditate, you water a tree of your own. It grows slowly, missing a day does
          no harm, and it never dies. No streak to protect, just a quiet picture of what’s growing in you.
        </p>
        <div className="lb-stages">
          <img
            src={treeStages}
            alt="A ginseng plant in four stages, from a seed in a pot to a plant bearing red berries"
            loading="lazy"
          />
        </div>
      </div>
      <div className="lb-tree-stage">
        <TreePlatter />
      </div>
    </div>
  </section>
);

const PRO_ROWS = [
  "Unlimited plan days",
  "Unlimited meditations",
  "Premium translations",
  "Gives someone who can’t pay a free year",
];

const Pro = () => (
  <section id="pro" className="lb-wrap lb-pro-wrap">
    <div className="lb-card lb-pro">
      <div className="lb-pro-copy">
        <span className="lb-tag lb-tag-pro">
          <Crown size={14} aria-hidden="true" />
          Rhema Pro
        </span>
        <h2 className="lb-display lb-pro-t">Every verse free. Pro goes deeper.</h2>
        <p className="lb-lede">Scripture and plans are never behind a paywall. Free, you take one plan day a day.</p>
      </div>
      <ul className="lb-pro-list">
        {PRO_ROWS.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </div>
  </section>
);

const Closing = () => (
  <section id="get-the-app" className="lb-art lb-closing">
    <img src={psalms} alt="" loading="lazy" />
    <div className="lb-closing-scrim" />
    <div className="lb-over lb-wrap lb-closing-row">
      <p className="lb-label lb-label-art">Psalm 119:97</p>
      <p className="lb-scripture lb-closing-verse">“Oh, how I love Your law! All day long it is my meditation.”</p>
      <StoreButtons tone="light" placement="closing" />
    </div>
  </section>
);

const Footer = () => (
  <footer className="lb-footer">
    <div className="lb-wrap lb-footer-inner">
      <div className="lb-footer-brand">
        <img src={logoDark} alt="Rhema" className="lb-logo" />
        <p>Memorise Scripture and meditate on it, a few minutes a day.</p>
      </div>
      <nav aria-label="Footer" className="lb-footer-links">
        <a href="#faq">FAQ</a>
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
        <a href="mailto:team@agapelabs.co.uk">Contact</a>
        <Socials className="lb-footer-socials" size={18} />
      </nav>
    </div>
    <div className="lb-wrap lb-footer-base">
      <span>
        © {new Date().getFullYear()}{" "}
        <a href="https://agapelabs.co.uk" target="_blank" rel="noopener noreferrer">
          Agape Labs Ltd
        </a>
      </span>
    </div>
  </footer>
);

/** Rhema's public landing page ("Landing B" on the Rhema · Web design canvas). */
const LandingB = () => (
  <div className="lb">
    <Nav />
    <main>
      <Hero />
      <Facts />
      <HowADay />
      <StarterPlans />
      <Tree />
      <Pro />
      <Faq />
      <Closing />
    </main>
    <Footer />
  </div>
);

export default LandingB;
