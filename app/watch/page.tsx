import type { Metadata } from "next";
import Link from "next/link";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
import CoverageGrid from "../components/CoverageGrid";
import FeaturedVideoGrid from "../components/FeaturedVideoGrid";
import PageHero from "../components/PageHero";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { coverageIntro, coverageSeason, featuredVideos, summerCoverage } from "../coverage";
import { animeMoneyReplay, recentlyCovered } from "../current-coverage";
import { pageMetadata, socialProfileUrls } from "../seo";

export const metadata: Metadata = pageMetadata({
  title: "Watch",
  description: "Watch selected anime and donghua commentary, recommendations, deep dives, and livestream clips from SenpaiS1lva.",
  path: "/watch",
});

export default function WatchPage() {
  return <main id="main-content" className="inner-page watch-page"><SiteHeader /><PageHero eyebrow="Senpai Sayz" title={<>Watch the <em>conversation.</em></>} intro="Analysis, recommendations, livestream highlights, and the anime moments that deserve more than a passing take." />
    <section className="container page-section" aria-labelledby="recent-coverage">
      <div className="page-section-heading"><div><p className="eyebrow">New from Silva</p><h2 id="recent-coverage">Recently covered.</h2></div><p>Shorts and Reels from the feed, not a personal watchlist.</p></div>
      <div className="editorial-shelf">
        {recentlyCovered.map((post) => <article className="editorial-shelf-card" key={post.youtube}>
          <p className="eyebrow">{post.lane}</p><h3>{post.title}</h3>
          <div className="editorial-shelf-actions">
            <a className="primary-button" href={`https://www.youtube.com/shorts/${post.youtube}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
            <a className="editorial-link" href={`https://www.instagram.com/reel/${post.instagram}/`} target="_blank" rel="noopener noreferrer">Instagram Reel</a>
          </div>
        </article>)}
      </div>
    </section>
    <section className="container page-section"><div className="page-section-heading"><div><p className="eyebrow">Watch first</p><h2>Start with these.</h2></div><p>An anime debate, a livestream laugh, and a donghua worth getting into.</p></div>
      <FeaturedVideoGrid videos={featuredVideos.filter((video) => video.featured)} />
    </section>
    <section className="container page-section">
      <div className="editorial-shelf-card">
        <p className="eyebrow">Livestream highlights</p><h2>Who Is Paying for All This?</h2>
        <p>From Cowboy Bebop’s missing beef to Mukoda’s grocery bill, somebody in anime has to cover the tab.</p>
        <div className="editorial-shelf-actions"><a className="primary-button" href={animeMoneyReplay} target="_blank" rel="noopener noreferrer">Full replay on YouTube</a><Link className="editorial-link" href="/watch/who-is-paying-for-all-this">Watch the clips</Link></div>
      </div>
    </section>
    <section id="donghua-pick" className="container page-section donghua-pick">
      <div className="page-section-heading"><div><p className="eyebrow">Silva’s donghua pick</p><h2>Lord of Mysteries</h2></div><p>My number-one donghua. Come for the occult mystery, stay for a world that makes you want to figure out how everything works.</p></div>
      <a className="primary-button" href="https://www.crunchyroll.com/series/GEXH3W2EZ/lord-of-mysteries" target="_blank" rel="noopener noreferrer">Watch on Crunchyroll</a>
    </section>
    <section id="summer-coverage" className="container watch-donghua-section"><div className="page-section-heading"><div><p className="eyebrow">From the archive</p><h2>{coverageSeason}</h2></div><p>{coverageIntro}</p></div>
      <CoverageGrid entries={summerCoverage} variant="watch" />
    </section>
    <section className="container platform-section"><p className="eyebrow">Choose your format</p><div className="platform-grid"><a href={socialProfileUrls.youtube} target="_blank" rel="noopener noreferrer"><FaYoutube /><strong>YouTube</strong><span>Shorts, full livestreams, and replays</span></a><a href={socialProfileUrls.tiktok} target="_blank" rel="noopener noreferrer"><FaTiktok /><strong>TikTok</strong><span>Quick anime takes</span></a><a href={socialProfileUrls.instagram} target="_blank" rel="noopener noreferrer"><FaInstagram /><strong>Instagram</strong><span>Reels, carousels, and art</span></a></div></section>
    <section className="page-cta"><div className="container"><p>Looking for the deeper written side?</p><Link className="primary-button" href="/senpai-notes">Read Senpai Notes <FiArrowUpRight /></Link></div></section><SiteFooter /></main>;
}
