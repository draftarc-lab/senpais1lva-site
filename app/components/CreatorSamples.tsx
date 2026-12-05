import { FiArrowUpRight } from "react-icons/fi";

export type CreatorSample = {
  format: string;
  title: string;
  detail: string;
  href: string;
  action: string;
  bookableAs?: string;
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
            <h3>{sample.title}</h3>
            <p>{sample.detail}</p>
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
