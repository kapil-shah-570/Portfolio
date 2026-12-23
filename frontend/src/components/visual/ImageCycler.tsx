"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type CyclerImage = { src: string; alt?: string; focus?: string };

/**
 * A stack of images that cross-fade (with a slow zoom) from one to the next.
 * It only runs while it is on screen and the tab is visible, never with reduced
 * motion, and drops any image that fails to load so a broken link is never shown.
 */
export function ImageCycler({
  images,
  interval = 4200,
  delay = 0,
  className = "",
  eager = false,
  dots = true,
  fallback = null,
}: {
  images: CyclerImage[];
  interval?: number;
  /** Extra wait before the first swap, so cards in a grid don't all change at once. */
  delay?: number;
  className?: string;
  /** Load the first image right away (for images visible when the page opens). */
  eager?: boolean;
  dots?: boolean;
  /** Shown when there are no images, or none of them load. */
  fallback?: ReactNode;
}) {
  const [failed, setFailed] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const shown = images.filter((image, index) => image.src && !failed.includes(image.src)
    && images.findIndex((other) => other.src === image.src) === index);
  const count = shown.length;
  const current = count ? active % count : 0;

  useEffect(() => {
    const root = rootRef.current;
    if (!root || count < 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    const update = () => setRunning(onScreen && document.visibilityState === "visible" && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); }, { threshold: 0.35 });
    observer.observe(root);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, [count]);

  useEffect(() => {
    if (!running || count < 2) return;
    let timer = window.setTimeout(function tick() {
      setActive((index) => index + 1);
      timer = window.setTimeout(tick, interval);
    }, interval + delay);
    return () => window.clearTimeout(timer);
  }, [running, count, interval, delay]);

  if (!count) return <>{fallback}</>;

  return (
    <div ref={rootRef} className={`ic ${className}`} style={{ "--ic-duration": `${interval + 800}ms` } as CSSProperties}>
      {shown.map((image, index) => (
        // eslint-disable-next-line @next/next/no-img-element -- admin-entered addresses from any host
        <img
          key={image.src}
          src={image.src}
          alt={index === current ? image.alt ?? "" : ""}
          aria-hidden={index === current ? undefined : true}
          className={`ic-img${index === current ? " is-active" : ""}`}
          style={image.focus ? { objectPosition: image.focus } : undefined}
          loading={eager && index === 0 ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed((list) => [...list, image.src])}
        />
      ))}
      {dots && count > 1 && (
        <span className="ic-dots" aria-hidden="true">
          {shown.map((image, index) => <span key={image.src} className={index === current ? "is-active" : undefined} />)}
        </span>
      )}
    </div>
  );
}
