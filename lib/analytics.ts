import posthog from "posthog-js";

// Product analytics (PostHog). Does nothing unless NEXT_PUBLIC_POSTHOG_KEY is set,
// so local development and tests send no data.
//
// Privacy: only the named events below are sent. Never put names, birth dates, times or
// places in event properties. Autocapture and session recording are switched off for that reason.
const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

let ready = false;

export function initAnalytics() {
  if (ready || !KEY || typeof window === "undefined") return;
  posthog.init(KEY, {
    api_host: HOST,
    autocapture: false,
    capture_pageview: false, // we send pageviews ourselves (see components/Analytics.tsx)
    disable_session_recording: true,
    person_profiles: "identified_only", // count anonymous visitors without building profiles
    // Test builds only (NEXT_PUBLIC_POSTHOG_DEBUG=1): log to the console and allow automated browsers.
    debug: process.env.NEXT_PUBLIC_POSTHOG_DEBUG === "1",
    opt_out_useragent_filter: process.env.NEXT_PUBLIC_POSTHOG_DEBUG === "1",
  });
  ready = true;
}

type Props = Record<string, string | number | boolean>;

export function track(event: "match_clicked" | "result_viewed", props?: Props) {
  if (!ready) return;
  posthog.capture(event, props);
}

export function trackPageview() {
  if (!ready) return;
  posthog.capture("$pageview");
}
