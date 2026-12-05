import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import PageHero from "../components/PageHero";
import RecommendationExplorer from "../components/RecommendationExplorer";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { seasonPicks } from "../current-coverage";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({
  title: "Recommendations",
  description: "Mood-first anime and donghua recommendations curated by SenpaiS1lva, organized by viewer intent, genre, and commitment level.",
  path: "/recommendations",
});
export default function RecommendationsPage() {
  return <main id="main-content" className="inner-page recommendations-page"><SiteHeader /><PageHero eyebrow="Silva’s Picks" title={<>Find your next <em>obsession.</em></>} intro="No giant ranking pretending taste is objective. Just thoughtful anime and donghua picks, what they do well, and who should watch them." />
    <section className="container recommendation-intro"><p>Start with the feeling you want, not the score somebody gave it.</p><div><span>Intent-first shelves</span><span>Anime + donghua</span><span>Updated manually</span></div></section>
    <section className="container page-section" aria-labelledby="season-picks">
      <div className="page-section-heading"><div><p className="eyebrow">Fall 2026 · Silva’s picks</p><h2 id="season-picks">What I recommend this season.</h2></div><p>Four different reasons to press play.</p></div>
      <div className="editorial-shelf">
        {seasonPicks.map((pick) => <article className="editorial-shelf-card" key={pick.title}>
          <p className="eyebrow">{pick.lane}</p><h3>{pick.title}</h3><p>{pick.take}</p>
          <div className="editorial-shelf-actions">
            <a className="editorial-link" href={pick.clip} target="_blank" rel="noopener noreferrer">{pick.clipLabel}</a>
            <a className="editorial-link" href={pick.stream} target="_blank" rel="noopener noreferrer">Watch on {pick.service} <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </article>)}
      </div>
    </section>
    <section className="container page-section" aria-labelledby="quick-picks">
      <div className="page-section-heading"><div><p className="eyebrow">Evergreen picks</p><h2 id="quick-picks">What are you in the mood for?</h2></div><p>Pick one now or use the filters below to keep looking.</p></div>
      <div className="editorial-shelf">
        <article className="editorial-shelf-card"><p className="eyebrow">Try donghua</p><h3>Lord of Mysteries</h3><p>For a mystery that makes you pause to piece the world together.</p><Link className="editorial-link" href="/watch#donghua-pick">See why I picked it</Link></article>
        <article className="editorial-shelf-card"><p className="eyebrow">Adult romance</p><h3>NANA</h3><p>For relationships that feel messy in a way a school crush never could.</p><a className="editorial-link" href="https://www.instagram.com/reel/DgfRIoogGgc/" target="_blank" rel="noopener noreferrer">Watch my take</a></article>
        <article className="editorial-shelf-card"><p className="eyebrow">Comfort rewatch</p><h3>Gundam Wing</h3><p>My annual rewatch. I still find something new to argue about with the pilots.</p><a className="editorial-link" href="https://www.instagram.com/reel/DgYiLbBgUi6/" target="_blank" rel="noopener noreferrer">Watch my Trowa breakdown</a></article>
      </div>
    </section>
    <Suspense fallback={<section className="container recommendation-results"><div className="empty-state">Loading recommendations.</div></section>}>
      <RecommendationExplorer />
    </Suspense>
    <section className="page-cta"><div className="container"><p>Want the ideas behind the stories?</p><Link className="primary-button" href="/senpai-notes">Read Senpai Notes <FiArrowUpRight /></Link></div></section><SiteFooter /></main>;
}
