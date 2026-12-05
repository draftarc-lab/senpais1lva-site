import Link from "next/link";
import { socialProfileUrls } from "../seo";
import TrackedLink from "./TrackedLink";

export default function LiveDetails({ showHighlights = true }: { showHighlights?: boolean }) {
  return <div className="live-details">
    <div className="hero-live"><strong>Live Tuesdays at 9 PM ET</strong>
      <TrackedLink event="live_youtube" className="primary-button live-primary" href={socialProfileUrls.youtube + "/streams"}>Watch live on YouTube</TrackedLink>
      <TrackedLink event="live_instagram" href={socialProfileUrls.instagram}>Also on Instagram</TrackedLink>
    </div>
    <div className="live-details-actions">
      <TrackedLink event="live_calendar" href="/senpais1lva-tuesday-live.ics" download>Add to calendar</TrackedLink>
      {showHighlights && <Link href="/watch/who-is-paying-for-all-this">Livestream highlights</Link>}
    </div>
  </div>;
}
