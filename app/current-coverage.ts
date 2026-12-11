export const seasonPicks = [
  {
    title: "Fool Night", lane: "Dark sci-fi · First impression",
    take: "If you want something darker, start here. The world is bleak, the colors pop, and episode one wastes no time showing how far desperation can push somebody.",
    service: "Netflix", stream: "https://www.netflix.com/title/81991076",
    clip: "https://www.instagram.com/reel/DgSuzPhAvQv/", clipLabel: "Watch my first-episode take",
  },
  {
    title: "The World’s Strongest Witch", lane: "Fantasy comedy",
    take: "Lorna doesn’t realize how overpowered she is. That’s the joke, and it’s why I’d pick this one if you want the funnier fantasy watch.",
    service: "Crunchyroll", stream: "https://www.crunchyroll.com/series/GT00384009",
    clip: "https://www.youtube.com/shorts/8VMhtkd4AEA", clipLabel: "Watch my Lorna vs. Fia take",
  },
  {
    title: "Overgeared", lane: "Game fantasy · Dub pick",
    take: "Grid gets a legendary blacksmith class instead of a shortcut to raw strength. Watch it for the crafting angle, and give the dub a shot.",
    service: "Crunchyroll", stream: "https://www.crunchyroll.com/series/GT00384004/overgeared",
    clip: "https://www.youtube.com/shorts/nzQERyZv5zs", clipLabel: "Watch my Overgeared take",
  },
  {
    title: "The Laid-Off Cheat-Granting Mage Enjoys a Second Lease on Life", lane: "Fantasy · Comedy pick",
    take: "If you’re choosing between this and Overgeared, this is the one I’d start for laughs. Rein getting tossed out by his own guild is only the setup.",
    service: "Crunchyroll", stream: "https://www.crunchyroll.com/series/GT00384016/the-laid-off-cheat-granting-mage-enjoys-a-second-lease-on-life",
    clip: "https://www.instagram.com/reel/DgNkUupAR-G/", clipLabel: "Watch my Overgeared comparison",
  },
] as const;

export const recentlyCovered = [
  { title: "Campfire Cooking’s real sugar daddy", lane: "Livestream clip", youtube: "tGZvM7Iv-LU", instagram: "DghxDgZRvNL" },
  { title: "Is Yu Yu Hakusho an isekai?", lane: "Anime debate", youtube: "P4H6qqfE43E", instagram: "DggD0HQAb27" },
  { title: "How NANA changed the way I watch anime", lane: "NANA · Dungeon Meshi", youtube: "QHo8wWQtYsE", instagram: "DgfRIoogGgc" },
  { title: "Was Trowa crying crocodile tears?", lane: "Gundam Wing", youtube: "cbayak_pn0I", instagram: "Dgfct_WxI2J" },
] as const;

export const animeMoneyReplay = "https://www.youtube.com/watch?v=TLQWib6mclo";

// Change this one entry when a new public clip is selected. Keep its original publish date.
export const latestFromSilva = {
  title: "Campfire Cooking’s real sugar daddy",
  detail: "Fel gets meat. Ninrir gets sweets. Mukoda gets the grocery bill.",
  publishedOn: "2026-12-04",
  dateLabel: "Dec 4, 2026",
  href: "https://www.instagram.com/reel/DghxDgZRvNL/",
} as const;

export const watchStarter = {
  youtube: "QHo8wWQtYsE",
  title: "How NANA changed the way I watch anime",
  href: "https://www.youtube.com/shorts/QHo8wWQtYsE",
} as const;
