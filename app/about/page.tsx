import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import CreatorSamples from "../components/CreatorSamples";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { pageMetadata } from "../seo";
import "../creator-proof.css";

export const metadata: Metadata = pageMetadata({
  title: "Meet Silva",
  description: "Meet Silva, the creator behind SenpaiS1lva. Get to know his anime and donghua takes through Gundam Wing, NANA, and Cowboy Bebop.",
  path: "/about",
  image: "/senpais1lva-social-card.jpg",
});

const aboutSamples = [
  {
    format: "Character analysis",
    title: "Who is Trowa Barton, really?",
    detail: "A pilot with no name takes somebody else’s. What he chooses to fight for tells me more than the name ever did.",
    href: "https://www.youtube.com/shorts/oWIB7PY9i7k",
    action: "Watch the Gundam Wing breakdown",
  },
  {
    format: "How my taste changed",
    title: "NANA made me watch differently",
    detail: "I used to skip shows like NANA. Now it’s the reason I pay more attention to the quieter moments in Dungeon Meshi.",
    href: "https://www.youtube.com/shorts/QHo8wWQtYsE",
    action: "Watch the NANA clip",
  },
  {
    format: "From the livestream",
    title: "Bell peppers and beef. No beef.",
    detail: "Jet serves dinner and tells you everything you need to know about the crew’s finances. Spike would probably prefer the beef.",
    href: "https://www.youtube.com/shorts/qGoi1rod_TI",
    action: "Watch the Cowboy Bebop clip",
  },
] as const;

export default function AboutPage() {
  return (
    <main id="main-content" className="inner-page about-page creator-proof">
      <SiteHeader />
      <header className="container creator-about-hero">
        <div>
          <p className="eyebrow">Jonathan · Creator &amp; host</p>
          <h1>I’m <em>Silva.</em></h1>
          <p className="creator-about-copy">I’m a seinen guy with a soft spot for isekai, and I rewatch Gundam Wing every year. I talk anime and donghua, and I’m usually the friend who keeps the argument going after the credits.</p>
          <p className="creator-about-copy">I’ll tell you when the fights are good. I’m more interested in why a character makes a choice you can’t stop arguing about.</p>
        </div>
        <figure className="creator-proof-portrait">
          <Image src="/senpais1lva-on-stream.webp" alt="Silva speaking on his Gundam Wing livestream" width={900} height={532} priority unoptimized />
          <figcaption>From the Gundam Wing livestream</figcaption>
        </figure>
      </header>
      <CreatorSamples eyebrow="Start here" heading="Get to know me in three clips." samples={aboutSamples} />
      <section className="page-cta">
        <div className="container">
          <p>I go live Tuesdays at 9 PM ET. The full show is on YouTube, and I’m also on Instagram.</p>
          <Link className="primary-button" href="/watch">See more clips <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
