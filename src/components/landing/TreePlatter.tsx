import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TREES } from "./data";

// Geometry from the app's species platter (tree_selection_screen.dart),
// scaled up from a 220pt to a 300px art box.
const BOX = 300;
const W = 640;
const RX = 190;
const RY = 90;
const BASE = 300;
const S = BOX / 770;
const N = TREES.length;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The rotating platter of trees, turning the short way round like the app. */
const TreePlatter = () => {
  const [sp, setSp] = useState(1); // olive first
  const [rot, setRot] = useState(1);
  const rotRef = useRef(1);
  const raf = useRef<number | null>(null);
  const downX = useRef<number | null>(null);

  useEffect(() => () => {
    if (raf.current) cancelAnimationFrame(raf.current);
  }, []);

  const setRotation = (r: number) => {
    rotRef.current = r;
    setRot(r);
  };

  const turnTo = (j: number) => {
    const from = rotRef.current;
    let d = (((j - from) % N) + N) % N;
    if (d > N / 2) d -= N;
    const to = from + d;
    setSp(j);
    if (raf.current) cancelAnimationFrame(raf.current);
    if (reducedMotion() || Math.abs(d) < 0.001) {
      setRotation(to);
      return;
    }
    const dur = 520 + 160 * Math.abs(d);
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      setRotation(from + (to - from) * easeOutCubic(t));
      raf.current = t < 1 ? requestAnimationFrame(step) : null;
    };
    raf.current = requestAnimationFrame(step);
  };

  const prev = () => turnTo((sp + N - 1) % N);
  const next = () => turnTo((sp + 1) % N);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };
  const onPointerDown = (e: PointerEvent) => {
    downX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (downX.current == null) return;
    const dx = e.clientX - downX.current;
    downX.current = null;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
  };

  const cur = TREES[sp];
  const settled = 1 - Math.min(1, 2.2 * Math.abs(rot - Math.round(rot)));

  return (
    <div
      className="lb-platter"
      role="group"
      aria-roledescription="carousel"
      aria-label="Trees you can grow"
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <div className="lb-ground" aria-hidden="true" />
      {TREES.map((tr, i) => {
        const [w, h, cx, base, soil, k] = tr.art;
        const f = k * S;
        const ang = ((i - rot) * 2 * Math.PI) / N;
        const c = Math.cos(ang);
        const fr = (1 + c) / 2;
        const top = BOX - 14 * S - base * f;
        return (
          <button
            key={tr.key}
            type="button"
            className="lb-tr"
            aria-label={tr.name}
            aria-pressed={i === sp}
            tabIndex={i === sp ? 0 : -1}
            onClick={() => turnTo(i)}
            style={{
              left: W / 2 + RX * Math.sin(ang) - BOX / 2,
              top: BASE + RY * c - BOX,
              zIndex: Math.round((c + 1) * 10),
              opacity: 0.2 + 0.8 * Math.pow(fr, 2.2),
              transform: `scale(${0.42 + 0.58 * Math.pow(fr, 1.6)})`,
            }}
          >
            <span
              className="lb-sway"
              style={{ transformOrigin: `150px ${top + soil * f}px`, animationDelay: `${-1.3 * i}s` }}
            >
              <img
                src={tr.img}
                alt=""
                style={{ left: BOX / 2 - cx * f, top, width: w * f, height: h * f }}
              />
            </span>
          </button>
        );
      })}

      <div className="lb-platter-caption" aria-live="polite" style={{ opacity: settled }}>
        <p className="lb-display lb-platter-name">{cur.name}</p>
        <p className="lb-scripture lb-platter-latin">{cur.latin}</p>
        <p className="lb-platter-note">{cur.note}</p>
      </div>

      <div className="lb-platter-nav">
        <button type="button" className="lb-icon-btn" aria-label="Turn to the previous tree" onClick={prev}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <div className="lb-dots" aria-hidden="true">
          {TREES.map((tr, i) => (
            <span key={tr.key} className={`lb-dot${i === sp ? " on" : ""}`} />
          ))}
        </div>
        <button type="button" className="lb-icon-btn" aria-label="Turn to the next tree" onClick={next}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default TreePlatter;
