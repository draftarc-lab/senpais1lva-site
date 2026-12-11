import Image from "next/image";
import { FiArrowUpRight, FiPlay } from "react-icons/fi";

export type CreatorSample = {
  format: string;
  title: string;
  detail: string;
  href: string;
  action: string;
  bookableAs?: string;
  poster?: { src: string; width: number; height: number; platform: string };
  results?: readonly { value: string; label: string }[];
};

export default function CreatorSamples({
  heading,
  eyebrow,
  intro,
  samples,
}: {
  heading: string;
  eyebrow: string;
  intro?: string;
  samples: readonly CreatorSample[];
}) {
  return (
    <section id="work-samples" className="container page-section creator-samples" aria-labelledby="work-samples-heading">
      <div className="creator-samples-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id="work-samples-heading">{heading}</h2>
        {intro && <p className="creator-samples-intro">{intro}</p>}
      </div>
      <div className="creator-sample-grid">
        {samples.map((sample, index) => (
          <article className="creator-sample" key={sample.href}>
            <div className="creator-sample-label"><span aria-hidden="true">0{index + 1}</span>{sample.format}</div>
            {sample.poster && (
              <a className="creator-sample-poster" href={sample.href} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${sample.title} on ${sample.poster.platform}`}>
                <Image src={sample.poster.src} width={sample.poster.width} height={sample.poster.height} alt="" unoptimized />
                <span aria-hidden="true"><FiPlay /></span>
              </a>
            )}
            <h3>{sample.title}</h3>
            <p>{sample.detail}</p>
            {sample.results && (
              <ul className="creator-sample-results" aria-label="Results for this Reel">
                {sample.results.map(({ value, label }) => <li key={label}><strong>{value}</strong> {label}</li>)}
              </ul>
            )}
            {sample.bookableAs && <p className="creator-sample-bookable"><strong>Book:</strong> {sample.bookableAs}</p>}
            <a href={sample.href} target="_blank" rel="noopener noreferrer" className="editorial-link" aria-label={sample.action + ": " + sample.title}>
              {sample.action} <FiArrowUpRight aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
