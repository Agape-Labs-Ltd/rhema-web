import { useEffect, useState } from "react";
import wateringCan from "@/assets/landing/watering-can.png";
import { DAY_STEPS } from "./data";

const STEP_MS = 6500;

/**
 * "How a day works": four steps beside a phone that cross-fades between real
 * app screens. Advances every 6.5s; choosing a step restarts the timer.
 */
const HowADay = () => {
  const [step, setStep] = useState(0);
  // Bumped on every change so the progress bar animation restarts.
  const [run, setRun] = useState(0);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setStep((s) => (s + 1) % DAY_STEPS.length);
      setRun((r) => r + 1);
    }, STEP_MS);
    return () => window.clearTimeout(t);
  }, [run]);

  const choose = (i: number) => {
    setStep(i);
    setRun((r) => r + 1);
  };

  return (
    <section id="how" className="lb-how">
      <div className="lb-wrap lb-how-grid">
        <div className="lb-how-copy">
          <p className="lb-label">How a day works</p>
          <h2 className="lb-display lb-h2">One practice. Memory and meditation, together.</h2>
          <div className="lb-steps" role="group" aria-label="The four parts of a day">
            {DAY_STEPS.map((s, i) => {
              const on = i === step;
              return (
                <button
                  key={s.key}
                  type="button"
                  className={`lb-step${on ? " on" : ""}`}
                  aria-pressed={on}
                  onClick={() => choose(i)}
                >
                  <span className="lb-step-n">0{i + 1}</span>
                  <span className="lb-step-b">
                    <span className="lb-step-k">{s.label}</span>
                    <span className="lb-step-t">{s.title}</span>
                    <span className="lb-step-dw">
                      <span className="lb-step-in">
                        <span className="lb-step-d">{s.body}</span>
                        <span className="lb-bar">
                          {on && <i key={run} style={{ animationDuration: `${STEP_MS}ms` }} />}
                        </span>
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lb-how-stage">
          {DAY_STEPS.map((s, i) => (
            <div
              key={s.key}
              className="lb-how-glow"
              aria-hidden="true"
              style={{
                background: `radial-gradient(closest-side, ${s.glow} 0%, rgba(255,255,255,0) 72%)`,
                opacity: i === step ? 1 : 0,
              }}
            />
          ))}
          <div className="lb-phone">
            <div className="lb-phone-screen">
              {DAY_STEPS.map((s, i) => (
                <img
                  key={s.key}
                  src={s.screen}
                  alt={i === step ? `${s.label} screen in the Rhema app` : ""}
                  aria-hidden={i !== step}
                  className="lb-scr"
                  style={{ opacity: i === step ? 1 : 0 }}
                  decoding="async"
                />
              ))}
            </div>
            <span className="lb-island" />
          </div>
          <div className="lb-chips lb-float-a" aria-hidden="true">
            {DAY_STEPS.map((s, i) => (
              <span
                key={s.key}
                className="lb-chip"
                style={{ opacity: i === step ? 1 : 0, transform: `translateY(${i === step ? 0 : 6}px) rotate(4deg)` }}
              >
                {s.chip}
              </span>
            ))}
          </div>
          <img src={wateringCan} alt="" aria-hidden="true" className="lb-can" style={{ opacity: step === 3 ? 1 : 0 }} />
        </div>
      </div>
    </section>
  );
};

export default HowADay;
