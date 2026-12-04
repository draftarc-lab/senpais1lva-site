import Link from "next/link";
import { socialProfileUrls } from "../seo";
import TrackedLink from "./TrackedLink";

export default function LiveDetails() {
  return <div className="live-details">
    <p className="hero-live"><strong>Live Tuesdays at 9 PM ET</strong><span>
      <TrackedLink event="live_youtube" href={socialProfileUrls.youtube + "/streams"}>YouTube</TrackedLink> &amp;{" "}
      <TrackedLink event="live_instagram" href={socialProfileUrls.instagram}>Instagram</TrackedLink>
    </span></p>
    <div className="live-details-actions">
      <TrackedLink event="live_calendar" href="/senpais1lva-tuesday-live.ics" download>Add to calendar</TrackedLink>
      <Link href="/watch/who-is-paying-for-all-this">Latest live highlights</Link>
    </div>
  </div>;
}
