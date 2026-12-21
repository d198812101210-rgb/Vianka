"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";

const photos = ["aircraft", "hospitality", "responders", "coast"] as const;
const intervalMs = 3000;

export function HeroSlideshow({ labels }: { labels: Dictionary["home"]["slideshow"] }) {
  const frame = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState<number[]>([]);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPlaying(!motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (!playing || loaded.length < 2 || !frame.current) return;
    let timer: number | undefined;
    let visible = false;
    function syncTimer() {
      window.clearInterval(timer);
      if (!visible || document.hidden) return;
      timer = window.setInterval(() => {
        setActive((current) => loaded.find((index) => index > current) ?? loaded[0]);
      }, intervalMs);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncTimer();
    });
    observer.observe(frame.current);
    document.addEventListener("visibilitychange", syncTimer);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncTimer);
      window.clearInterval(timer);
    };
  }, [playing, loaded]);

  return (
    <>
      <div className="hero-photo" ref={frame}>
        {photos.map((photo, index) => (
          <picture key={photo}>
            {photo === "aircraft" && (
              <source media="(min-width: 768px) and (max-width: 1239px)" srcSet="/images/aircraft-tablet.webp" />
            )}
            <Image
              className={`hero-${photo}`}
              src={`/images/${photo}.webp`}
              fill
              unoptimized
              preload={index === 0}
              fetchPriority={index === 0 ? "high" : "low"}
              alt={labels[photo]}
              aria-hidden={active !== index}
              onLoad={() =>
                setLoaded((prev) => prev.includes(index) ? prev : [...prev, index].sort((a, b) => a - b))
              }
              onError={() => {
                if (index === active) setActive(loaded[0] ?? (index + 1) % photos.length);
              }}
            />
          </picture>
        ))}
      </div>
      {loaded.length > 1 && (
        <div className="hero-controls" role="group" aria-label={labels.label}>
          <button
            type="button"
            aria-label={playing ? labels.pause : labels.play}
            onClick={() => setPlaying(!playing)}
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d={playing ? "M3 2h3.5v12H3zm6.5 0H13v12H9.5z" : "M4 1.5 14 8 4 14.5Z"} />
            </svg>
          </button>
          {loaded.map((index) => (
            <button
              type="button"
              key={photos[index]}
              aria-label={labels[photos[index]]}
              aria-current={index === active}
              onClick={() => {
                setPlaying(false);
                setActive(index);
              }}
            />
          ))}
        </div>
      )}
    </>
  );
}
