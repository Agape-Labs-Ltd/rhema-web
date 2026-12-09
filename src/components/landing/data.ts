import screenMeet from "@/assets/landing/screen-meet.webp";
import screenPractise from "@/assets/landing/screen-practise.webp";
import screenDwell from "@/assets/landing/screen-dwell.webp";
import screenGrow from "@/assets/landing/screen-grow.webp";
import coverPeace from "@/assets/landing/starter-peace-in-the-storm.jpg";
import coverLove from "@/assets/landing/starter-gods-love.jpg";
import coverJesus from "@/assets/landing/starter-knowing-jesus.jpg";
import coverPray from "@/assets/landing/starter-teach-us-to-pray.jpg";
import coverPromises from "@/assets/landing/starter-trusting-gods-promises.jpg";
import treeElm from "@/assets/landing/ec1.webp";
import treeOlive from "@/assets/landing/healthy.webp";
import treeGinseng from "@/assets/landing/gc1.webp";
import treeRose from "@/assets/landing/rc1.webp";
import treePomegranate from "@/assets/landing/pc1.webp";

/** Where a store link sits on the site. Becomes the store campaign name. */
export type Placement = "hero" | "closing" | "try_verse" | "quiz_score";

/**
 * Store campaign: a button placement, or `get` / `get-<source>` for the
 * rhema-app.com/get redirect link (e.g. /get?c=instagram → get-instagram).
 */
export type Campaign = Placement | "get" | `get-${string}`;

// App Store Connect campaign link: installs show per `ct` under
// App Analytics → Acquisition → Campaigns. `pt` is Agape Labs' provider token.
const APP_STORE_BASE = "https://apps.apple.com/app/apple-store/id6750488143";
const APP_STORE_PROVIDER_TOKEN = "127737382";

/** App Store link tagged so App Store Connect credits installs to this button. */
export const appStoreUrl = (placement: Campaign) =>
  `${APP_STORE_BASE}?pt=${APP_STORE_PROVIDER_TOKEN}&ct=web-${placement}&mt=8`;

// Google Play reads UTM tags from the `referrer` parameter (URL-encoded);
// Play Console shows installs per utm_source / utm_campaign.
const PLAY_STORE_BASE = "https://play.google.com/store/apps/details?id=com.agape.rhema";

/** Google Play link tagged so Play Console credits installs to this button. */
export const playStoreUrl = (placement: Campaign) => {
  const referrer = `utm_source=rhema-app.com&utm_medium=website&utm_campaign=web-${placement}`;
  return `${PLAY_STORE_BASE}&referrer=${encodeURIComponent(referrer)}`;
};

/** "How a day works": copy from the 2.0 App Store screenshots. */
export const DAY_STEPS = [
  {
    key: "meet",
    label: "Meet",
    title: "Remember it for life.",
    body: "Each verse is taught gently, in its setting, then brought back for review just before you’d forget it.",
    screen: screenMeet,
    glow: "#f3d9a8",
    chip: "NEW TODAY",
  },
  {
    key: "practise",
    label: "Practise",
    title: "Learn it through play.",
    body: "Short, gentle games build each verse up phrase by phrase until it’s yours.",
    screen: screenPractise,
    glow: "#a8d4e6",
    chip: "Psalm 27:8",
  },
  {
    key: "dwell",
    label: "Dwell",
    title: "Then dwell on it.",
    body: "Tell Rhema how you feel. Rest in the verses it finds, set to painted art and calm sound.",
    screen: screenDwell,
    glow: "#e3bfd9",
    chip: "00:35",
  },
  {
    key: "grow",
    label: "Grow",
    title: "Grow as you grow.",
    body: "Every time you memorise or meditate, you water a tree of your own. Keep showing up and watch it bear fruit.",
    screen: screenGrow,
    glow: "#bfe0cb",
    chip: "Growth days: 4",
  },
] as const;

/** The five starter plans, as published in Supabase (plan.starter_order). */
export const STARTERS = [
  {
    title: "Peace in the Storm",
    subtitle: "When life feels heavy, His word holds you steady",
    description: "Peace is not the absence of trouble but the presence and promises of God in it.",
    verses: 13,
    cover: coverPeace,
  },
  {
    title: "God’s Love",
    subtitle: "How wide and long and high and deep",
    description: "God’s love is not earned but given, shown supremely at the cross, and it holds us fast.",
    verses: 13,
    cover: coverLove,
  },
  {
    title: "Knowing Jesus",
    subtitle: "Meet Him in His own words",
    description:
      "A first look at who Jesus is, largely in His own words: fully God, fully man, crucified, risen, and calling us to follow.",
    verses: 17,
    cover: coverJesus,
  },
  {
    title: "Teach us to Pray",
    subtitle: "The prayers of Scripture, learned by heart",
    description: "Learning to pray with the words God has given, with the Lord’s Prayer as the spine.",
    verses: 14,
    cover: coverPray,
  },
  {
    title: "Trusting God’s Promises",
    subtitle: "Promises to hold on to",
    description: "Promises to stand on, each rooted in God’s faithful character and fulfilled in Christ.",
    verses: 9,
    cover: coverPromises,
  },
] as const;

/**
 * The tree species, in the app's order (tree_rules_v1.json), with copy from
 * tree_strings.dart. `art` is painting geometry from painted_tree_art_data.dart:
 * [width, height, potCentreX, potFootY, soilY, scale] in painting px.
 */
export const TREES = [
  {
    key: "chinese_elm",
    name: "Chinese elm",
    latin: "Ulmus parvifolia",
    note: "Small and patient, with a trunk that twists as it grows. A favourite for bonsai.",
    img: treeElm,
    art: [406, 544, 200.5, 535, 358, 0.8314],
  },
  {
    key: "olive",
    name: "Olive tree",
    latin: "Olea europaea",
    note: "Silver leaves and a gnarled trunk. It grows slowly and lives a very long time.",
    img: treeOlive,
    art: [415, 603, 205.5, 595, 318, 0.8824],
  },
  {
    key: "ginseng",
    name: "Ginseng",
    latin: "Panax ginseng",
    note: "A low herb with open, hand-shaped leaves on a single slender stem.",
    img: treeGinseng,
    art: [353, 706, 166, 698, 413, 0.8604],
  },
  {
    key: "desert_rose",
    name: "Desert rose",
    latin: "Adenium obesum",
    note: "A swollen trunk that stores water, and bright trumpet-shaped flowers.",
    img: treeRose,
    art: [393, 602, 186, 594, 311, 0.879],
  },
  {
    key: "pomegranate",
    name: "Pomegranate",
    latin: "Punica granatum",
    note: "A bushy shrub with glossy leaves and coral flowers.",
    img: treePomegranate,
    art: [411, 654, 190.5, 646, 337, 0.8703],
  },
] as const;
