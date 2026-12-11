import type { Metadata } from "next";
import { FiBriefcase, FiDownload, FiMail } from "react-icons/fi";
import CreatorSamples from "../components/CreatorSamples";
import { mediaKitUrl } from "../audience";
import { animeMoneyReplay } from "../current-coverage";
import "../creator-proof.css";
import "../creator-entry.css";
import "./portfolio.css";
import PageHero from "../components/PageHero";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({
  title: "Work With Me",
  description: "Work with SenpaiS1lva on anime, manga, donghua, streaming, and convention coverage. See real work samples and download the media kit.",
  path: "/work-with-me",
});
const partnershipEmail = "animejay89@gmail.com";
const brief = ["Hi Silva,", "", "Brand / project:", "What you’d like me to make:", "Platform(s):", "Timing:", "Budget range (if known):", "", "Thanks!"].join("\r\n");
const partnershipHref = `mailto:${partnershipEmail}?subject=${encodeURIComponent("Partnership inquiry for SenpaiS1lva")}&body=${encodeURIComponent(brief)}`;

const audienceSnapshot = [
  { platform: "Instagram", views: "332K", count: "3,038", unit: "followers" },
  { platform: "YouTube", views: "184K", count: "2,428", unit: "subscribers" },
  { platform: "TikTok", views: "128K", count: "About 2,400", unit: "followers" },
] as const;

function PartnershipActions() {
  return <div className="creator-entry-actions">
    <a className="primary-button" href={partnershipHref}><FiMail aria-hidden="true" /> Email me about a project</a>
    <a className="editorial-link" href={mediaKitUrl} download>Download media kit (PDF) <FiDownload aria-hidden="true" /></a>
  </div>;
}
const services = ["Sponsored short-form videos", "Streaming and entertainment campaigns", "Product integrations", "Event and convention coverage", "Creator collaborations", "Long-term ambassadorships"];

const workSamples = [
  {
    format: "Short-form recommendation",
    title: "Cheat-Granting Mage vs. Overgeared",
    detail: "One wins on comedy, the other on the dub. I gave viewers a reason to pick each one.",
    href: "https://www.instagram.com/reel/DgNkUupAR-G/",
    action: "Watch the Reel",
    poster: { src: "/media/portfolio/overgeared-comparison.webp", width: 500, height: 888, platform: "Instagram" },
    results: [{ value: "39.7K", label: "accounts reached" }, { value: "1,456", label: "saves" }, { value: "220", label: "shares" }],
    bookableAs: "A sponsored Short",
  },
  {
    format: "Convention interview",
    title: "Guess the anime, badly explained",
    detail: "I interviewed Tony from Bar Sharks on the convention floor. I turned one question into a guessing game, and his tattoo somehow made it harder.",
    href: "https://www.instagram.com/reel/DgKr6-1N1oH/",
    action: "Watch the convention interview",
    poster: { src: "/media/portfolio/tony-convention.webp", width: 500, height: 889, platform: "Instagram" },
    bookableAs: "Convention coverage",
  },
  {
    format: "Livestream hosting",
    title: "Who Is Paying for All This?",
    detail: "I hosted a full anime discussion built around one question: who actually pays for the adventure? Cowboy Bebop and Campfire Cooking made very different cases.",
    href: animeMoneyReplay,
    action: "Watch the full replay",
    poster: { src: "/media/watch/anime-money-replay.webp", width: 800, height: 450, platform: "YouTube" },
    bookableAs: "Livestream integration",
  },
] as const;

export default function WorkWithMePage() {
  return <main id="main-content" className="inner-page work-page"><SiteHeader /><PageHero eyebrow="For brands & collaborators" title={<>Make something people <em>want to watch.</em></>} intro="I make anime, donghua, and gaming content for people who can smell a forced ad from three arcs away. If the fit is right, let’s make something they’d watch anyway." action={<PartnershipActions />} />
    <CreatorSamples eyebrow="Selected work" heading="Here’s what I make." intro="Examples from my own channels: in short form, on the convention floor, and live." samples={workSamples} />
    <section className="container page-section"><div className="brand-fit-grid"><article><FiBriefcase /><p className="eyebrow">Best fit</p><h2>Where I’m a good fit</h2><p>If I can show my audience why I’d actually use it or watch it, there’s something to work with.</p><p>I also cover donghua, including 2D Chinese animation for fans who don’t know where to start.</p></article><div className="service-list">{services.map((service, index) => <div key={service}><span>0{index + 1}</span><strong>{service}</strong></div>)}</div></div></section>
    <section className="container work-audience-section" aria-labelledby="work-audience-title">
      <div className="work-audience-heading"><p className="eyebrow">Audience snapshot</p><h2 id="work-audience-title">Who watches my work</h2><p>Anime and donghua fans come for show picks, character debates, and the Tuesday live.</p></div>
      <dl className="creator-audience-grid">
        {audienceSnapshot.map((item) => <div key={item.platform}>
          <dt>{item.platform}</dt>
          <dd><strong>{item.views}</strong> views<small>{item.count} {item.unit}</small></dd>
        </div>)}
      </dl>
      <p className="creator-audience-caption">Views are per platform over 28 days, not unique viewers. Audience counts checked <time dateTime="2026-12-08">Dec 8, 2026</time>.</p>
    </section>
    <section className="container process-section"><div className="page-section-heading"><div><p className="eyebrow">How it works</p><h2>How we’d work together</h2></div></div><div className="process-grid"><article><span>01</span><h3>Fit</h3><p>Tell me what you’re promoting and who it’s for. I’ll tell you if it fits.</p></article><article><span>02</span><h3>Concept</h3><p>I’ll pitch a format and an angle before we shoot.</p></article><article><span>03</span><h3>Delivery</h3><p>We agree on what I’ll make, where it’ll run, and when it’s due.</p></article></div></section>
    <section className="contact-panel"><div className="container contact-panel-inner"><div><p className="eyebrow">Partnership inquiries</p><h2>Tell me what you have in mind.</h2><p className="contact-panel-note">Tell me what you’re planning. The email has a few prompts to get you started.</p></div><PartnershipActions /></div></section><SiteFooter /></main>;
}
