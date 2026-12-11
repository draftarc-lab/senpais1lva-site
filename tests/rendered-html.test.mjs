import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

async function renderPath(pathname) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  const response = await worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  return response;
}

test("renders phase 3 creator authority on Explore", async () => {
  const response = await renderPath("/explore");
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.doesNotMatch(html, /16\.5K/);
  assert.match(html, /I still rewatch Gundam Wing every year/);
  assert.match(html, /More about me/);
  assert.match(html, /View media kit/);
  assert.match(html, /Watch the Cowboy Bebop clip/);
  assert.doesNotMatch(html, /creator-trust-strip/);
  assert.doesNotMatch(html, /audience-section/);
});

test("renders route-specific metadata and structured data", async () => {
  const homeResponse = await renderPath("/");
  const watchResponse = await renderPath("/watch");
  const noteResponse = await renderPath("/senpai-notes/tournament-arcs-and-ritual");
  const homeHtml = await homeResponse.text();
  const watchHtml = await watchResponse.text();
  const noteHtml = await noteResponse.text();

  assert.equal(homeResponse.status, 200);
  assert.match(homeResponse.headers.get("content-type") ?? "", /^text\/html\b/i);
  assert.match(homeHtml, /<title>Anime has more to say \| SenpaiS1lva<\/title>/);
  assert.match(homeHtml, /<meta name="description" content="Anime and donghua takes, recommendations, and Tuesday livestreams from SenpaiS1lva\."\/>/);
  assert.match(homeHtml, /<link rel="canonical" href="https:\/\/senpais1lva\.com\/"/);
  assert.match(homeHtml, /"@type":"WebSite"/);
  assert.match(homeHtml, /"@type":"Person"/);
  assert.doesNotMatch(homeHtml, /"@type":"Organization"/);
  assert.match(homeHtml, /<meta property="og:title" content="Anime has more to say \| SenpaiS1lva"\/>/);
  assert.match(homeHtml, /<meta property="og:description" content="Anime and donghua takes, recommendations, and Tuesday livestreams from SenpaiS1lva\."\/>/);
  assert.match(homeHtml, /<meta property="og:url" content="https:\/\/senpais1lva\.com\/"\/>/);
  assert.match(homeHtml, /<meta property="og:image" content="https:\/\/senpais1lva\.com\/senpais1lva-social-card\.jpg"\/>/);
  assert.match(homeHtml, /<meta property="og:image:width" content="1200"\/>/);
  assert.match(homeHtml, /<meta property="og:image:height" content="630"\/>/);
  assert.match(homeHtml, /<meta property="og:image:alt" content="SenpaiS1lva anime creator artwork with the Anime has more to say tagline"\/>/);
  assert.match(homeHtml, /<meta name="twitter:card" content="summary_large_image"\/>/);
  assert.match(homeHtml, /<meta name="twitter:title" content="Anime has more to say \| SenpaiS1lva"\/>/);
  assert.match(homeHtml, /<meta name="twitter:image" content="https:\/\/senpais1lva\.com\/senpais1lva-social-card\.jpg"\/>/);
  assert.match(homeHtml, /<meta name="twitter:image:alt" content="SenpaiS1lva anime creator artwork with the Anime has more to say tagline"\/>/);
  assert.match(homeHtml, /<meta name="theme-color" content="#050505"\/>/);
  assert.match(homeHtml, /<meta name="application-name" content="SenpaiS1lva"\/>/);
  assert.match(watchHtml, /<title>Watch \| SenpaiS1lva<\/title>/);
  assert.match(watchHtml, /<link rel="canonical" href="https:\/\/senpais1lva\.com\/watch"/);
  assert.match(noteHtml, /"@type":"Article"/);
  assert.match(noteHtml, /"@type":"BreadcrumbList"/);
});

test("brand spelling and current-content dates stay clean", async () => {
  const homeResponse = await renderPath("/");
  const watchResponse = await renderPath("/watch");
  const workResponse = await renderPath("/work-with-me");
  const aboutResponse = await renderPath("/about");
  const homeHtml = await homeResponse.text();
  const renderedHtml = [homeHtml, await watchResponse.text(), await workResponse.text(), await aboutResponse.text()].join("\n");
  const structuredDataSource = await readFile(new URL("../app/structured-data.ts", import.meta.url), "utf8");
  const seoSource = await readFile(new URL("../app/seo.ts", import.meta.url), "utf8");
  const coverageSource = await readFile(new URL("../app/coverage.ts", import.meta.url), "utf8");

  assert.equal(homeResponse.status, 200);
  assert.match(homeHtml, /SenpaiS1lva/);
  assert.match(homeHtml, /"alternateName":"SenpaiS1lva"/);
  assert.match(homeHtml, /"https:\/\/m\.youtube\.com\/@SenpaiS1lva"/);
  assert.match(homeHtml, /"https:\/\/www\.tiktok\.com\/@senpais1lva"/);
  assert.match(homeHtml, /"https:\/\/www\.facebook\.com\/share\/17zHw4CU8B\/\?mibextid=wwXIfr"/);
  assert.match(homeHtml, /"https:\/\/www\.instagram\.com\/senpais1lva\?igsh=Z3YzMnU5bXFyNHdv&amp;utm_source=qr"/);
  assert.match(seoSource, /youtube: "https:\/\/m\.youtube\.com\/@SenpaiS1lva"/);
  assert.match(seoSource, /tiktok: "https:\/\/www\.tiktok\.com\/@senpais1lva"/);
  assert.match(seoSource, /facebook: "https:\/\/www\.facebook\.com\/share\/17zHw4CU8B\/\?mibextid=wwXIfr"/);
  assert.match(seoSource, /instagram: "https:\/\/www\.instagram\.com\/senpais1lva\?igsh=Z3YzMnU5bXFyNHdv&utm_source=qr"/);
  assert.doesNotMatch(structuredDataSource, /"@type": "Organization"|"@type":"Organization"/);
  assert.doesNotMatch(renderedHtml, /SenpaiSilva|Senpai Silva|SenpaiSIlva|SenpaiS1iva/);
  assert.doesNotMatch(renderedHtml, /Last updated|July 2026|August 2026|Updated August|Updated July/);
  assert.doesNotMatch(structuredDataSource, /updated July 2026|Last updated|August 2026/);
  assert.doesNotMatch(coverageSource, /coverageLastUpdated|lastUpdated|August 2026|Last updated/);
});

test("renders verified work with me proof without visible raw email text", async () => {
  const response = await renderPath("/work-with-me");
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /Who watches my work/);
  assert.match(html, /<main[^>]*class="inner-page work-page"/);
  assert.equal((html.match(/>Download media kit \(PDF\)/g) ?? []).length, 2);
  assert.equal((html.match(/<a(?=[^>]*href="\/media\/senpais1lva-media-kit\.pdf")(?=[^>]*\bdownload(?:[\s=>]))[^>]*>/g) ?? []).length, 2);
  assert.doesNotMatch(html, /beacons\.ai/);
  assert.match(html.replace(/<!--[^>]*-->|<[^>]*>/g, ""), /39\.7K accounts reached/);
  assert.doesNotMatch(html, /16\.5K/);
  assert.match(html, /Email me about a project/);
  assert.doesNotMatch(html, />animejay89@gmail\.com</);
});

test("renders recommendations route with the phase 4 discovery shell", async () => {
  const response = await renderPath("/recommendations");
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /Intent-first shelves/);
  assert.match(html, /Anime \+ donghua/);
  assert.match(html, /Loading recommendations/);
});

test("renders senpai notes with metadata and related content paths", async () => {
  const indexResponse = await renderPath("/senpai-notes");
  const indexHtml = await indexResponse.text();
  const detailResponse = await renderPath("/senpai-notes/tournament-arcs-and-ritual");
  const detailHtml = await detailResponse.text();

  assert.equal(indexResponse.status, 200);
  assert.match(indexHtml, /Jet’s grocery bill/);
  assert.match(indexHtml, /Updated[\s\S]*2026-07-21/);
  assert.equal(detailResponse.status, 200);
  assert.match(detailHtml, /Keep exploring/);
  assert.match(detailHtml, /Follow the thread/);
  assert.match(detailHtml, /Related note/);
  assert.match(detailHtml, /Find your next watch/);
});

test("recommendation filters are url-aware, accessible, and resettable", async () => {
  const source = await readFile(new URL("../app/components/RecommendationExplorer.tsx", import.meta.url), "utf8");

  assert.match(source, /useSearchParams/);
  assert.match(source, /aria-pressed/);
  assert.match(source, /No current recommendation matches those filters/);
  assert.match(source, /Reset filters/);
});

test("renders robots, sitemap, and accessible 404", async () => {
  const robots = await renderPath("/robots.txt");
  const sitemap = await renderPath("/sitemap.xml");
  const missing = await renderPath("/missing-page-for-tests");
  const robotsText = await robots.text();
  const sitemapText = await sitemap.text();
  const missingHtml = await missing.text();

  assert.equal(robots.status, 200);
  assert.match(robotsText, /Sitemap: https:\/\/senpais1lva\.com\/sitemap\.xml/);
  assert.equal(sitemap.status, 200);
  assert.ok(sitemapText.includes("https://senpais1lva.com/explore"));
  assert.match(sitemapText, /https:\/\/senpais1lva\.com\/senpai-notes\/tournament-arcs-and-ritual/);
  assert.equal(missing.status, 404);
  assert.match(missingHtml, /This page drifted off schedule/);
  assert.match(missingHtml, /Back home/);
});

test("navigation and coverage controls stay accessible and scoped", async () => {
  const headerSource = await readFile(new URL("../app/components/SiteHeader.tsx", import.meta.url), "utf8");
  const coverageSource = await readFile(new URL("../app/components/CoverageGrid.tsx", import.meta.url), "utf8");

  assert.match(headerSource, /aria-current/);
  assert.match(headerSource, /aria-label=\{open \? "Close navigation menu" : "Open navigation menu"\}/);
  assert.doesNotMatch(headerSource, /role="menu"|role="menuitem"/);
  assert.doesNotMatch(coverageSource, /"use client"/);
  assert.match(coverageSource, /senpai-pick-badge/);
  assert.doesNotMatch(coverageSource, /coverage-progress/);
});

test("mobile launch QA guardrails keep anchors, tap targets, and motion accessible", async () => {
  const headerSource = await readFile(new URL("../app/components/SiteHeader.tsx", import.meta.url), "utf8");
  const footerSource = await readFile(new URL("../app/components/SiteFooter.tsx", import.meta.url), "utf8");
  const globalCss = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  const coverageCss = await readFile(new URL("../app/donghua.css", import.meta.url), "utf8");

  assert.match(globalCss, /html \{ scroll-behavior: smooth; scroll-padding-top: 96px; \}/);
  assert.match(globalCss, /#summer-coverage, #featured, #about, #partnerships, #socials \{ scroll-margin-top: 96px; \}/);
  assert.match(globalCss, /@media \(max-width: 800px\)[\s\S]*body \{ padding-bottom: 88px; \}/);
  assert.match(globalCss, /\.editorial-link \{[\s\S]*min-height: 44px/);
  assert.match(globalCss, /\.media-kit-link \{[\s\S]*min-height: 44px/);
  assert.match(globalCss, /\.footer-socials a \{ width: 44px; height: 44px;/);
  assert.match(coverageCss, /\.donghua-card-cta \{[\s\S]*min-height: 44px/);
  assert.match(coverageCss, /\.coverage-stream-link \{[\s\S]*min-height: 44px/);
  assert.match(globalCss, /@media \(prefers-reduced-motion: reduce\)[\s\S]*scroll-behavior: auto[\s\S]*animation: none/);
  assert.match(headerSource, /aria-controls="mobile-navigation"/);
  assert.match(footerSource, /aria-label="Open SenpaiS1lva on YouTube"/);
  assert.match(footerSource, /aria-label="Open SenpaiS1lva on TikTok"/);
  assert.match(footerSource, /aria-label="Open SenpaiS1lva on Instagram"/);
  assert.match(footerSource, /aria-label="Open SenpaiS1lva on Facebook"/);
});

test("homepage hero logo hierarchy stays restrained and scoped", async () => {
  const css = await readFile(new URL("../app/donghua.css", import.meta.url), "utf8");
  const globalCss = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  assert.match(css, /\.hero-logo \{[^}]*width: min\(305px, 30vw\)/);
  assert.match(css, /@media \(max-width: 800px\)[\s\S]*\.hero-logo \{ width: min\(230px, 62vw\); \}/);
  assert.match(globalCss, /\.nav-logo \{/);
});

test("Explore uses the approved livestream still and keeps the paid art in the brand kit", async () => {
  const response = await renderPath("/explore");
  const html = await response.text();
  const sourceFiles = [
    "../app/EditorialExplore.tsx",
    "../app/layout.tsx",
    "../app/globals.css",
    "../app/coverage.ts",
    "../app/recommendations/data.ts",
    "../app/structured-data.ts",
    "../app/seo.ts",
  ];
  const source = (await Promise.all(sourceFiles.map((path) => readFile(new URL(path, import.meta.url), "utf8")))).join("\n");
  const requiredAssets = [
    "../public/senpais1lva-brand-art.jpeg",
    "../public/senpais1lva-avatar.webp",
    "../public/senpais1lva-profile.webp",
    "../public/senpais1lva-social-card.jpg",
    "../public/favicon.ico",
  ];

  assert.equal(response.status, 200);
  assert.match(html, /src="\/senpais1lva-on-stream\.webp"/);
  assert.match(html, /alt="Silva speaking on his livestream"/);
  assert.match(html, /data-editorial-frame/);
  assert.match(html, /Who Is Paying for All This\?/);
  assert.match(html, /Pick your next watch\./);
  assert.match(html, /src="\/senpais1lva-profile\.webp"/);
  assert.match(source, /senpais1lva-avatar\.webp/);
  assert.match(source, /senpais1lva-social-card\.jpg/);
  assert.doesNotMatch(source, /about-silva\.webp|nav-logo\.webp|og-image\.jpg|senpais1lva-logo\.jpeg/);

  for (const asset of requiredAssets) {
    const file = await stat(new URL(asset, import.meta.url));
    assert.ok(file.size > 10_000, `${asset} should contain a production brand asset`);
  }
});

test("Explore hero copy and secondary cta stay warm and accessible", async () => {
  const response = await renderPath("/explore");
  const html = await response.text();
  const css = await readFile(new URL("../app/hero-entry.css", import.meta.url), "utf8");
  const layoutSource = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");

  assert.equal(response.status, 200);
  assert.match(html, /<h1>Anime has<br\/><em>more to say\.<\/em><\/h1>/);
  assert.match(html, /class="text-link hero-secondary-link"/);
  assert.match(layoutSource, /import "\.\/hero-entry\.css";/);
  assert.match(css, /\.hero-intro \{[\s\S]*max-width: 435px;[\s\S]*margin-top: 36px;[\s\S]*line-height: 1\.76/);
  assert.match(css, /\.hero-actions \{[\s\S]*gap: 18px;[\s\S]*margin-top: 43px/);
  assert.match(css, /\.hero-secondary-link \{[\s\S]*min-height: 46px;[\s\S]*border: 1px solid rgba\(238,233,226,\.22\)/);
});

test("start-here links lead to an actual reel and the archive remains available", async () => {
  const response = await renderPath("/explore");
  const html = await response.text();
  const css = await readFile(new URL("../app/donghua.css", import.meta.url), "utf8");
  const watchResponse = await renderPath("/watch#summer-coverage");
  const watchHtml = await watchResponse.text();

  assert.equal(response.status, 200);
  assert.equal(watchResponse.status, 200);
  assert.match(html, /href="https:\/\/www\.instagram\.com\/reel\/DgcsfC-x6VU\/"/);
  assert.match(html, /Follow on Instagram/);
  assert.match(html, /Subscribe on YouTube/);
  assert.match(html, /Live Tuesdays at 9 PM ET/);
  assert.match(html, /href="\/watch#summer-coverage"/);
  assert.match(watchHtml, /id="summer-coverage"/);
  assert.match(css, /\.current-covering-strip \{[\s\S]*grid-template-columns: minmax\(0, 1fr\) auto;[\s\S]*border: 1px solid rgba\(238,233,226,\.24\)/);
  assert.match(css, /\.coverage-strip-cta \{[\s\S]*min-height: 32px;[\s\S]*border: 1px solid rgba\(238,233,226,\.2\)/);
});

test("Explore trims duplicate navigation without losing discovery links", async () => {
  const html = await (await renderPath("/explore")).text();
  assert.doesNotMatch(html, /command-strip|class="fan-section|Current lane|Choose your doorway/);
  for (const route of ["/watch", "/senpai-notes", "/recommendations#season-picks", "/work-with-me"]) {
    assert.ok(html.includes(`href="${route}"`), `homepage still links to ${route}`);
  }
});

test("Explore hierarchy puts featured work ahead of the archive", async () => {
  const response = await renderPath("/explore");
  const html = await response.text();
  const pageSource = await readFile(new URL("../app/EditorialExplore.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../app/donghua.css", import.meta.url), "utf8");

  assert.equal(response.status, 200);
  assert.ok(html.indexOf("id=\"featured\"") < html.indexOf("id=\"summer-coverage\""));
  assert.ok(html.indexOf("id=\"featured\"") < html.indexOf("id=\"about\""));
  assert.ok(html.indexOf("id=\"about\"") < html.indexOf("notes-teaser"));
  assert.ok(html.indexOf("notes-teaser") < html.indexOf("id=\"partnerships\""));
  assert.ok(html.indexOf("id=\"partnerships\"") < html.indexOf("id=\"socials\""));
  assert.match(html, /href="\/about"[\s\S]*More about me/);
  assert.doesNotMatch(html, /Orlando|16\.5K|\breactions?\b/i);
  assert.doesNotMatch(pageSource, /creator-trust-strip/);
  assert.doesNotMatch(pageSource, /className="audience-section/);
  assert.match(pageSource, /alt="SenpaiS1lva anime creator artwork"/);
  assert.match(css, /\.creator-proof \{[\s\S]*grid-template-columns: minmax\(150px, \.62fr\) minmax\(0, 1\.38fr\)/);
  assert.match(css, /@media \(max-width: 800px\)[\s\S]*\.creator-proof \{ grid-template-columns: 1fr; \}/);
});

test("the summer archive keeps older picks and fixes generic streaming links", async () => {
  const homeResponse = await renderPath("/explore");
  const homeHtml = await homeResponse.text();
  const watchResponse = await renderPath("/watch");
  const watchHtml = await watchResponse.text();

  assert.equal(homeResponse.status, 200);
  assert.equal(watchResponse.status, 200);
  assert.match(homeHtml, /Summer 2026 archive/);
  assert.match(homeHtml, /href="\/watch#summer-coverage"/);
  assert.match(watchHtml, /Summer 2026 Coverage/);
  assert.match(watchHtml, /Five anime picks from the Summer 2026 watch board/);
  assert.match(watchHtml, /Heroine\? Saint\? No, I(?:’|&#x27;|&apos;)m an All-Works Maid \(And Proud of It\)!/);
  assert.match(watchHtml, /The Exiled Heavy Knight Knows How to Game the System/);
  assert.match(watchHtml, /THE GHOST IN THE SHELL/);
  assert.match(watchHtml, /Tomb Raider King/);
  assert.match(watchHtml, /The Cat and the Dragon/);
  assert.match(watchHtml, /Senpai Pick/);
  assert.match(watchHtml, /The Solo Leveling comparisons are obvious, but I might actually like Jooheon more/);
  assert.match(watchHtml, /Watch on Crunchyroll/);
  assert.doesNotMatch(watchHtml, /href="https:\/\/www\.primevideo\.com\/"/);
  assert.doesNotMatch(watchHtml, /href="https:\/\/www\.crunchyroll\.com\/"/);
  assert.doesNotMatch(homeHtml, /The Chosen One/);
  assert.doesNotMatch(homeHtml, /Secrets of the Rivers/);
  assert.doesNotMatch(homeHtml, /Crowned in a Hundred Days/);
  assert.doesNotMatch(homeHtml, /Season focus|Coverage modes|Discovery lane|Best next step/);
  assert.ok(watchHtml.indexOf("Tomb Raider King") < watchHtml.indexOf("Heroine? Saint?"));
  assert.match(homeHtml, /Cheat-Granting Mage vs\. Overgeared/);
  assert.match(homeHtml, /Lord of Mysteries/);
  assert.match(homeHtml, /School works because it gives anime hierarchy, pressure, belonging/);
  assert.doesNotMatch(homeHtml, /The Exiled Heavy Knight Knows How to Game the System/);
  assert.match(watchHtml, /id="donghua-pick"/);
});

test("global error page exposes recovery controls", async () => {
  const source = await readFile(new URL("../app/error.tsx", import.meta.url), "utf8");

  assert.match(source, /Try again/);
  assert.match(source, /Back home/);
  assert.match(source, /aria-labelledby="error-heading"/);
});

test("watch series links published clips in order and the calendar stays Eastern", async () => {
  const page = await renderPath("/watch/who-is-paying-for-all-this");
  const body = await page.text();
  assert.equal(page.status, 200);
  assert.match(body, /DgcsfC-x6VU[\s\S]*#campfire-cooking[\s\S]*DghxDgZRvNL/);
  assert.match(body, /href="\/senpais1lva-tuesday-live\.ics"/);
  assert.doesNotMatch(body, /Heavyarms/);
  const calendar = await readFile(new URL("../public/senpais1lva-tuesday-live.ics", import.meta.url), "utf8");
  assert.match(calendar, /DTSTART;TZID=America\/New_York:20261208T210000\r\nRRULE:FREQ=WEEKLY;BYDAY=TU/);
  assert.match(calendar, /BEGIN:DAYLIGHT/);
  assert.match(calendar, /BEGIN:STANDARD/);
});

test("three recommendations render before the filter interface", async () => {
  const page = await renderPath("/recommendations");
  const body = await page.text();
  assert.equal(page.status, 200);
  const firstPicks = body.slice(body.indexOf("id=\"quick-picks\""), body.indexOf("Loading recommendations"));
  assert.match(firstPicks, /Lord of Mysteries/);
  assert.match(firstPicks, /NANA/);
  assert.match(firstPicks, /Gundam Wing/);
});

test("click endpoint accepts named events and rejects arbitrary data", async () => {
  const { default: worker } = await import("../dist/server/index.js");
  const POST = (request) => worker.fetch(request, {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
  const make = (body, origin = "https://www.senpais1lva.com") =>
    new Request("https://www.senpais1lva.com/api/click", {
      method: "POST", body, headers: { origin, "content-type": "application/x-www-form-urlencoded" },
    });
  assert.equal((await POST(make("event=instagram_follow"))).status, 204);
  assert.equal((await POST(make("event=youtube_subscribe", "https://other.example"))).status, 403);
  assert.equal((await POST(make("event=" + "x".repeat(130)))).status, 413);
  assert.equal((await POST(make("event=live_youtube&email=extra"))).status, 400);
  assert.equal((await POST(make("event=unknown"))).status, 400);
});

test("season picks are explicit and the archived picks are never sold as current coverage", async () => {
  const body = await (await renderPath("/recommendations")).text();
  const dataSource = await readFile(new URL("../app/recommendations/data.ts", import.meta.url), "utf8");
  const season = body.slice(body.indexOf('id="season-picks"'), body.indexOf('id="quick-picks"'));
  for (const title of ["Fool Night", "The World’s Strongest Witch", "Overgeared", "The Laid-Off Cheat-Granting Mage"]) assert.match(season, new RegExp(title));
  assert.match(season, /netflix\.com\/title\/81991076/);
  assert.match(dataSource, /groups: \["Summer 2026 Archive"\]/);
  assert.doesNotMatch(dataSource, /Currently Airing|actively covering right now/);
});

test("Watch and series advertise real, published clips and the Tuesday live gives YouTube priority", async () => {
  const home = await (await renderPath("/explore")).text();
  const watch = await (await renderPath("/watch")).text();
  const series = await (await renderPath("/watch/who-is-paying-for-all-this")).text();
  assert.match(home, /Live Tuesdays at 9 PM ET[\s\S]*Watch live on YouTube[\s\S]*Also on Instagram/);
  assert.match(home, /href="\/recommendations#season-picks"/);
  for (const id of ["tGZvM7Iv-LU", "P4H6qqfE43E", "QHo8wWQtYsE", "cbayak_pn0I"]) assert.ok(watch.includes(id));
  for (const id of ["TLQWib6mclo", "qGoi1rod_TI", "tGZvM7Iv-LU"]) assert.ok(series.includes(id));
});

test("About shows Silva’s real livestream portrait and three published entry points", async () => {
  const response = await renderPath("/about");
  const body = await response.text();
  assert.equal(response.status, 200);
  assert.match(body, /src="\/senpais1lva-on-stream\.webp"/);
  assert.match(body, /Get to know me in three clips/);
  for (const id of ["oWIB7PY9i7k", "QHo8wWQtYsE", "qGoi1rod_TI"]) assert.ok(body.includes(id));
});

test("Work samples precede the pitch, and the anime money note links both directions", async () => {
  const work = await (await renderPath("/work-with-me")).text();
  assert.ok(work.indexOf('id="work-samples"') >= 0);
  assert.ok(work.indexOf('id="work-samples"') < work.indexOf("Sponsored short-form videos"));
  for (const id of ["DgNkUupAR-G", "DgKr6-1N1oH", "TLQWib6mclo"]) assert.ok(work.includes(id));
  const path = "/senpai-notes/who-is-paying-for-all-this";
  const index = await (await renderPath("/senpai-notes")).text();
  const noteResponse = await renderPath(path);
  const note = await noteResponse.text();
  const series = await (await renderPath("/watch/who-is-paying-for-all-this")).text();
  assert.equal(noteResponse.status, 200);
  assert.ok(index.includes(path) && series.includes(path));
  assert.match(note, /href="https:\/\/www\.youtube\.com\/watch\?v=TLQWib6mclo"/);
  assert.match(note, /href="\/watch\/who-is-paying-for-all-this"/);
  assert.match(note, /"@type":"Article"/);
});

test("new viewers reach a short and a full replay before recent clips and the archive", async () => {
  const page = await (await renderPath("/watch")).text();
  const start = page.indexOf('class="container watch-entry"');
  const recent = page.indexOf('id="recent-coverage"');
  assert.ok(start >= 0 && start < recent && recent < page.indexOf('id="summer-coverage"'));
  const choices = page.slice(start, recent);
  assert.match(choices, /QHo8wWQtYsE[\s\S]*Start with a Short/);
  assert.match(choices, /TLQWib6mclo[\s\S]*Watch a full livestream/);
});

test("brand samples have bookable formats and contact opens a prefilled brief", async () => {
  const page = await (await renderPath("/work-with-me")).text();
  const brief = page.match(/href="(mailto:[^"]+body=[^"]+)"/)?.[1];
  assert.ok(brief);
  const form = new URL(brief.replaceAll("&amp;", "&")).searchParams.get("body");
  for (const label of ["Brand / project:", "What you’d like me to make:", "Timing:", "Budget range (if known):"]) assert.ok(form.includes(label));
  for (const value of ["Convention coverage", "Livestream integration", "A sponsored Short", "332K", "184K", "128K", "2,428", "3,038", "About 2,400", 'datetime="2026-12-08"']) assert.ok(page.toLowerCase().includes(value.toLowerCase()), value);
});

test("Explore dates the latest published clip separately from starter picks", async () => {
  const page = await (await renderPath("/explore")).text();
  const start = page.indexOf('aria-labelledby="home-latest-heading"');
  const end = page.indexOf('id="featured"');
  assert.ok(start >= 0 && start < end);
  assert.match(page.slice(start, end), /Latest from Silva[\s\S]*datetime="2026-12-04"[\s\S]*DghxDgZRvNL/i);
});

test("homepage puts the brand inquiry and contents before the full editorial feed", async () => {
  const home = await renderPath("/");
  const explore = await renderPath("/explore");
  const html = await home.text();
  const interior = await explore.text();
  assert.equal(home.status, 200);
  assert.equal(explore.status, 200);
  assert.match(html, /id="home-title"/);
  assert.match(html, /<a(?=[^>]*class="primary-button home-landing-action")(?=[^>]*href="[/]work-with-me")[^>]*>Work with me/);
  const contents = html.match(/aria-labelledby="home-contents-title"[\s\S]*?<[/]nav>/)?.[0] ?? "";
  for (const route of ["/explore", "/recommendations", "/senpai-notes", "/about"]) {
    assert.ok(contents.includes('href="' + route + '"'), "Contents includes " + route);
  }
  assert.doesNotMatch(html, /home-latest-heading|data-editorial-frame|notes-scroller|Watch the Cowboy Bebop clip/);
  assert.match(interior, /home-latest-heading/);
  assert.match(interior, /Watch the Cowboy Bebop clip/);
  assert.match(interior, /rel="canonical" href="https:[/][/]senpais1lva[.]com[/]explore"/);
});

test("Watch and Work With Me connect published covers to the matching videos", async () => {
  const watch = await (await renderPath("/watch")).text();
  const work = await (await renderPath("/work-with-me")).text();
  for (const [html, id, file] of [
    [watch, "QHo8wWQtYsE", "/media/watch/nana-short.webp"],
    [watch, "TLQWib6mclo", "/media/watch/anime-money-replay.webp"],
    [work, "DgNkUupAR-G", "/media/portfolio/overgeared-comparison.webp"],
    [work, "DgKr6-1N1oH", "/media/portfolio/tony-convention.webp"],
    [work, "TLQWib6mclo", "/media/watch/anime-money-replay.webp"],
  ]) {
    const anchors = html.match(/<a\s[^>]*>[\s\S]*?<\/a>/g) ?? [];
    assert.ok(anchors.some((anchor) => anchor.includes(id) && anchor.includes(file)), `${file} should link to ${id}`);
    const bytes = await readFile(new URL(`../public${file}`, import.meta.url));
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  }
  assert.doesNotMatch(watch + work, /<iframe\b/i);
  const comparison = work.indexOf("overgeared-comparison.webp");
  const convention = work.indexOf("tony-convention.webp");
  assert.ok(comparison >= 0 && comparison < convention);
  assert.match(work.slice(comparison, convention), /1,456/);
  const explore = await (await renderPath("/explore")).text();
  assert.match(explore, /href="\/media\/senpais1lva-media-kit\.pdf"/);
});
