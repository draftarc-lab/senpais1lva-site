export const clickEvents = [
  "homepage_featured_clip",
  "instagram_follow",
  "youtube_subscribe",
  "live_youtube",
  "live_instagram",
  "live_calendar",
  "series_cowboy_bebop",
  "series_campfire_cooking",
] as const;

export type ClickEvent = typeof clickEvents[number];
