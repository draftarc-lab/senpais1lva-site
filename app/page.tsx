import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { FiArrowUpRight, FiPlay } from "react-icons/fi";
import { mediaKitUrl } from "./audience";
import LiveDetails from "./components/LiveDetails";
import TrackedLink from "./components/TrackedLink";
import EditorialMotion from "./components/EditorialMotion";
import "./editorial-home.css";
import FeaturedVideoGrid from "./components/FeaturedVideoGrid";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { leadVideo, selectedWorkVideos } from "./coverage";
import { latestFromSilva } from "./current-coverage";
import { pageMetadata, socialProfileUrls } from "./seo";
import { featuredNotes } from "./senpai-notes/data";

export const metadata: Metadata = pageMetadata({
  title: "Anime has more to say",
  description: "Anime and donghua takes, recommendations, and Tuesday livestreams from SenpaiS1lva.",
  path: "/",
});


const socialLinks = [
  { name: "YouTube", href: socialProfileUrls.youtube, icon: FaYoutube },
  { name: "Instagram", href: socialProfileUrls.instagram, icon: FaInstagram },
  { name: "TikTok", href: socialProfileUrls.tiktok, icon: FaTiktok },
  { name: "Facebook", href: socialProfileUrls.facebook, icon: FaFacebookF },
];

export default function Home() {
  return (
    <main id="main-content" className="site-shell editorial-home">
      <SiteHeader />
      <EditorialMotion />

      <section id="top" className="hero container">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Anime &amp; donghua</p>
          <h1>Anime has<br /><em>more to say.</em></h1>
          <p className="hero-intro">I talk anime and donghua: what hit, what didn’t, and which characters are still getting on my nerves.</p>
          <div className="editorial-ctas">
          <div className="hero-actions">
            <TrackedLink event="homepage_featured_clip" className="primary-button" href={leadVideo.url} target="_blank" rel="noopener noreferrer"><FiPlay aria-hidden="true" /> Watch the Cowboy Bebop clip</TrackedLink>
          </div>
          <div className="hero-follow-links" aria-label="Follow SenpaiS1lva">
            <TrackedLink event="instagram_follow" className="text-link hero-secondary-link" href={socialProfileUrls.instagram} target="_blank" rel="noopener noreferrer">Follow on Instagram</TrackedLink>
            <TrackedLink event="youtube_subscribe" className="text-link hero-secondary-link" href={socialProfileUrls.youtube} target="_blank" rel="noopener noreferrer">Subscribe on YouTube</TrackedLink>
          </div>
          </div>
        </div>
        <figure className="editorial-portrait">
          <Image src="/senpais1lva-on-stream.webp" alt="Silva speaking on his livestream" width={900} height={532} priority unoptimized />
          <span className="editorial-sweep" aria-hidden="true" />
          <figcaption><span>From the livestream<strong>Meet Silva</strong></span><span>SenpaiS1lva</span></figcaption>
        </figure>
        <div className="editorial-live"><span className="on-air-dot" aria-hidden="true" /><LiveDetails /></div>
      </section>

      <section className="container home-utility home-latest" aria-labelledby="home-latest-heading">
        <div>
          <p className="eyebrow">Latest from Silva · <time dateTime={latestFromSilva.publishedOn}>{latestFromSilva.dateLabel}</time></p>
          <h2 id="home-latest-heading">{latestFromSilva.title}</h2>
          <p>{latestFromSilva.detail}</p>
        </div>
        <a className="editorial-link" href={latestFromSilva.href} target="_blank" rel="noopener noreferrer" aria-label={`Watch on Instagram: ${latestFromSilva.title}`}>Watch on Instagram <FiArrowUpRight aria-hidden="true" /></a>
      </section>

      <section className="container editorial-frame home-series" data-editorial-frame aria-labelledby="money-series-heading">
        <div className="section-heading">
          <div><p className="eyebrow">From the livestream</p><h2 id="money-series-heading">Who Is Paying for All This?</h2></div>
          <Link className="editorial-link" href="/watch/who-is-paying-for-all-this">Watch the replay and clips <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
        <p className="editorial-deck">Jet couldn’t afford beef. Mukoda’s feeding a whole party. Somebody’s got to pay.</p>
      </section>

      <section className="container editorial-frame editorial-watchlist" data-editorial-frame aria-labelledby="editorial-watchlist-heading">
        <div className="section-heading"><div><p className="eyebrow">Silva’s picks</p><h2 id="editorial-watchlist-heading">Pick your next watch.</h2></div><Link className="editorial-link" href="/recommendations#season-picks">See my fall picks <FiArrowUpRight aria-hidden="true" /></Link></div>
        <Link href="/watch#donghua-pick"><span aria-hidden="true">01</span><strong>Lord of Mysteries</strong><small>Donghua</small></Link>
        <Link href="/recommendations#quick-picks"><span aria-hidden="true">02</span><strong>NANA</strong><small>Drama</small></Link>
        <Link href="/recommendations#quick-picks"><span aria-hidden="true">03</span><strong>Gundam Wing</strong><small>Mecha</small></Link>
      </section>

      <section id="featured" className="featured-section container reveal-section">
        <div className="section-heading">
          <div><p className="eyebrow">Start here</p><h2>Start with these three.</h2></div>
          <p className="section-note">A Bebop joke, two fantasy shows worth comparing, and my favorite donghua.</p>
        </div>
        <FeaturedVideoGrid videos={selectedWorkVideos} limit={3} variant="home" />
      </section>

      <section id="about" className="start-section container reveal-section">
        <div className="start-visual">
          <Image className="about-photo" src="/senpais1lva-profile.webp" alt="SenpaiS1lva anime creator artwork" fill sizes="(max-width: 800px) 100vw, 50vw" unoptimized />
          <div className="start-stamp"><span>MEET</span><strong>SILVA</strong></div>
        </div>
        <div className="start-copy">
          <p className="eyebrow">Meet Silva</p>
          <h2>I still rewatch Gundam Wing every year.</h2>
          <p>I’m a seinen guy with a soft spot for isekai. Tell me a character made the right call and I’ll probably ask you to defend it.</p>
          <Link className="editorial-link" href="/about">More about me <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="notes-teaser reveal-section" aria-labelledby="notes-teaser-heading">
        <div className="container">
          <div className="section-heading">
            <div><h2 id="notes-teaser-heading">Senpai Notes</h2></div>
            <Link className="editorial-link" href="/senpai-notes">Read every note <FiArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="notes-scroller" aria-label="Featured Senpai Notes">
            {featuredNotes.map((note, index) => <Link className="note-teaser-card" href={`/senpai-notes/${note.slug}`} key={note.slug}>
              <span>0{index + 1}</span><small>{note.category} · {note.readingTime}</small><h3>{note.title}</h3><p>{note.homepageSummary ?? note.summary}</p><strong>Read the note <FiArrowUpRight aria-hidden="true" /></strong>
            </Link>)}
          </div>
        </div>
      </section>

      <section id="partnerships" className="container home-utility" aria-labelledby="home-collab">
        <div><h2 id="home-collab">Work with me</h2><p>See my shorts, livestreams, and convention interviews.</p></div>
        <div><Link className="editorial-link" href="/work-with-me">See my work <FiArrowUpRight aria-hidden="true" /></Link>
          <a className="editorial-link" href={mediaKitUrl} target="_blank" rel="noopener noreferrer">View media kit <FiArrowUpRight aria-hidden="true" /></a></div>
      </section>
      <section id="summer-coverage" className="container home-utility" aria-labelledby="summer-coverage-heading">
        <div><h2 id="summer-coverage-heading">Summer 2026 archive</h2><p>From Tomb Raider King to The Cat and the Dragon.</p></div>
        <Link className="editorial-link" href="/watch#summer-coverage">Browse the archive <FiArrowUpRight aria-hidden="true" /></Link>
      </section>

      <section id="socials" className="social-section container reveal-section">
        <div className="section-heading"><h2>Find me online</h2></div>
        <div className="home-social-links">
          {socialLinks.map(({name, href, icon: Icon}) => <a key={name} href={href} target="_blank" rel="noopener noreferrer"><Icon aria-hidden="true" />{name}</a>)}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
