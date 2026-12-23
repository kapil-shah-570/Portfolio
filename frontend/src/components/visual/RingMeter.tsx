"use client";

import { useEffect, useId, useRef, useState } from "react";

const RADIUS = 34;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Circular progress meter that fills the first time it scrolls into view. */
export function RingMeter({ value, size = 84, label }: { value: number; size?: number; label?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  const gradientId = `ring-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const clamped = Math.min(100, Math.max(0, value));

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.4 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="ring-meter" style={{ width: size, height: size }} role="img" aria-label={label ?? `${clamped} percent`}>
      <svg ref={ref} viewBox="0 0 80 80" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--accent-2)" />
          </linearGradient>
        </defs>
        <circle className="ring-meter-track" cx="40" cy="40" r={RADIUS} />
        <circle
          className="ring-meter-value"
          stroke={`url(#${gradientId})`}
          cx="40"
          cy="40"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={visible ? CIRCUMFERENCE * (1 - clamped / 100) : CIRCUMFERENCE}
        />
      </svg>
      <strong aria-hidden="true">{clamped}<small>%</small></strong>
    </div>
  );
}
