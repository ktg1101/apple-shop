import type { PostHog } from "posthog-js";
/**
 * Single PostHog instance for the whole site.
 * Initialised once, on page load, by <AnalyticsProvider/> (see components/analytics/analytics-provider.tsx),
 * so that pageviews, autocapture, heatmaps and scroll depth work for every visitor, not only after add_to_cart.
 */
let instance: PostHog | null = null;

/**
 * Labels every event with where the traffic comes from, so test traffic never mixes into real numbers.
 * Open the site once with ?ts=playwright or ?ts=internal_mobile; the label is remembered in this browser.
 * ?ts=public clears it. Anything else is ignored and the default is "public".
 */
const TRAFFIC_SOURCES = ["playwright", "internal_mobile"];
function trafficSource(): string {
  try {
    const q = new URLSearchParams(window.location.search).get("ts");
    if (q === "public") localStorage.removeItem("northern-ts");
    else if (q && TRAFFIC_SOURCES.includes(q)) localStorage.setItem("northern-ts", q);
    const saved = localStorage.getItem("northern-ts");
    if (saved && TRAFFIC_SOURCES.includes(saved)) return saved;
  } catch {
    /* storage blocked: fall through to the default */
  }
  return "public";
}
function trackingContext() {
  return {
    traffic_source: trafficSource(),
    site_env: process.env.NEXT_PUBLIC_VERCEL_ENV || "development",
    app_version: (process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA || "dev").slice(0, 7),
  };
}
let loading: Promise<PostHog | null> | null = null;

export function initAnalytics(): Promise<PostHog | null> {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (typeof window === "undefined" || !key) return Promise.resolve(null);
  if (instance) return Promise.resolve(instance);
  if (!loading) {
    loading = import("posthog-js").then(({ default: posthog }) => {
      posthog.init(key, {
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
        capture_pageview: false, // App Router = SPA navigation: pageviews are sent manually on route change
        capture_pageleave: true, // required by PostHog scroll map
        autocapture: true, // required by PostHog click map
        enable_heatmaps: true, // posthog-js < 1.2xx name
        capture_heatmaps: true, // newer name; unknown keys are ignored
        disable_session_recording: true,
        persistence: "localStorage+cookie",
        loaded: (ph) => {
          ph.register({ lab_site: "apple-shop", ...trackingContext() });
        },
      } as Parameters<typeof posthog.init>[1]);
      instance = posthog;
      (window as unknown as { posthog?: PostHog }).posthog = posthog; // handy for debugging / Playwright
      return posthog;
    });
  }
  return loading;
}

export function analyticsEvent(name: string, properties?: Record<string, unknown>) {
  void initAnalytics().then((ph) => ph?.capture(name, properties));
}
