/*
 * games.adsofstupid.com — everything the games pages show.
 *
 * The subdomain is served by this same Next.js app: middleware.ts rewrites
 * every request on the games.* host to the /games routes. Add a new game by
 * adding an entry to OUR_GAMES plus its folder under app/games/.
 */

export const GAMES_URL = "https://games.adsofstupid.com";

export interface OurGame {
  slug: string;
  name: string;
  /** One line under the name. */
  tagline: string;
  icon: string;
  /** Google Play package name. */
  androidId: string;
  /**
   * Flip to true once the app is published on Google Play. Until then the
   * Play button reads "Coming soon to Google Play" and is not a link
   * (the Play URL 404s until the first release is live).
   */
  onPlayStore: boolean;
}

export const ULTIMATE_IMPOSTER: OurGame = {
  slug: "ultimate-imposter",
  name: "Ultimate Imposter",
  tagline: "Find the imposter! Secret-word party game for 3–20 friends on one phone or Wi-Fi",
  icon: "/games/ultimate-imposter/icon.webp",
  androidId: "com.aos.mafiaimposter",
  onPlayStore: false
};

export const OUR_GAMES: OurGame[] = [ULTIMATE_IMPOSTER];

export const playStoreUrl = (g: OurGame) =>
  `https://play.google.com/store/apps/details?id=${g.androidId}`;

/** Sponsored partner games (same affiliate links as the app's "More games"). */
export interface PartnerGame {
  id: string;
  name: string;
  line: string;
  url: string;
  img: string;
  /** Background behind the picture, for logos that don't fill the frame. */
  bg?: string;
}

export const PARTNER_GAMES: PartnerGame[] = [
  {
    id: "thopquiz",
    name: "ThopQuiz",
    line: "Quick quizzes · win coins",
    url: "https://play4078.thopquiz.com/start",
    img: "/games/partners/thopquiz.webp"
  },
  {
    id: "pudugame",
    name: "PuduGame",
    line: "1000+ free games",
    url: "https://play4078.pudugame.com/start",
    img: "/games/partners/pudugame.webp",
    bg: "#c50c05"
  }
];
