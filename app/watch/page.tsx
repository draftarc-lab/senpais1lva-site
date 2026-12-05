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
import { animeMoneyReplay, recentlyCovered, watchStarter } from "../current-coverage";
import { pageMetadata, socialProfileUrls } from "../seo";
import "../creator-entry.css";

export const metadata: Metadata = pageMetadata({
  title: "Watch",
  description: "Watch selected anime and donghua commentary, recommendations, deep dives, and livestream clips from SenpaiS1lva.",
  path: "/watch",
});

export default function WatchPage() {
  return <main id="main-content" className="inner-page watch-page"><SiteHeader /><PageHero eyebrow="Senpai Sayz" title={<>Watch <em>SenpaiS1lva.</em></>} intro="Shorts, anime debates, and full replays from my Tuesday livestreams." />
    <section className="container watch-entry" aria-label="Pick what to watch first">
      <article>
        <p className="eyebrow">Shorts</p><h2>{watchStarter.title}</h2>
        <p>I used to skip shows like NANA. Now it’s why I pay more attention to the quiet parts of Dungeon Meshi.</p>
        <a className="primary-button" href={watchStarter.href} target="_blank" rel="noopener noreferrer">Start with a Short <FiArrowUpRight aria-hidden="true" /></a>
      </article>
      <article>
        <p className="eyebrow">Full livestreams</p><h2>Who Is Paying for All This?</h2>
        <p>Jet can’t afford beef. Mukoda’s feeding a whole party. Who’s covering the tab?</p>
        <div className="creator-entry-actions">
          <a className="primary-button" href={animeMoneyReplay} target="_blank" rel="noopener noreferrer">Watch a full livestream <FiArrowUpRight aria-hidden="true" /></a>
          <Link className="editorial-link" href="/watch/who-is-paying-for-all-this">Watch the clips</Link>
        </div>
      </article>
    </section>
    <section className="container page-section" aria-labelledby="recent-coverage">
      <div className="page-section-heading"><div><p className="eyebrow">Shorts and Reels</p><h2 id="recent-coverage">Recent clips</h2></div><p>From Trowa’s tears to the question of whether Yu Yu Hakusho counts as an isekai.</p></div>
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
    <section id="donghua-pick" className="container page-section donghua-pick">
      <div className="page-section-heading"><div><p className="eyebrow">Silva’s donghua pick</p><h2>Lord of Mysteries</h2></div><p>My number-one donghua. Come for the occult mystery, stay for a world that makes you want to figure out how everything works.</p></div>
      <a className="primary-button" href="https://www.crunchyroll.com/series/GEXH3W2EZ/lord-of-mysteries" target="_blank" rel="noopener noreferrer">Watch on Crunchyroll</a>
    </section>
    <section id="summer-coverage" className="container watch-donghua-section"><div className="page-section-heading"><div><p className="eyebrow">From the archive</p><h2>{coverageSeason}</h2></div><p>{coverageIntro}</p></div>
      <CoverageGrid entries={summerCoverage} variant="watch" />
    </section>
    <section className="container platform-section"><p className="eyebrow">Find me online</p><div className="platform-grid"><a href={socialProfileUrls.youtube} target="_blank" rel="noopener noreferrer"><FaYoutube /><strong>YouTube</strong><span>Shorts, full livestreams, and replays</span></a><a href={socialProfileUrls.tiktok} target="_blank" rel="noopener noreferrer"><FaTiktok /><strong>TikTok</strong><span>Quick anime takes</span></a><a href={socialProfileUrls.instagram} target="_blank" rel="noopener noreferrer"><FaInstagram /><strong>Instagram</strong><span>Reels and live highlights</span></a></div></section>
    <section className="page-cta"><div className="container"><p>Rather read than watch?</p><Link className="primary-button" href="/senpai-notes">Read Senpai Notes <FiArrowUpRight /></Link></div></section><SiteFooter /></main>;
}
