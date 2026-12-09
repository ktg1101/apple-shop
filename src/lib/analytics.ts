import type { PostHog } from "posthog-js";

/**
 * Single PostHog instance for the whole site.
 * Initialised once, on page load, by <AnalyticsProvider/> (see components/analytics/analytics-provider.tsx),
 * so that pageviews, autocapture, heatmaps and scroll depth work for every visitor, not only after add_to_cart.
 */
let instance: PostHog | null = null;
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
          ph.register({ lab_site: "apple-shop" });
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
