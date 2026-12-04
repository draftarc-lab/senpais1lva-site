export type CreatorStatusKind =
  | "Current obsession"
  | "Hot take of the week"
  | "What to watch first"
  | "Recommendation of the week"
  | "Question I am thinking about";

export type CreatorStatusItem = {
  label: CreatorStatusKind;
  value: string;
  href?: string;
  cta?: string;
  featured?: boolean;
};

export const creatorProfile = {
  name: "SenpaiS1lva",
  roles: ["Creator", "Host", "Anime and donghua commentator"],
  focus: ["Culture", "Psychology", "Philosophy", "Recommendations", "Conversation"],
};

export const currentCreatorSignal = {
  label: "Current lane",
  value: "Character psychology, anime debates, donghua picks, and livestream highlights.",
};

export const creatorStatusItems: CreatorStatusItem[] = [
  {
    label: "What to watch first",
    value:
      "A Cowboy Bebop joke, an anime debate, and my number-one donghua.",
    href: "/#featured",
    cta: "Start here",
    featured: true,
  },
  {
    label: "Question I am thinking about",
    value: "What does anime let us feel before we have the words for it?",
    href: "/senpai-notes",
    cta: "Continue the thought",
    featured: true,
  },
];

export const featuredCreatorStatusItems = creatorStatusItems.filter((item) => item.featured).slice(0, 2);
