import { Instagram, Youtube } from "lucide-react";
import { SOCIALS } from "@/seo";

/** TikTok's note mark (lucide has no TikTok icon). */
const TikTok = ({ size = 20 }: { size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.4-2.47V9.67a5.68 5.68 0 0 0-.8-.06 5.69 5.69 0 0 0-5.69 5.69A5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.69-5.69V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.28 4.28 0 0 1-3.25-1.48z" />
  </svg>
);

const ICONS = {
  instagram: (size: number) => <Instagram size={size} aria-hidden="true" />,
  tiktok: (size: number) => <TikTok size={size} />,
  youtube: (size: number) => <Youtube size={size} aria-hidden="true" />,
};

/** Instagram, TikTok and YouTube icon links. */
const Socials = ({ className, size = 20 }: { className?: string; size?: number }) => (
  <div className={className}>
    {SOCIALS.map((s) => (
      <a
        key={s.id}
        href={s.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Rhema on ${s.name}`}
        title={s.name}
      >
        {ICONS[s.id](size)}
      </a>
    ))}
  </div>
);

export default Socials;
