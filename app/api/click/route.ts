import { clickEvents } from "../../click-events";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
      (origin && origin !== new URL(request.url).origin)) {
    return new Response(null, { status: 403 });
  }
  if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) {
    return new Response(null, { status: 415 });
  }
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  const decoder = new TextDecoder();
  let size = 0;
  let raw = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 128) { await reader.cancel(); return new Response(null, { status: 413 }); }
    raw += decoder.decode(value, { stream: true });
  }
  raw += decoder.decode();
  const params = new URLSearchParams(raw);
  const event = params.get("event");
  if ([...params.keys()].length !== 1 || !clickEvents.some((allowed) => allowed === event)) {
    return new Response(null, { status: 400 });
  }
  // Only the approved label is written to application logs; no user IDs or destination URLs.
  console.info(JSON.stringify({ type: "senpai_site_click", event }));
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
