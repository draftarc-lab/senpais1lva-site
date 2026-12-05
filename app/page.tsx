import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { FiArrowRight, FiArrowUpRight, FiBookOpen, FiBriefcase, FiDownload, FiMail, FiPlay, FiSearch } from "react-icons/fi";
import { mediaKitUrl } from "./audience";
import CoverageGrid from "./components/CoverageGrid";
import LiveDetails from "./components/LiveDetails";
import TrackedLink from "./components/TrackedLink";
import EditorialMotion from "./components/EditorialMotion";
import "./editorial-home.css";
import FeaturedVideoGrid from "./components/FeaturedVideoGrid";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { coverageIntro, leadVideo, selectedWorkVideos, summerCoverage } from "./coverage";
import { creatorProfile, currentCreatorSignal, featuredCreatorStatusItems } from "./creator";
import { pageMetadata, socialProfileUrls } from "./seo";
import { featuredNotes } from "./senpai-notes/data";

export const metadata: Metadata = pageMetadata({
  title: "Anime has more to say",
  description: "Anime and donghua takes, recommendations, and Tuesday livestreams from SenpaiS1lva.",
  path: "/",
});

const partnershipEmail = "animejay89@gmail.com";

const socialLinks = [
  { name: "YouTube", handle: "@SenpaiS1lva", description: "Shorts, longer breakdowns, and the full Tuesday live.", href: socialProfileUrls.youtube, icon: FaYoutube, priority: true },
  { name: "TikTok", handle: "@senpais1lva", description: "Quick takes, recommendations, and the anime moments we need to talk about.", href: socialProfileUrls.tiktok, icon: FaTiktok, priority: true },
  { name: "Instagram", handle: "@senpais1lva", description: "Reels, livestream highlights, and conversations that keep going in the comments.", href: socialProfileUrls.instagram, icon: FaInstagram, priority: false },
  { name: "Facebook", handle: "SenpaiS1lva", description: "Clips, community discussion, and a little organized anime chaos.", href: socialProfileUrls.facebook, icon: FaFacebookF, priority: false },
];

const topics = ["Anime", "Donghua", "Philosophy", "Culture"];

const partnerships = ["Sponsored short-form", "Streaming campaigns", "Product integrations", "Events & conventions", "Creator collaborations", "Brand ambassadorships"];

const commandLinks = [
  { label: "Watch", meta: "Video hub", href: "/watch" },
  { label: "Notes", meta: "Deep talk", href: "/senpai-notes" },
  { label: "Recs", meta: "Taste map", href: "/recommendations" },
  { label: "Start Here", meta: "Featured picks", href: "#featured" },
];

const fanPaths = [
  { kicker: "Find your next obsession", title: "I need something to watch tonight", copy: "Open mood-first anime and donghua picks when you want a real recommendation without digging through another recycled list.", href: "/recommendations", cta: "Find your next watch", icon: FiSearch },
  { kicker: "Go beneath the animation", title: "I want the deeper take", copy: "Read notes that unpack culture, psychology, philosophy, and the ideas that stay with you after the episode ends.", href: "/senpai-notes", cta: "Read Senpai Notes", icon: FiBookOpen },
  { kicker: "Build something worth watching", title: "I want to collaborate", copy: "See partnership paths for anime, gaming, entertainment, tech, and culture-forward teams that want a creator with a point of view.", href: "/work-with-me", cta: "View collab options", icon: FiBriefcase },
];

const trustProof = [
  { label: "Content lanes", value: "Analysis, recommendations, culture, psychology & philosophy" },
  { label: "Platform presence", value: "YouTube, TikTok, Instagram & Facebook" },
  { label: "Audience fit", value: "Curious anime and donghua fans who want more than surface-level takes" },
  { label: "Partnership style", value: "Creator-led integrations, campaigns, events & collaborations" },
];

export default function Home() {
  return (
    <main id="main-content" className="site-shell editorial-home">
      <SiteHeader />
      <EditorialMotion />

      <section id="top" className="hero container">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Anime, culture & conversation</p>
          <h1>Anime has<br /><em>more to say.</em></h1>
          <p className="hero-intro">Anime and donghua takes on what works, what doesn’t, and why we’re still arguing after the credits.</p>
          <div className="editorial-ctas">
          <div className="hero-actions">
            <TrackedLink event="homepage_featured_clip" className="primary-button" href={leadVideo.url} target="_blank" rel="noopener noreferrer"><FiPlay aria-hidden="true" /> Start here: Cowboy Bebop</TrackedLink>
          </div>
          <div className="hero-follow-links" aria-label="Follow SenpaiS1lva">
            <TrackedLink event="instagram_follow" className="text-link hero-secondary-link" href={socialProfileUrls.instagram} target="_blank" rel="noopener noreferrer">Follow on Instagram</TrackedLink>
            <TrackedLink event="youtube_subscribe" className="text-link hero-secondary-link" href={socialProfileUrls.youtube} target="_blank" rel="noopener noreferrer">Subscribe on YouTube</TrackedLink>
          </div>
          </div>
          <p className="creator-lane-signal" aria-label={`${currentCreatorSignal.label}: ${currentCreatorSignal.value}`}>
            <span>{currentCreatorSignal.label}</span>
            {currentCreatorSignal.value}
          </p>
        </div>
        <figure className="editorial-portrait">
          <Image src="/senpais1lva-on-stream.webp" alt="Silva speaking on his livestream" width={900} height={532} priority unoptimized />
          <span className="editorial-sweep" aria-hidden="true" />
          <figcaption><span>From the livestream<strong>Meet Silva</strong></span><span>SenpaiS1lva</span></figcaption>
        </figure>
        <div className="editorial-live"><span className="on-air-dot" aria-hidden="true" /><LiveDetails /></div>
        <nav className="command-strip" aria-label="Creator command center">
          <span className="command-status"><i aria-hidden="true" /> Explore</span>
          <div className="command-track">
            {commandLinks.map((item, index) => <Link href={item.href} key={item.label}><small>0{index + 1} · {item.meta}</small><strong>{item.label}</strong><FiArrowUpRight aria-hidden="true" /></Link>)}
          </div>
        </nav>
      </section>

      <section className="container editorial-frame" data-editorial-frame aria-labelledby="money-series-heading">
        <div className="section-heading">
          <div><p className="eyebrow">From the livestream</p><h2 id="money-series-heading">Who Is Paying for All This?</h2></div>
          <Link className="editorial-link" href="/watch/who-is-paying-for-all-this">Explore the series <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
        <p className="editorial-deck">Two anime, two very different grocery budgets.</p>
        <div className="editorial-clip-grid">
          <TrackedLink event="series_cowboy_bebop" href={leadVideo.url} target="_blank" rel="noopener noreferrer" className="editorial-clip">
            <span aria-hidden="true" className="editorial-cover">No beef?</span><small>01 · Cowboy Bebop</small><strong>Bell peppers &amp; beef</strong><span className="clip-action">Watch clip <FiArrowUpRight aria-hidden="true" /></span>
          </TrackedLink>
          <TrackedLink event="series_campfire_cooking" href="https://www.instagram.com/reel/DghxDgZRvNL/" target="_blank" rel="noopener noreferrer" className="editorial-clip">
            <span aria-hidden="true" className="editorial-cover">Who pays?</span><small>02 · Campfire Cooking</small><strong>Dinner isn’t free</strong><span className="clip-action">Watch clip <FiArrowUpRight aria-hidden="true" /></span>
          </TrackedLink>
        </div>
      </section>

      <section className="container editorial-frame editorial-watchlist" data-editorial-frame aria-labelledby="editorial-watchlist-heading">
        <div className="section-heading"><div><p className="eyebrow">Silva’s picks</p><h2 id="editorial-watchlist-heading">Pick your next watch.</h2></div><Link className="editorial-link" href="/recommendations#season-picks">See my fall picks <FiArrowUpRight aria-hidden="true" /></Link></div>
        <Link href="/watch#donghua-pick"><span aria-hidden="true">01</span><strong>Lord of Mysteries</strong><small>Donghua</small></Link>
        <Link href="/recommendations#quick-picks"><span aria-hidden="true">02</span><strong>NANA</strong><small>Drama</small></Link>
        <Link href="/recommendations#quick-picks"><span aria-hidden="true">03</span><strong>Gundam Wing</strong><small>Mecha</small></Link>
      </section>

      <section id="topics" className="topic-rail" aria-label="Topics covered">
        <div className="container topic-inner">
          <span className="topic-label">What I cover</span>
          <div className="topic-list">{topics.map((topic, index) => <span key={topic}>{topic}{index < topics.length - 1 && <i aria-hidden="true">✦</i>}</span>)}</div>
        </div>
      </section>

      <section id="featured" className="featured-section container reveal-section">
        <div className="section-heading">
          <div><p className="eyebrow">Start here</p><h2>Three ways into SenpaiS1lva.</h2></div>
          <p className="section-note">A livestream laugh, an anime debate, and one donghua I won’t stop recommending.</p>
        </div>
        <FeaturedVideoGrid videos={selectedWorkVideos} limit={3} variant="home" />
      </section>

      <section className="fan-section container reveal-section" aria-labelledby="fan-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Choose your doorway</p><h2 id="fan-heading">What kind of fan are you?</h2></div>
          <p className="section-note">No wrong answer. Just a better place to start.</p>
        </div>
        <div className="fan-grid">
          {fanPaths.map((path, index) => { const Icon = path.icon; return <Link className="fan-card" href={path.href} key={path.title}>
            <span className="fan-number">0{index + 1}</span><Icon aria-hidden="true" /><small>{path.kicker}</small><h3>{path.title}</h3><p>{path.copy}</p><strong>{path.cta} <FiArrowRight aria-hidden="true" /></strong>
          </Link>; })}
        </div>
      </section>

      <section id="about" className="start-section container reveal-section">
        <div className="start-visual">
          <Image className="about-photo" src="/senpais1lva-profile.webp" alt="SenpaiS1lva anime creator artwork" fill sizes="(max-width: 800px) 100vw, 50vw" unoptimized />
          <div className="start-stamp"><span>MEET</span><strong>SILVA</strong></div>
        </div>
        <div className="start-copy">
          <p className="eyebrow">Creator · Host · Your anime senpai</p>
          <h2>Thoughtful anime talk without losing the fun.</h2>
          <p>{creatorProfile.name} is a creator, host, and anime and donghua commentator. The channel moves between culture, psychology, philosophy, recommendations, and the conversations that make fandom feel alive.</p>
          <div className="creator-role-list" aria-label="SenpaiS1lva creator focus areas">
            {creatorProfile.roles.map((role) => <span key={role}>{role}</span>)}
            {creatorProfile.focus.slice(0, 3).map((focus) => <span key={focus}>{focus}</span>)}
          </div>
          <div className="creator-status-grid" aria-label="Current SenpaiS1lva creator status">
            {featuredCreatorStatusItems.map((item) => (
              <Link className="creator-status-card" href={item.href ?? "/about"} key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
                {item.cta && <small>{item.cta} <FiArrowUpRight aria-hidden="true" /></small>}
              </Link>
            ))}
          </div>
          <div className="start-links">
            <Link className="editorial-link" href="/about">Read the full About <FiArrowUpRight aria-hidden="true" /></Link>
            <a className="editorial-link editorial-link--quiet" href={mediaKitUrl} target="_blank" rel="noopener noreferrer">View media kit <FiArrowUpRight aria-hidden="true" /></a>
            <a className="editorial-link editorial-link--quiet" href={socialProfileUrls.youtube} target="_blank" rel="noopener noreferrer">Explore YouTube <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="notes-teaser reveal-section" aria-labelledby="notes-teaser-heading">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">From Senpai Notes</p><h2 id="notes-teaser-heading">Keep following the thought.</h2></div>
            <Link className="editorial-link" href="/senpai-notes">Read every note <FiArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="notes-scroller" aria-label="Featured Senpai Notes">
            {featuredNotes.map((note, index) => <Link className="note-teaser-card" href={`/senpai-notes/${note.slug}`} key={note.slug}>
              <span>0{index + 1}</span><small>{note.category} · {note.readingTime}</small><h3>{note.title}</h3><p>{note.homepageSummary ?? note.summary}</p><strong>Continue the thought <FiArrowUpRight aria-hidden="true" /></strong>
            </Link>)}
          </div>
        </div>
      </section>

      <section id="partnerships" className="partner-section reveal-section">
        <div className="container partner-inner">
          <div className="partner-copy"><p className="eyebrow">For brands & collaborators</p><h2>Make something the audience actually wants to watch.</h2><p>SenpaiS1lva partners best with anime, entertainment, gaming, technology, lifestyle, and culture-forward brands that respect the audience and want an authentic creator voice.</p><div className="trust-grid">{trustProof.map((item) => <div key={item.label}><span>{item.label}</span><strong>{item.value}</strong></div>)}</div></div>
          <div className="partner-panel">
            <div className="partner-panel-heading"><FiBriefcase aria-hidden="true" /><span>Partnership formats</span></div>
            <ul>{partnerships.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="partner-actions">
              <a className="primary-button" href={`mailto:${partnershipEmail}?subject=Partnership%20Inquiry%20for%20SenpaiS1lva`}><FiMail aria-hidden="true" /> Partnership inquiry</a>
              <a className="media-kit-link" href={mediaKitUrl} target="_blank" rel="noopener noreferrer"><FiDownload aria-hidden="true" /> View media kit</a>
            </div>
          </div>
        </div>
      </section>

      <section id="summer-coverage" className="donghua-section container reveal-section" aria-labelledby="summer-coverage-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">From the archive</p>
            <h2 id="summer-coverage-heading">Summer 2026 Coverage</h2>
          </div>
          <p className="section-note">{coverageIntro}</p>
        </div>
        <CoverageGrid entries={summerCoverage} />
      </section>

      <section id="socials" className="social-section container reveal-section">
        <div className="section-heading"><div><p className="eyebrow">Find SenpaiS1lva</p><h2>Choose your platform.</h2></div><p className="section-note">Same Senpai. Different flavor.<br />Pick the feed that fits you.</p></div>
        <div className="social-grid">
          {socialLinks.map((social, index) => { const Icon = social.icon; return (
            <a className={`social-card ${social.priority ? "social-card--primary" : "social-card--secondary"}`} key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Open SenpaiS1lva on ${social.name}`}>
              <span className="social-index">0{index + 1}</span><Icon className="social-icon" aria-hidden="true" /><span className="social-info"><strong>{social.name}</strong><small>{social.handle}</small><span>{social.description}</span></span><FiArrowUpRight className="arrow" aria-hidden="true" />
            </a>
          ); })}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
