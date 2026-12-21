"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "./home-motion.css";
import "./section-motion.css";

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = root.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!page || reduced.matches || !window.IntersectionObserver) return;

    const items = page.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      // Only stagger siblings that become visible together, including after an anchor jump.
      const counts = new Map<Element, number>();
      for (const entry of entries) {
        const item = entry.target as HTMLElement;
        if (!entry.isIntersecting || !item.parentElement) continue;
        const top = entry.boundingClientRect.top;
        if (entry.intersectionRatio < 0.18 && top > window.innerHeight / 2) continue;
        observer.unobserve(item);
        if (top < 0 || item.matches(":focus-within")) {
          finish(item);
          continue;
        }

        const index = counts.get(item.parentElement) ?? 0;
        counts.set(item.parentElement, index + 1);
        item.style.setProperty("--delay", Math.min(index, 3) * 115 + "ms");
        item.dataset.motion = "enter";
      }
    }, { threshold: [0, 0.18] });

    // Keep the server-rendered page visible, including on restored scroll positions.
    for (const item of items) {
      const top = item.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.75 || item.matches(":focus-within")) continue;
      if (top >= window.innerHeight) item.dataset.motion = "waiting";
      observer.observe(item);
    }

    function finish(item: HTMLElement) {
      observer.unobserve(item);
      delete item.dataset.motion;
      item.style.removeProperty("--delay");
    }
    function onFocus(event: FocusEvent) {
      if (!(event.target instanceof Element)) return;
      const item = event.target.closest<HTMLElement>("[data-reveal]");
      if (item) finish(item);
    }
    function stop() {
      observer.disconnect();
      items.forEach(finish);
      page?.removeEventListener("focusin", onFocus);
      reduced.removeEventListener("change", stop);
    }
    page.addEventListener("focusin", onFocus);
    reduced.addEventListener("change", stop);
    return stop;
  }, []);

  return (
    <div ref={root} className="home-motion">
      {children}
    </div>
  );
}
