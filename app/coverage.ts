export type CoverageContentType = "anime" | "donghua";

export type CoverageLink = {
  label: string;
  url: string;
};

export type CoverageEntry = {
  slug: string;
  canonicalTitle: string;
  alternateTitles: string[];
  contentType: CoverageContentType;
  genres: string[];
  description: string;
  homepageDescription?: string;
  status: string;
  pickLabel?: string;
  currentEpisode?: number;
  totalEpisodes?: number;
  coverageUrl: string;
  streaming?: CoverageLink;
  image?: string;
  featured?: boolean;
  cta: string;
  relatedRecommendationSlug?: string;
};

export type FeaturedVideo = {
  slug: string;
  title: string;
  platform: "YouTube" | "Instagram" | "TikTok" | "Site";
  url: string;
  thumbnail?: string;
  category: "Latest video" | "Anime analysis" | "Donghua coverage" | "Recommendations" | "Livestream clip";
  animeOrDonghuaTitle: string;
  description: string;
  homepageDescription?: string;
  publishDate?: string;
  featured?: boolean;
  duration?: string;
  cta: string;
  relatedNoteSlug?: string;
  relatedRecommendationSlug?: string;
};

export const coverageSeason = "Summer 2026 Coverage";
export const coverageIntro =
  "Five anime picks from the Summer 2026 watch board.";

export const summerCoverage: CoverageEntry[] = [
  {
    slug: "tomb-raider-king",
    canonicalTitle: "Tomb Raider King",
    alternateTitles: [],
    contentType: "anime",
    genres: ["Action", "Fantasy", "Manhwa"],
    description:
      "The Solo Leveling comparisons are obvious, but I might actually like Jooheon more. OP is fun. OP with personality is better.",
    status: "Recommended now",
    pickLabel: "Senpai Pick",
    coverageUrl: "/watch#tomb-raider-king",
    streaming: {
      label: "Watch on Crunchyroll",
      url: "https://www.crunchyroll.com/series/GT00378123/tomb-raider-king",
    },
    featured: true,
    cta: "Why I recommend it",
    relatedRecommendationSlug: "tomb-raider-king",
  },
  {
    slug: "heroine-saint-all-works-maid",
    canonicalTitle: "Heroine? Saint? No, I’m an All-Works Maid (And Proud of It)!",
    alternateTitles: [],
    contentType: "anime",
    genres: ["Romance", "Comedy", "Fantasy"],
    description:
      "Melody might be destined to save the world, but she’d honestly rather perfect her maid work. Funny, charming, and one of my favorite romances that summer.",
    status: "Recommended now",
    coverageUrl: "/watch#heroine-saint-all-works-maid",
    streaming: {
      label: "Watch on Crunchyroll",
      url: "https://www.crunchyroll.com/series/GT00378069",
    },
    cta: "Why I recommend it",
    relatedRecommendationSlug: "heroine-saint-all-works-maid",
  },
  {
    slug: "exiled-heavy-knight",
    canonicalTitle: "The Exiled Heavy Knight Knows How to Game the System",
    alternateTitles: [],
    contentType: "anime",
    genres: ["Fantasy", "Action", "Game System"],
    description:
      "Everybody thinks Heavy Knight is a trash class. Elma basically responds, “Nah, your build just sucks.” That alone sold me.",
    status: "Recommended now",
    coverageUrl: "/watch#exiled-heavy-knight",
    streaming: {
      label: "Watch on Crunchyroll",
      url: "https://www.crunchyroll.com/series/GT00378018",
    },
    cta: "Why I recommend it",
    relatedRecommendationSlug: "exiled-heavy-knight",
  },
  {
    slug: "the-ghost-in-the-shell-2026",
    canonicalTitle: "THE GHOST IN THE SHELL",
    alternateTitles: ["2026 Prime Video series"],
    contentType: "anime",
    genres: ["Sci-Fi", "Cyberpunk", "Thriller"],
    description:
      "Cyberpunk is at its best when the technology actually raises uncomfortable questions. Ghost in the Shell still understands that.",
    status: "Recommended now",
    coverageUrl: "/watch#the-ghost-in-the-shell-2026",
    cta: "Why I recommend it",
    relatedRecommendationSlug: "the-ghost-in-the-shell-2026",
  },
  {
    slug: "the-cat-and-the-dragon",
    canonicalTitle: "The Cat and the Dragon",
    alternateTitles: [],
    contentType: "anime",
    genres: ["Fantasy", "Adventure", "Wholesome"],
    description:
      "A dragon raised by magical cats should not have this much worldbuilding and heart, but somehow it absolutely does.",
    status: "Recommended now",
    coverageUrl: "/watch#the-cat-and-the-dragon",
    streaming: {
      label: "Watch on Crunchyroll",
      url: "https://www.crunchyroll.com/series/GT00378117",
    },
    cta: "Why I recommend it",
    relatedRecommendationSlug: "the-cat-and-the-dragon",
  },
];

export const featuredCoverage = summerCoverage.filter((entry) => entry.featured);
export const currentlyCoveringLine = featuredCoverage.map((entry) => entry.canonicalTitle).join(" · ");

export const leadVideo: FeaturedVideo = {
  slug: "cowboy-bebop-bell-peppers",
  title: "Cowboy Bebop’s bell peppers and beef (hold the beef)",
  platform: "Instagram",
  url: "https://www.instagram.com/reel/DgcsfC-x6VU/",
  category: "Livestream clip",
  animeOrDonghuaTitle: "Cowboy Bebop",
  description: "Jet made bell peppers and beef. The beef didn’t make the budget.",
  cta: "Watch the clip",
  featured: true,
};

export const selectedWorkVideos: FeaturedVideo[] = [
  leadVideo,
  {
    slug: "cheat-granting-mage-vs-overgeared",
    title: "Cheat-Granting Mage vs. Overgeared",
    platform: "Instagram",
    url: "https://www.instagram.com/reel/DgNkUupAR-G/",
    category: "Anime analysis",
    animeOrDonghuaTitle: "Cheat-Granting Mage · Overgeared",
    description: "Overgeared for the dub. Cheat-Granting Mage for the comedy. Which one are you actually watching?",
    cta: "Watch the comparison",
    featured: true,
  },
  {
    slug: "lord-of-mysteries",
    title: "My number-one donghua",
    platform: "Site",
    url: "/watch#donghua-pick",
    category: "Donghua coverage",
    animeOrDonghuaTitle: "Lord of Mysteries",
    description: "If you want to get into donghua, this is where I’d start.",
    cta: "See why I picked it",
    featured: true,
  },
];

export const featuredVideos: FeaturedVideo[] = [
  ...selectedWorkVideos,
  {
    slug: "anime-has-more-to-say",
    title: "Anime has more to say",
    platform: "Instagram",
    url: "https://www.instagram.com/reel/DaQZXg2NcXB/",
    category: "Anime analysis",
    animeOrDonghuaTitle: "Anime culture",
    description: "The conversation after the credits is where the good stuff lives.",
    cta: "Watch the breakdown",
    relatedNoteSlug: "why-anime-loves-school",
  },
];
