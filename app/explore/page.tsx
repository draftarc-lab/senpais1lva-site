import type { Metadata } from "next";
import EditorialExplore from "../EditorialExplore";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({
  title: "Explore",
  description: "Start with Silva’s favorite clips, anime and donghua picks, livestreams, and Senpai Notes.",
  path: "/explore",
});

export default EditorialExplore;
