"use client";

import { useEffect, useRef } from "react";

/** Counts the leading number of `value` up from zero the first time it scrolls into view. */
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    const match = /^(\D*)(\d+(?:\.\d+)?)(.*)$/.exec(value);
    if (!element || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const [, prefix, numberText, suffix] = match;
    const target = Number(numberText);
    const decimals = numberText.includes(".") ? numberText.split(".")[1].length : 0;
    let frame = 0;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const startedAt = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      element.textContent = `${prefix}${(0).toFixed(decimals)}${suffix}`;
      frame = requestAnimationFrame(step);
    }, { threshold: 0.6 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = value;
    };
  }, [value, duration]);

  return <span ref={ref}>{value}</span>;
}
