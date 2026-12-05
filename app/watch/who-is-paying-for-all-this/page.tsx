import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/PageHero";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import LiveDetails from "../../components/LiveDetails";
import TrackedLink from "../../components/TrackedLink";
import { animeMoneyReplay } from "../../current-coverage";
import { leadVideo } from "../../coverage";
import { pageMetadata } from "../../seo";

export const metadata: Metadata = pageMetadata({
  title: "Who Is Paying for All This?",
  description: "From Cowboy Bebop’s missing beef to Campfire Cooking’s grocery bill. Watch SenpaiS1lva’s anime money series.",
  path: "/watch/who-is-paying-for-all-this",
});

const clips = [
  { id: "cowboy-bebop", show: "Cowboy Bebop", title: "Bell peppers and beef, hold the beef", take: "Jet calls it bell peppers and beef. That plate tells you exactly how broke the crew is.", url: leadVideo.url, youtube: "https://www.youtube.com/shorts/qGoi1rod_TI", event: "series_cowboy_bebop" },
  { id: "campfire-cooking", show: "Campfire Cooking in Another World", title: "Mukoda is the real sugar daddy", take: "Fel gets meat. Ninrir gets sweets. Tell me who’s looking out for Mukoda’s grocery budget.", url: "https://www.instagram.com/reel/DghxDgZRvNL/", youtube: "https://www.youtube.com/shorts/tGZvM7Iv-LU", event: "series_campfire_cooking" },
] as const;

export default function AnimeMoneySeries() {
  return <main id="main-content" className="inner-page watch-page">
    <SiteHeader />
    <PageHero eyebrow="Livestream series" title={<>Who Is Paying for <em>All This?</em></>} intro="Anime loves showing us the big adventure. I want to know who picked up the bill." />
    <section className="container page-section" aria-labelledby="series-clips">
      <div className="page-section-heading"><div><p className="eyebrow">From the live</p><h2 id="series-clips">Watch the clips.</h2></div><p>Start with the Bebop crew’s struggle meal. Then see what happens when you have to feed a legendary wolf.</p></div>
      <p><a className="primary-button" href={animeMoneyReplay} target="_blank" rel="noopener noreferrer">Watch the full replay on YouTube</a></p>
      <p><Link className="editorial-link" href="/senpai-notes/who-is-paying-for-all-this">Read my Senpai Note on who pays the bill</Link></p>
      <div className="editorial-shelf">
        {clips.map((clip, index) => <article key={clip.id} id={clip.id} className="editorial-shelf-card">
          <p className="eyebrow">{clip.show}</p><h3>{clip.title}</h3><p>{clip.take}</p>
          <div className="editorial-shelf-actions">
            <a className="primary-button" href={clip.youtube} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
            <TrackedLink className="editorial-link" event={clip.event} href={clip.url} target="_blank" rel="noopener noreferrer">Watch on Instagram</TrackedLink>
            {clips[index + 1] && <a className="editorial-link" href={"#" + clips[index + 1].id}>Watch next: {clips[index + 1].show}</a>}
          </div>
        </article>)}
      </div>
    </section>
    <section className="container page-section"><h2>Come argue with me live.</h2><LiveDetails showHighlights={false} /><Link className="editorial-link" href="/watch">See all clips</Link></section>
    <SiteFooter />
  </main>;
}
