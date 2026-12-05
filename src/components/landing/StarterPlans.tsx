import { useState } from "react";
import psalms from "@/assets/landing/psalms-with-david.jpg";
import gospels from "@/assets/landing/gospels-with-jesus.jpg";
import identity from "@/assets/landing/identity-in-christ.jpg";
import { STARTERS } from "./data";

/** The five starters as an expanding gallery, then a pointer to the rest. */
const StarterPlans = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="plans" className="lb-plans">
      <div className="lb-wrap lb-plans-head">
        <div className="lb-plans-intro">
          <p className="lb-eyebrow">
            <span className="lb-tag lb-tag-ink">NEW</span>
            <span className="lb-label">Memory plans</span>
          </p>
          <h2 className="lb-display lb-h2">Follow a plan, verse by verse.</h2>
          <p className="lb-lede">
            Walk with Jesus through the Gospels, find peace in the storm or sing with David, at a pace that suits
            you. Begin with one of five gentle starters.
          </p>
        </div>
      </div>

      <div className="lb-wrap">
        <div className="lb-acc" role="tablist" aria-label="Starter plans">
          {STARTERS.map((p, i) => {
            const on = i === active;
            return (
              <button
                key={p.title}
                type="button"
                role="tab"
                aria-selected={on}
                className={`lb-pan${on ? " on" : ""}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <img src={p.cover} alt="" loading="lazy" />
                <span className="lb-pan-scrim" />
                <span className="lb-pan-side lb-display">{p.title}</span>
                <span className="lb-pan-body">
                  <span className="lb-tag lb-tag-light">STARTER · {p.verses} VERSES</span>
                  <span className="lb-display lb-pan-t">{p.title}</span>
                  <span className="lb-pan-sub">{p.subtitle}</span>
                  <span className="lb-pan-d">{p.description}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="lb-more">
          <div className="lb-more-stack" aria-hidden="true">
            <img src={psalms} alt="" loading="lazy" />
            <img src={gospels} alt="" loading="lazy" />
            <img src={identity} alt="" loading="lazy" />
          </div>
          <div className="lb-more-copy">
            <p className="lb-display lb-more-t">And many more to grow into</p>
            <p className="lb-more-d">
              Longer journeys like A Walk through the Psalms with David, plans for anxiety, fear and doubt, and
              whole chapters such as Psalm 23 and Romans 8.
            </p>
          </div>
          <a className="lb-btn lb-btn-primary lb-btn-sm" href="#get-the-app">
            Get the app
          </a>
        </div>
      </div>
    </section>
  );
};

export default StarterPlans;
