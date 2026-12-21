"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "./page-motion.css";
import "./section-motion.css";

const revealPauseMs = 120;
const bottomInset = () => Math.min(240, Math.round(window.innerHeight * 0.23));

export function PageMotion({ children, home = false }: { children: ReactNode; home?: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = root.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!page || reduced.matches || !window.IntersectionObserver) return;

    const items = page.querySelectorAll<HTMLElement>("[data-reveal]");
    const pending = new Map<HTMLElement, number>();
    let inset = bottomInset();
    let observer = createObserver();

    function createObserver() {
      // Use viewport height for the trigger, regardless of the height of each card or title.
      return new IntersectionObserver(onIntersection, { rootMargin: `0px 0px -${inset}px 0px` });
    }

    function onIntersection(entries: IntersectionObserverEntry[]) {
      // Only stagger siblings that become visible together, including after an anchor jump.
      const counts = new Map<Element, number>();
      for (const entry of entries) {
        const item = entry.target as HTMLElement;
        if (item.dataset.motion !== "waiting" || !item.parentElement) continue;
        if (!entry.isIntersecting) {
          cancelPause(item);
          continue;
        }
        if (entry.boundingClientRect.top < 0 || item.matches(":focus-within")) {
          finish(item);
          continue;
        }

        const index = counts.get(item.parentElement) ?? 0;
        counts.set(item.parentElement, index + 1);
        const timer = window.setTimeout(() => {
          pending.delete(item);
          observer.unobserve(item);
          item.style.setProperty("--delay", Math.min(index, 3) * 115 + "ms");
          item.dataset.motion = "enter";
        }, revealPauseMs);
        pending.set(item, timer);
      }
    }

    // The homepage has its own opening sequence. Leave restored views and anchor jumps in place.
    const animateFirstView = !home && window.scrollY === 0 && !window.location.hash;
    for (const item of items) {
      const top = item.getBoundingClientRect().top;
      if ((!animateFirstView && top < window.innerHeight - inset) || item.matches(":focus-within")) continue;
      item.dataset.motion = "waiting";
      observer.observe(item);
    }

    function resize() {
      const next = bottomInset();
      if (next === inset) return;
      inset = next;
      observer.disconnect();
      observer = createObserver();
      for (const item of items) {
        if (item.dataset.motion === "waiting") {
          cancelPause(item);
          observer.observe(item);
        }
      }
    }
    function cancelPause(item: HTMLElement) {
      window.clearTimeout(pending.get(item));
      pending.delete(item);
    }
    function finish(item: HTMLElement) {
      cancelPause(item);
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
      window.removeEventListener("resize", resize);
      page?.removeEventListener("focusin", onFocus);
      reduced.removeEventListener("change", stop);
    }
    page.addEventListener("focusin", onFocus);
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", stop);
    return stop;
  }, [home]);

  return (
    <div ref={root} className="page-motion">
      {children}
    </div>
  );
}
