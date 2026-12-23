"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";

export type HeroSlide = {
  src: string;
  alt: string;
  kicker: string;
  title: string;
  text: string;
  /** Local photos are optimised by next/image; remote project images are shown as-is. */
  local?: boolean;
  /** Project screenshots are shown whole (contain) over a blurred copy instead of cropped. */
  contain?: boolean;
  href?: string;
  focus?: string;
};

const INTERVAL = 5000;

/**
 * A 3D deck of photos in the hero. Every few seconds the front card swings out to the
 * side and slides to the back while the next card moves forward. Autoplay pauses on
 * hover or keyboard focus, off-screen, in a hidden tab, with the pause button, and
 * entirely when the visitor prefers reduced motion.
 */
export function HeroDeck({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const deckRef = useRef<HTMLDivElement>(null);
  const count = slides.length;

  const goTo = (index: number) => {
    if (index === active) return;
    setLeaving(active);
    setActive(index);
  };

  // Watch reduced-motion preference, tab visibility and whether the deck is on screen.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setReducedMotion(media.matches);
    const onVisibility = () => setVisible(document.visibilityState === "visible");
    const frame = requestAnimationFrame(onMotion);
    media.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", onVisibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && document.visibilityState === "visible"));
    if (deckRef.current) observer.observe(deckRef.current);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
    };
  }, []);

  const running = count > 1 && !hovered && !paused && visible && !reducedMotion;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setLeaving(active);
      setActive((active + 1) % count);
    }, INTERVAL);
    return () => window.clearTimeout(timer);
  }, [running, active, count]);

  // Clear the "leaving" flag once its fly-out animation has finished.
  useEffect(() => {
    if (leaving === null) return;
    const timer = window.setTimeout(() => setLeaving(null), 1100);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  if (count === 0) return null;
  const current = slides[active];

  return (
    <div
      ref={deckRef}
      className="hero-deck"
      role="group"
      aria-roledescription="carousel"
      aria-label="Profile and work highlights"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false); }}
    >
      {slides.map((slide, index) => {
        const position = (index - active + count) % count;
        const isFront = position === 0;
        const card = (
          <>
            {slide.contain && <img className="hero-deck-backdrop" src={slide.src} alt="" aria-hidden="true" />}
            {slide.local ? (
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                // The first two photos are visible on load (front card + the one peeking behind it).
                priority={index < 2}
                sizes="(max-width: 640px) 80vw, 420px"
                className={`hero-deck-image ${isFront ? "is-zooming" : ""}`}
                style={{ objectPosition: slide.focus ?? "center 20%" }}
              />
            ) : (
              <img
                src={slide.src}
                alt={slide.alt}
                loading={index === 0 ? "eager" : "lazy"}
                className={`hero-deck-image ${slide.contain ? "is-contain" : ""} ${isFront ? "is-zooming" : ""}`}
                style={{ objectPosition: slide.focus ?? "center" }}
              />
            )}
            <figcaption className="hero3d-caption hero-deck-caption">
              <span className="hero3d-index">{slide.kicker}</span>
              <strong>{slide.title}</strong>
              <span>{slide.text}</span>
            </figcaption>
          </>
        );
        return (
          <figure
            key={slide.src}
            className={`hero3d-portrait hero-deck-card ${isFront ? "is-front" : ""} ${position > 2 ? "is-hidden" : ""} ${leaving === index ? "is-leaving" : ""}`}
            style={{ "--p": position, "--n": count } as CSSProperties}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}: ${slide.title}`}
            aria-hidden={!isFront}
          >
            {slide.href && isFront ? (
              <Link href={slide.href} className="hero-deck-link" aria-label={`View project: ${slide.title}`}>{card}</Link>
            ) : card}
          </figure>
        );
      })}

      {count > 1 && (
        <div className="hero-deck-controls">
          <div className="hero-deck-dots">
            {slides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                className={`hero-deck-dot ${index === active ? "is-active" : ""}`}
                aria-label={`Show ${slide.title}`}
                aria-current={index === active}
                onClick={() => goTo(index)}
              >
                {/* Keyed on running too, so the bar restarts in step with the timer after a pause. */}
                {index === active && <span key={`${active}-${running}`} className="hero-deck-progress" data-running={running} />}
              </button>
            ))}
          </div>
          {!reducedMotion && (
            <button type="button" className="hero-deck-toggle" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
              {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
            </button>
          )}
          <span className="sr-only" aria-live="polite">{`Showing ${current.title}`}</span>
        </div>
      )}
    </div>
  );
}
