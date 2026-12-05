import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import PageHero from "../components/PageHero";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { pageMetadata } from "../seo";
import { notes } from "./data";

export const metadata: Metadata = pageMetadata({
  title: "Senpai Notes",
  description: "Concise anime and donghua commentary from SenpaiS1lva through psychology, philosophy, sociology, history, and culture.",
  path: "/senpai-notes",
});

export default function SenpaiNotesPage() {
  return <main id="main-content" className="inner-page notes-page"><SiteHeader /><PageHero eyebrow="The written side" title={<>Senpai <em>Notes.</em></>} intro="I’ll go from Jet’s grocery bill to tournament arcs that feel like church. Depends what I can’t stop thinking about that week." />
    <section className="container notes-index-intro"><div>{Array.from(new Set(notes.map((note) => note.category))).map((category) => <span key={category}>{category}</span>)}</div></section>
    <section className="container notes-grid">{notes.map((note, index) => <Link className="note-card" href={`/senpai-notes/${note.slug}`} key={note.slug}><span>{String(index + 1).padStart(2, "0")}</span><small>{note.category} · {note.readingTime}</small><h2>{note.title}</h2><p>{note.summary}</p><div className="note-card-meta"><time dateTime={note.publishDate}>{note.publishDate}</time>{note.updatedDate && <time dateTime={note.updatedDate}>Updated {note.updatedDate}</time>}</div><strong>{note.question}</strong><FiArrowUpRight aria-hidden="true" /></Link>)}</section>
    <section className="notes-manifesto"><div className="container"><p className="eyebrow">More on video</p><blockquote>Sometimes I’ve got a whole page to say about a scene. Sometimes I just need 45 seconds and a mic.</blockquote><Link className="editorial-link" href="/watch">Watch my clips <FiArrowUpRight /></Link></div></section><SiteFooter /></main>;
}
