"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "./home-motion.css";

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = root.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!page || reduced.matches || !window.IntersectionObserver || !Element.prototype.animate) return;

    // Leave the server-rendered page visible. Only animate elements entering from below.
    const active = new Map<Element, Animation>();
    const observer = new IntersectionObserver((entries) => {
      const rowCounts = new Map<number, number>();
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);
        const top = Math.round(entry.boundingClientRect.top);
        if (top < window.innerHeight * 0.5 || el.matches(":focus-within")) continue;

        // A single card on a narrow screen never waits for the previous row.
        const column = rowCounts.get(top) ?? 0;
        rowCounts.set(top, column + 1);
        const stamp = el.matches(".home-seal");
        const photo = el.matches("img");
        const animation = el.animate(
          stamp
            ? [
                { opacity: 0, transform: "rotate(-12deg) scale(1.16)" },
                { opacity: 1, transform: "rotate(2deg) scale(.97)", offset: 0.72 },
                { transform: "none" },
              ]
            : [
                { opacity: 0.12, transform: photo ? "translateY(12px) scale(.975)" : "translateY(20px)" },
                { opacity: 1, transform: "none" },
              ],
          {
            duration: stamp ? 510 : photo ? 820 : 620,
            delay: Math.min(column, 3) * 85,
            easing: "cubic-bezier(.22, .72, .24, 1)",
            fill: "backwards",
          },
        );
        active.set(el, animation);
        animation.onfinish = animation.oncancel = () => active.delete(el);
      }
    });

    page
      .querySelectorAll("[data-reveal], .home-seal, .audience, #places ul.grid > li, article")
      .forEach((el) => observer.observe(el));

    function onFocus(event: FocusEvent) {
      for (const [el, animation] of active) {
        if (event.target instanceof Node && el.contains(event.target)) animation.cancel();
      }
    }
    function stop() {
      observer.disconnect();
      for (const animation of active.values()) animation.cancel();
      active.clear();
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
