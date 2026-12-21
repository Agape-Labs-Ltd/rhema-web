import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { coverFor, toneFor, type Foil } from "@/lib/keepsake";

/**
 * The front of a keepsake card, drawn like the app's (keepsake_card.dart
 * `_Front`): the plan's cover art (or the app's plum or rose tone), a dark fade, an inset foil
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
          <div className="ks-art ks-tone" style={{ background: slug ? toneFor(slug) : undefined }} />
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
