"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

export type HubSlide = { src: string; title: string; slug: string; when?: string };

const SLIDE_MS = 3800;
const monogram = (title: string) => title.split(/[\s–-]+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase();

/**
 * The screen in the middle of the project ring: the latest projects' images cross-fade
 * (newest first) with their title, a scan line and a progress bar. Runs only on screen,
 * in a visible tab and without reduced motion; images that fail to load are skipped.
 */
/** Sits inside the decorative (aria-hidden) ring, so its link is kept out of the tab order like the ring's panels. */
export function ProjectHub({ slides, total }: { slides: HubSlide[]; total: number }) {
  const [failed, setFailed] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const rootRef = useRef<HTMLAnchorElement & HTMLDivElement>(null);
  const shown = slides.filter((slide, index) => slide.src && !failed.includes(slide.src) && slides.findIndex((other) => other.src === slide.src) === index);
  const count = shown.length;
  const current = count ? active % count : 0;
  const slide = shown[current];

  useEffect(() => {
    const root = rootRef.current;
    if (!root || count < 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    const update = () => setRunning(onScreen && document.visibilityState === "visible" && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); }, { threshold: 0.3 });
    observer.observe(root);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, [count]);

  useEffect(() => {
    if (!running || count < 2) return;
    const timer = window.setTimeout(() => setActive((value) => value + 1), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [running, count, active]);

  const body = (
    <>
      <span className="pc3d-hub-screen">
        {count === 0 ? (
          <span className="pc3d-hub-empty"><b>{monogram(slides[0]?.title || "New project")}</b></span>
        ) : shown.map((item, index) => (
          // eslint-disable-next-line @next/next/no-img-element -- remote CMS images of unknown hosts
          <img
            key={item.src}
            src={item.src}
            alt=""
            loading="eager"
            className={index === current ? "is-active" : undefined}
            onError={() => setFailed((list) => [...list, item.src])}
          />
        ))}
        <span className="pc3d-hub-scan" />
        <span className="pc3d-hub-badge"><i aria-hidden="true" /> Latest</span>
        <span className="pc3d-hub-count">{total} <small>{total === 1 ? "project" : "projects"}</small></span>
        <span className="pc3d-hub-caption" key={`cap-${current}-${slide?.slug}`}>
          {slide?.when && <small>{slide.when}</small>}
          <strong>{slide?.title || slides[0]?.title || "Your next project"}</strong>
        </span>
        {count > 1 && (
          <span className="pc3d-hub-progress" style={{ "--n": count, "--c": current } as CSSProperties}>
            {shown.map((item, index) => <i key={item.src} className={index === current ? (running ? "is-active is-running" : "is-active") : index < current ? "is-done" : undefined} />)}
          </span>
        )}
      </span>
      <span className="pc3d-hub-corners" />
    </>
  );

  const label = slide ? `Latest project: ${slide.title}` : "Latest project";
  return slide?.slug
    ? <Link ref={rootRef} href={`/projects/${slide.slug}`} className="pc3d-hub" tabIndex={-1} aria-label={label}>{body}</Link>
    : <div ref={rootRef} className="pc3d-hub" aria-hidden="true">{body}</div>;
}
