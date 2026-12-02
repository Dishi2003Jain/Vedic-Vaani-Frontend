"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { initAnalytics, trackPageview } from "@/lib/analytics";

export default function Analytics() {
  const pathname = usePathname();
  const lastSent = useRef<string | null>(null);
  useEffect(() => { initAnalytics(); }, []);
  useEffect(() => {
    if (lastSent.current === pathname) return; // dev-mode double effects must not double-count
    lastSent.current = pathname;
    trackPageview(); // runs after init (effects run in order)
  }, [pathname]);
  return null;
}
