import { useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { appStoreUrl } from "./data";
import { trackStoreClick } from "@/lib/analytics";

/** Three well-known verses (BSB), each with one word to fill in. */
const VERSES = [
  { ref: "Psalm 119:105", before: "Your word is a lamp to my", answer: "feet", after: "and a light to my path.", options: ["heart", "feet", "way"] },
  { ref: "Psalm 119:11", before: "I have hidden Your word in my", answer: "heart", after: "that I might not sin against You.", options: ["house", "mind", "heart"] },
  { ref: "Proverbs 3:5", before: "Trust in the LORD with all your heart, and lean not on your own", answer: "understanding.", after: "", options: ["understanding.", "strength.", "wisdom."] },
] as const;

/** The "finish the verse" try-out, as in the app's game: three verses in a row. */
const TryVerse = () => {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const v = VERSES[index];
  const right = picked === v.answer;
  const wrong = picked !== null && !right;
  const ink = right ? "#2e6a4e" : "#9a3e2a";
  const last = index === VERSES.length - 1;

  const next = () => {
    if (last) {
      setDone(true);
      return;
    }
    setIndex(index + 1);
    setPicked(null);
  };
  const restart = () => {
    setIndex(0);
    setPicked(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="lb-card lb-try">
        <div className="lb-try-head">
          <p className="lb-label">Finish the verse</p>
          <Dots index={VERSES.length} />
        </div>
        <p className="lb-display lb-try-done">Three verses closer to by heart.</p>
        <p className="lb-try-done-sub">Rhema brings each one back just before you’d forget it.</p>
        <div className="lb-try-actions">
          <a className="lb-btn lb-btn-primary lb-btn-sm" href={appStoreUrl("try_verse")} target="_blank" rel="noopener noreferrer" onClick={() => trackStoreClick("app_store", "try_verse")}>
            Keep going in the app
          </a>
          <button type="button" className="lb-try-link" onClick={restart}>
            Start again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="lb-card lb-try">
      <div className="lb-try-head">
        <p className="lb-label">Finish the verse</p>
        <Dots index={index} />
      </div>
      <p className="lb-try-ref">{v.ref}</p>
      <p key={v.ref} className="lb-scripture lb-try-verse" aria-live="polite">
        {v.before}{" "}
        <span
          className="lb-blank"
          style={{ borderBottomColor: picked === null ? "#d4d4d4" : ink, color: ink }}
        >
          {picked ?? " "}
        </span>
        {v.after ? ` ${v.after}` : ""}
      </p>

      {picked === null && (
        <div className="lb-words">
          {v.options.map((w) => (
            <button key={w} type="button" className="lb-word" onClick={() => setPicked(w)}>
              {w.replace(/\.$/, "")}
            </button>
          ))}
        </div>
      )}
      {right && (
        <div className="lb-feedback lb-feedback-right">
          <span>
            <Check size={18} aria-hidden="true" />
            That’s it.
          </span>
          <button type="button" onClick={next}>
            {last ? "Finish" : "Next verse"}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
      {wrong && (
        <div className="lb-feedback lb-feedback-wrong">
          <span>
            <RotateCcw size={18} aria-hidden="true" />
            Not quite. Try another word.
          </span>
          <button type="button" onClick={() => setPicked(null)}>
            Try again
          </button>
        </div>
      )}
    </div>
  );
};

const Dots = ({ index }: { index: number }) => (
  <span className="lb-try-dots" role="img" aria-label={`Verse ${Math.min(index + 1, VERSES.length)} of ${VERSES.length}`}>
    {VERSES.map((x, i) => (
      <span key={x.ref} className={i < index ? "done" : i === index ? "now" : ""} />
    ))}
  </span>
);

export default TryVerse;
