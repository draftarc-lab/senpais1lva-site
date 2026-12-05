import { animeMoneyReplay } from "../current-coverage";

export type SenpaiNote = {
  title: string;
  slug: string;
  summary: string;
  homepageSummary?: string;
  excerpt: string;
  category: string;
  lens: string;
  publishDate: string;
  updatedDate?: string;
  readingTime: string;
  relatedAnimeOrDonghua: string[];
  relatedVideoSlug?: string;
  replay?: { url: string; seriesPath: string };
  relatedRecommendationSlug?: string;
  relatedNoteSlugs: string[];
  socialImage: string;
  featured?: boolean;
  question: string;
  paragraphs: string[];
};

function calculateReadingTime(paragraphs: string[]) {
  const words = paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}

const noteDrafts = [
  {
    slug: "who-is-paying-for-all-this",
    category: "Economics",
    lens: "Who foots the bill?",
    title: "Who Is Paying for All This?",
    summary: "From Cowboy Bebop’s missing beef to Campfire Cooking’s grocery bill, who pays to keep the adventure going?",
    homepageSummary: "Jet’s missing beef and Mukoda’s grocery bill tell you a lot about who keeps the adventure going.",
    excerpt: "Jet’s making bell peppers and beef. There’s just one problem with that name.",
    publishDate: "2026-12-05",
    relatedAnimeOrDonghua: ["Cowboy Bebop", "Campfire Cooking in Another World"],
    replay: { url: animeMoneyReplay, seriesPath: "/watch/who-is-paying-for-all-this" },
    relatedNoteSlugs: ["the-fantasy-of-doing-everything-alone"],
    socialImage: "/senpais1lva-social-card.jpg",
    featured: true,
    question: "Who’s getting stuck with the bill in your favorite anime?",
    paragraphs: [
      "There’s no beef. That’s the whole joke in the first episode of Cowboy Bebop, and it tells you how broke the crew is before anybody has to show you a bank account. Jet’s still got to put dinner on the table. He just can’t put everything he promised on it.",
      "Then there’s Campfire Cooking. Fel gets meat. Ninrir gets sweets. Mukoda, the guy shopping and cooking, is the one eating on a budget. Tell me that man isn’t the real sugar daddy of this show.",
      "That’s the part I wanted to talk about on the live. Anime will show you what it costs the hero to win a fight. It’s a little less interested in who makes dinner after. Follow the grocery bill and suddenly the guy doing the shopping looks a lot less like a side character.",
      "Bebop makes you laugh at what’s missing from the plate. Campfire Cooking makes you laugh at how much everybody expects on theirs. Put those two dinners next to each other and I start looking for the person doing the work the next time a hero says they did it all on their own.",
    ],
  },
  {
    slug: "why-anime-loves-school",
    category: "Culture",
    lens: "Sociology",
    title: "Why anime keeps returning to school",
    summary: "A concise look at why school settings work as miniature societies in anime.",
    homepageSummary: "School works because it gives anime hierarchy, pressure, belonging, and a deadline for becoming someone before graduation arrives.",
    excerpt: "School is not only a familiar backdrop. It is a miniature society with hierarchy, ritual, competition, belonging, and a built-in deadline for becoming someone.",
    publishDate: "2026-07-12",
    updatedDate: "2026-07-21",
    relatedAnimeOrDonghua: ["School-life anime", "Coming-of-age anime"],
    relatedRecommendationSlug: "hunter-x-hunter",
    relatedVideoSlug: "anime-has-more-to-say",
    relatedNoteSlugs: ["tournament-arcs-and-ritual"],
    socialImage: "/senpais1lva-social-card.jpg",
    featured: true,
    question: "Perfect setting or overused crutch?",
    paragraphs: [
      "Anime does not return to school only because its audience recognizes classrooms. School is an unusually efficient social world. Put thirty young people in one building and you immediately have hierarchy, friendship, rivalry, authority, exclusion, performance, and rules everyone understands before the first scene finishes.",
      "That familiarity gives creators room to move quickly. A cultural festival can create cooperation and conflict. Exams turn private insecurity into a public ranking. Clubs produce smaller tribes with their own rituals and status. Even the walk home becomes a space where characters can briefly step outside the roles they perform during the day.",
      "School also places identity under a deadline. Graduation is coming whether the character is ready or not. That makes adolescence more than a stage of life. It becomes a countdown. Confessions, competitions, friendships, and failures feel urgent because the social world holding them together is temporary.",
      "This is where the Japanese idea of seishun, often translated as youth or springtime of life, matters. School stories can romanticize a period when possibility still feels open, even while pressure and conformity are closing in. The setting holds freedom and restriction at the same time.",
      "So yes, school can become lazy shorthand. But the setting itself is not the problem. The question is whether a story uses that miniature society to reveal something about becoming a person, or simply borrows the desks because everyone already knows where to sit.",
    ],
  },
  {
    slug: "tournament-arcs-and-ritual",
    category: "Philosophy",
    lens: "Religion & ritual",
    title: "Why tournament arcs can feel like church",
    summary: "How public anime battles turn private ambition into shared ritual.",
    homepageSummary: "Tournament arcs turn private ambition into public ritual, where battles become shared proof of effort, identity, and belief.",
    excerpt: "The crowd gathers, heroes are tested, shared emotion peaks, and individual struggle becomes communal experience. Durkheim would have had a field day with the Chūnin Exams.",
    publishDate: "2026-07-14",
    updatedDate: "2026-07-21",
    relatedAnimeOrDonghua: ["Tournament arcs", "Naruto", "Hunter × Hunter"],
    relatedRecommendationSlug: "hunter-x-hunter",
    relatedVideoSlug: "anime-has-more-to-say",
    relatedNoteSlugs: ["why-anime-loves-school", "the-fantasy-of-doing-everything-alone"],
    socialImage: "/senpais1lva-social-card.jpg",
    featured: true,
    question: "Why do fictional crowds make us feel included?",
    paragraphs: [
      "A tournament arc takes private ambition and places it inside a public ritual. Fighters enter a marked space, rules separate ordinary violence from meaningful competition, and a gathered crowd decides that what happens next matters. That structure is older than anime and much bigger than sports.",
      "Sociologist Émile Durkheim used the phrase collective effervescence for the emotional energy people experience when they gather around a shared symbol or event. The individual feels lifted into something larger. A stadium, concert, festival, and religious service can all produce versions of that sensation.",
      "Tournament arcs simulate the same effect. The fictional crowd gasps, chants, and interprets the contest for us. Characters who normally disagree briefly share attention. Viewers at home join them. The match stops being only about who wins and becomes a ceremony where courage, loyalty, sacrifice, and identity are tested in public.",
      "This is why a well-built match can make us cry even when the outcome is predictable. We are not only watching points accumulate. We are watching a community decide what effort means. The opponent becomes a witness. The crowd becomes a congregation. The arena becomes sacred for exactly as long as the rules hold.",
      "The best tournament arcs understand that victory is only one possible revelation. Sometimes the real result is recognition: a rival finally sees the hero, a team discovers who it is, or a crowd understands the cost hidden behind someone’s strength.",
    ],
  },
  {
    slug: "the-fantasy-of-doing-everything-alone",
    category: "Psychology",
    lens: "Psychology",
    title: "The fantasy of doing everything alone",
    summary: "Why self-reliance can become a defense, and why anime keeps challenging it.",
    homepageSummary: "Self-reliance looks powerful until anime shows how competence can become a wall against trust, help, and being known.",
    excerpt: "Anime often celebrates self-reliance until the hero discovers that strength without trust is another kind of weakness.",
    publishDate: "2026-07-16",
    updatedDate: "2026-07-21",
    relatedAnimeOrDonghua: ["Hunter × Hunter", "Team-building arcs"],
    relatedRecommendationSlug: "hunter-x-hunter",
    relatedVideoSlug: "anime-has-more-to-say",
    relatedNoteSlugs: ["tournament-arcs-and-ritual"],
    socialImage: "/senpais1lva-social-card.jpg",
    featured: true,
    question: "When does independence become avoidance?",
    paragraphs: [
      "The hyper-competent loner is easy to admire. They need nobody, solve every problem, and never risk being disappointed by another person. Fiction makes that independence look like strength because, for a while, it is useful. The character survives situations that would overwhelm someone less capable.",
      "But self-reliance can become a defense. If I never depend on anyone, nobody can fail me. If I do every job myself, nobody can judge how badly I needed help. Competence protects the character from vulnerability while quietly becoming the thing that isolates them.",
      "This is why so many growth arcs eventually force the talented loner into a team. The lesson is not that personal strength was fake. It is that strength has limits when one person tries to become the entire system. Trust allows ability to become part of something larger instead of a wall around the self.",
      "The difficult step is accepting that collaboration creates uncertainty. Other people bring different methods, priorities, and mistakes. The loner loses control. What they gain is resilience, perspective, and the possibility of being known rather than merely respected.",
      "Anime often frames this realization as a power-up, but the emotional change matters more. Asking for help is not the moment the hero becomes weaker. It is the moment they stop confusing isolation with independence.",
    ],
  },
];

export const notes: SenpaiNote[] = noteDrafts.map((note) => ({
  ...note,
  readingTime: calculateReadingTime(note.paragraphs),
}));

export const featuredNotes = notes.filter((note) => note.featured).slice(0, 3);

export function getNoteBySlug(slug?: string) {
  return notes.find((note) => note.slug === slug);
}
