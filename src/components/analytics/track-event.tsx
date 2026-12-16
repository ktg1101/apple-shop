"use client";

import { useEffect } from "react";
import { analyticsEvent } from "@/lib/analytics";

/** Fires one analytics event when it mounts (and again only if its properties change). */
export function TrackEvent({ name, props }: { name: string; props: Record<string, unknown> }) {
  const key = JSON.stringify(props);
  useEffect(() => {
    analyticsEvent(name, JSON.parse(key));
  }, [name, key]);
  return null;
}
