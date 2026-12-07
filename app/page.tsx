import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { FiArrowRight } from "react-icons/fi";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { pageMetadata } from "./seo";
import "./home-landing.css";

export const metadata: Metadata = pageMetadata({
  title: "Anime has more to say",
  description: "Anime and donghua takes, recommendations, and Tuesday livestreams from SenpaiS1lva.",
  path: "/",
});

const contents = [
  { href: "/explore", label: "Watch & explore", detail: "Clips, livestreams, and where to start" },
  { href: "/recommendations", label: "Get recommendations", detail: "Find your next anime or donghua" },
  { href: "/senpai-notes", label: "Read Senpai Notes", detail: "The takes that need more than a minute" },
  { href: "/about", label: "Meet Silva", detail: "A little about me and what I watch" },
];

export default function Home() {
  return (
    <main id="main-content" className="site-shell home-landing">
      <SiteHeader />
      <section className="container home-landing-intro" aria-labelledby="home-title">
        <div>
          <p className="eyebrow">Silva · Anime &amp; donghua</p>
          <h1 id="home-title">Anime has <em>more to say.</em></h1>
          <p className="home-landing-deck">I talk anime and donghua: what hit, what didn’t, and which characters are still getting on my nerves.</p>
          <Link className="primary-button home-landing-action" href="/work-with-me">
            Work with me <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
        <Image className="home-landing-portrait" src="/senpais1lva-on-stream.webp" alt="Silva speaking on his livestream" width={900} height={532} unoptimized />
      </section>
      <nav className="container home-landing-contents" aria-labelledby="home-contents-title">
        <h2 id="home-contents-title">Start here</h2>
        <ul>
          {contents.map(({ href, label, detail }) => (
            <li key={href}>
              <Link href={href}><strong>{label}</strong><span>{detail}</span><FiArrowRight aria-hidden="true" /></Link>
            </li>
          ))}
        </ul>
      </nav>
      <SiteFooter />
    </main>
  );
}
