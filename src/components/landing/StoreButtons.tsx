import { useId } from "react";
import { appStoreUrl, playStoreUrl, type Placement } from "./data";
import { trackStoreClick } from "@/lib/analytics";

const AppleIcon = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 814 1000" fill="currentColor">
    <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z" />
  </svg>
);

const PlayIcon = () => {
  const mask = useId();
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 32 32" fill="none">
      <mask id={mask} style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="7" y="3" width="24" height="26">
        <path d="M30.0484 14.4004C31.3172 15.0986 31.3172 16.9014 30.0484 17.5996L9.75627 28.7659C8.52052 29.4459 7 28.5634 7 27.1663L7 4.83374C7 3.43657 8.52052 2.55415 9.75627 3.23415L30.0484 14.4004Z" fill="#C4C4C4" />
      </mask>
      <g mask={`url(#${mask})`}>
        <path d="M7.63473 28.5466L20.2923 15.8179L7.84319 3.29883C7.34653 3.61721 7 4.1669 7 4.8339V27.1664C7 27.7355 7.25223 28.2191 7.63473 28.5466Z" fill="#00C3FF" />
        <path d="M30.048 14.4003C31.3169 15.0985 31.3169 16.9012 30.048 17.5994L24.9287 20.4165L20.292 15.8175L24.6923 11.4531L30.048 14.4003Z" fill="#FFD400" />
        <path d="M24.9292 20.4168L20.2924 15.8179L7.63477 28.5466C8.19139 29.0232 9.02389 29.1691 9.75635 28.766L24.9292 20.4168Z" fill="#F02D4C" />
        <path d="M7.84277 3.29865L20.2919 15.8177L24.6922 11.4533L9.75583 3.23415C9.11003 2.87878 8.38646 2.95013 7.84277 3.29865Z" fill="#08DB75" />
      </g>
    </svg>
  );
};

/**
 * App Store + Google Play pills. `tone="light"` is for dark backgrounds.
 * `placement` names where on the page they sit, for click analytics.
 */
const StoreButtons = ({ tone = "dark", placement }: { tone?: "dark" | "light"; placement: Placement }) => {
  const cls = tone === "dark" ? "lb-btn lb-btn-primary lb-store" : "lb-btn lb-btn-white lb-store";
  return (
    <div className="lb-stores">
      <a className={cls} href={appStoreUrl(placement)} target="_blank" rel="noopener noreferrer" onClick={() => trackStoreClick("app_store", placement)}>
        <AppleIcon />
        <span className="lb-st">
          <small>Download on the</small>App Store
        </span>
      </a>
      <a className={cls} href={playStoreUrl(placement)} target="_blank" rel="noopener noreferrer" onClick={() => trackStoreClick("google_play", placement)}>
        <PlayIcon />
        <span className="lb-st">
          <small>Get it on</small>Google Play
        </span>
      </a>
    </div>
  );
};

export default StoreButtons;
