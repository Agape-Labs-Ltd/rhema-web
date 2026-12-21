import { useId, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { coverFor, type Foil } from "@/lib/keepsake";

/**
 * The front of a keepsake card, drawn like the app's (keepsake_card.dart
 * `_Front`): the plan's cover art (or a landscape in the foil's colours), a dark fade, an inset foil
 * frame, the verse count on a foil medallion and the plan title. It tilts
 * toward the pointer and the light slides across the foil.
 */
const KeepsakeCard = ({
  title,
  verseCount,
  foil,
  slug,
}: {
  title: string;
  verseCount: number;
  foil: Foil;
  /** The plan's slug: its own cover art when the app bundles one. */
  slug?: string;
}) => {
  const cover = slug ? coverFor(slug) : null;
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const sky = useId();
  const [deep, mid, sun] = foil.art;
  const foilGradient = `linear-gradient(135deg, ${foil.stops.join(", ")})`;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  const style = {
    "--ks-rx": `${-tilt.y * 10}deg`,
    "--ks-ry": `${tilt.x * 12}deg`,
    "--ks-sheen": `${50 + tilt.x * 60}%`,
  } as CSSProperties;

  return (
    <div className="ks-stage" onPointerMove={onMove} onPointerLeave={() => setTilt({ x: 0, y: 0 })}>
      <div ref={ref} className="ks-card" style={style} role="img" aria-label={`Keepsake card: ${title}, ${verseCount} verses`}>
        {cover ? (
          <img className="ks-art ks-photo" src={cover.src} alt="" style={{ objectPosition: cover.position }} />
        ) : (
        <svg className="ks-art" viewBox="0 0 300 352" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={deep} />
              <stop offset="0.75" stopColor={mid} />
              <stop offset="1" stopColor={sun} stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <rect width="300" height="352" fill={`url(#${sky})`} />
          <circle cx="196" cy="150" r="34" fill={sun} opacity="0.9" />
          <path d="M0 176 C60 140 110 150 160 170 S250 150 300 160 V352 H0 Z" fill={deep} opacity="0.75" />
          <path d="M0 206 C70 180 140 196 190 206 S270 190 300 198 V352 H0 Z" fill={deep} />
        </svg>
        )}
        <div className="ks-fade" />
        <div className="ks-frame" style={{ borderColor: foil.frame }} />
        <div className="ks-medal" style={{ background: foilGradient }}>
          {verseCount}
        </div>
        <div className="ks-front-text">
          <p className="ks-mark" style={{ color: foil.mark }}>
            Hidden in the heart
          </p>
          <h1 className={`ks-title${title.length > 14 ? " ks-title-long" : ""}`}>{title}</h1>
        </div>
        <div className="ks-sheen" />
      </div>
    </div>
  );
};

export default KeepsakeCard;
