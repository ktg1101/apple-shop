"use client";

import { Suspense, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { analyticsEvent, initAnalytics } from "@/lib/analytics";

/**
 * Sends: $pageview (every route), lab_click (page x/y + document size + selector),
 * lab_scroll_milestone (25/50/75/100 %). These feed supabase raw.posthog_events -> daily_heatmap_metrics.
 * No text typed by the visitor is ever sent.
 */
const MAX_CLICKS_PER_PAGE = 40;

function docSize() {
  const d = document.documentElement;
  const b = document.body;
  return {
    w: Math.max(d.scrollWidth, b?.scrollWidth ?? 0, d.clientWidth),
    h: Math.max(d.scrollHeight, b?.scrollHeight ?? 0, d.clientHeight),
  };
}

function selectorOf(start: Element | null) {
  const parts: string[] = [];
  let el = start;
  for (let n = 0; el && el.nodeType === 1 && n < 4; n++) {
    let s = el.tagName.toLowerCase();
    if (el.id) {
      parts.unshift(`${s}#${el.id}`);
      break;
    }
    if (el.classList.length) s += "." + Array.from(el.classList).slice(0, 2).join(".");
    parts.unshift(s);
    el = el.parentElement;
  }
  return parts.join(">");
}

function PageTracker() {
  const pathname = usePathname();
  const search = useSearchParams().toString();

  useEffect(() => {
    let clicks = 0;
    let ticking = false;
    const sent: Record<number, boolean> = { 25: false, 50: false, 75: false, 100: false };

    analyticsEvent("$pageview", { $current_url: window.location.href });

    const onClick = (e: MouseEvent) => {
      // Named events for elements marked with data-attr (not capped, they are rare and meaningful).
      const named = (e.target as HTMLElement | null)?.closest?.("[data-attr]")?.getAttribute("data-attr");
      if (named === "consult-cta") analyticsEvent("consult_cta_clicked", { page_path: window.location.pathname });
      else if (named === "cart-open") analyticsEvent("cart_opened", { page_path: window.location.pathname });
      if (clicks >= MAX_CLICKS_PER_PAGE) return;
      clicks++;
      const t = e.target as HTMLElement | null;
      const sz = docSize();
      const isField = !!t && ["INPUT", "TEXTAREA", "SELECT", "OPTION"].includes(t.tagName);
      analyticsEvent("lab_click", {
        lab_x: Math.round(e.pageX),
        lab_y: Math.round(e.pageY),
        lab_doc_w: sz.w,
        lab_doc_h: sz.h,
        lab_vw: window.innerWidth,
        lab_vh: window.innerHeight,
        lab_selector: selectorOf(t),
        lab_text: isField ? "" : (t?.innerText ?? "").trim().slice(0, 50),
      });
    };

    const checkDepth = () => {
      ticking = false;
      const sz = docSize();
      const pct = Math.min(100, ((window.scrollY + window.innerHeight) / sz.h) * 100);
      for (const th of [25, 50, 75, 100]) {
        if (!sent[th] && pct >= th - 0.5) {
          sent[th] = true;
          analyticsEvent("lab_scroll_milestone", {
            lab_depth_pct: th,
            lab_doc_h: sz.h,
            lab_vh: window.innerHeight,
            lab_vw: window.innerWidth,
          });
        }
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(checkDepth);
      }
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    const t = window.setTimeout(checkDepth, 800); // short pages: whole page already visible; wait for content
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(t);
    };
  }, [pathname, search]);

  return null;
}

export function AnalyticsProvider() {
  useEffect(() => {
    void initAnalytics();
  }, []);
  return (
    <Suspense fallback={null}>
      <PageTracker />
    </Suspense>
  );
}
