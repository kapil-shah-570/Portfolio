"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

export type GlobeWord = {
  label: string;
  category: string;
  /** Core skills are larger and link to their page; tools are smaller. */
  core?: boolean;
  level?: number;
  href?: string;
};

/*
 * Rough world map, one row per 10° band of latitude from 90°N down to 90°S.
 * Each pair is a run of land in 10° columns of longitude (0 = 180°W … 35 = 170°E).
 * Coarse on purpose: dots placed evenly over the sphere are kept where there is land,
 * which is enough to read as the Earth.
 */
const LAND: Array<Array<[number, number]>> = [
  [[8, 10], [12, 15]],
  [[6, 10], [11, 15], [19, 20], [23, 24], [26, 31]],
  [[1, 3], [4, 11], [12, 14], [16, 16], [18, 35]],
  [[2, 3], [4, 12], [17, 17], [18, 31], [33, 34]],
  [[5, 12], [17, 31], [32, 32]],
  [[5, 10], [17, 18], [19, 30], [31, 32]],
  [[6, 9], [16, 23], [24, 30]],
  [[8, 10], [16, 23], [25, 28], [30, 30]],
  [[10, 12], [16, 17], [18, 23], [27, 29]],
  [[10, 14], [19, 21], [28, 32]],
  [[10, 14], [19, 22], [30, 32]],
  [[11, 13], [19, 22], [29, 33]],
  [[10, 12], [19, 20], [29, 32], [35, 35]],
  [[10, 11], [32, 32], [34, 35]],
  [[10, 11]],
  [[11, 12], [18, 33]],
  [[0, 35]],
  [[0, 35]],
];

const isLand = (lat: number, lon: number) => {
  const row = LAND[Math.min(17, Math.max(0, Math.floor((90 - lat) / 10)))];
  const col = Math.min(35, Math.max(0, Math.floor((lon + 180) / 10)));
  return row.some(([from, to]) => col >= from && col <= to);
};

type Vec = [number, number, number];

/** Evenly spread points on a unit sphere (Fibonacci lattice). */
function fibonacciSphere(count: number): Vec[] {
  const points: Vec[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - ((i + 0.5) / count) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = golden * i;
    points.push([Math.cos(theta) * radius, y, Math.sin(theta) * radius]);
  }
  return points;
}

const LAND_DOTS: Vec[] = fibonacciSphere(1500).filter(([x, y, z]) =>
  isLand((Math.asin(y) * 180) / Math.PI, (Math.atan2(x, z) * 180) / Math.PI));

const fromLatLon = (lat: number, lon: number): Vec => {
  const phi = (lat * Math.PI) / 180;
  const lambda = (lon * Math.PI) / 180;
  return [Math.cos(phi) * Math.sin(lambda), Math.sin(phi), Math.cos(phi) * Math.cos(lambda)];
};

// Meridians every 30° and parallels every 30°, sampled as short polylines.
const GRID: Vec[][] = [
  ...Array.from({ length: 6 }, (_, m) => Array.from({ length: 37 }, (_, s) => fromLatLon(-90 + s * 5, m * 30))),
  ...[-60, -30, 0, 30, 60].map((lat) => Array.from({ length: 73 }, (_, s) => fromLatLon(lat, -180 + s * 5))),
];

const TILT = (23.4 * Math.PI) / 180; // Earth's axial tilt
const PITCH = 0.32; // lean the north pole toward the viewer
const SPIN = 0.16; // radians per second
const R = 33; // globe radius in SVG units (viewBox 0 0 100 100)
const WORD_RADIUS = 1.17; // words float just above the surface

function makeProjector(yaw: number) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const ct = Math.cos(TILT), st = Math.sin(TILT);
  const cp = Math.cos(PITCH), sp = Math.sin(PITCH);
  return ([x, y, z]: Vec): Vec => {
    // spin around the polar axis
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    // pitch toward the viewer, then roll by the axial tilt
    const y2 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;
    const x3 = x1 * ct - y2 * st;
    const y3 = x1 * st + y2 * ct;
    return [x3, y3, z2];
  };
}

const fmt = (value: number) => value.toFixed(2);

/**
 * A rotating dotted Earth drawn in SVG, wrapped in a shell of skill words that
 * turn with it. Drag to spin (with momentum); hover a word to pause and see its
 * level; pick a category to highlight its words. Stops when off screen or in a
 * hidden tab, and does not spin on its own with reduced motion.
 */
export function SkillGlobe({ words }: { words: GlobeWord[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const landFront = useRef<SVGPathElement>(null);
  const landBack = useRef<SVGPathElement>(null);
  const gridFront = useRef<SVGPathElement>(null);
  const gridBack = useRef<SVGPathElement>(null);
  const ringFront = useRef<SVGPathElement>(null);
  const ringBack = useRef<SVGPathElement>(null);
  const satellite = useRef<SVGCircleElement>(null);
  const wordRefs = useRef<Array<HTMLElement | null>>([]);
  const hovering = useRef(false);
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<GlobeWord | null>(null);

  const shown = useMemo(() => words.slice(0, 42), [words]);
  // Core skills get evenly spaced spots all around the globe (not bunched at the pole); tools fill the rest.
  const positions = useMemo(() => {
    const spots = fibonacciSphere(shown.length).map(([x, y, z]) => [x * WORD_RADIUS, y * WORD_RADIUS, z * WORD_RADIUS] as Vec);
    const coreCount = shown.filter((word) => word.core).length;
    const coreSpots = new Set(Array.from({ length: coreCount }, (_, j) => Math.floor(((j + 0.5) * shown.length) / coreCount)));
    const free = spots.filter((_, index) => !coreSpots.has(index));
    const core = spots.filter((_, index) => coreSpots.has(index));
    return shown.map((word) => (word.core ? core.shift() : free.shift()) ?? spots[0]);
  }, [shown]);
  const categories = useMemo(() => [...new Set(shown.filter((word) => word.core).map((word) => word.category))].slice(0, 5), [shown]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let yaw = 0.6;
    let velocity = 0; // extra spin from dragging, decays over time
    let size = root.clientWidth;
    let frame = 0;
    let last = performance.now();
    let onScreen = true;
    let dragging: { x: number; t: number } | null = null;
    let ringAngle = 0;

    const render = () => {
      const project = makeProjector(yaw);
      const scale = size / 100;

      let front = "";
      let back = "";
      for (const dot of LAND_DOTS) {
        const [x, y, z] = project(dot);
        const segment = `M${fmt(50 + x * R)} ${fmt(50 - y * R)}h0`;
        if (z >= 0) front += segment; else back += segment;
      }
      landFront.current?.setAttribute("d", front);
      landBack.current?.setAttribute("d", back);

      let gFront = "";
      let gBack = "";
      for (const line of GRID) {
        let prev: Vec | null = null;
        for (const point of line) {
          const p = project(point);
          if (prev) {
            const seg = `M${fmt(50 + prev[0] * R)} ${fmt(50 - prev[1] * R)}L${fmt(50 + p[0] * R)} ${fmt(50 - p[1] * R)}`;
            if (p[2] + prev[2] >= 0) gFront += seg; else gBack += seg;
          }
          prev = p;
        }
      }
      gridFront.current?.setAttribute("d", gFront);
      gridBack.current?.setAttribute("d", gBack);

      // A tilted orbit ring with a satellite, split so the far half passes behind the globe.
      let rFront = "";
      let rBack = "";
      let prev: Vec | null = null;
      for (let s = 0; s <= 72; s++) {
        const a = (s / 72) * Math.PI * 2;
        const p: Vec = [Math.cos(a) * 1.42, Math.sin(a) * 1.42 * 0.22 - Math.cos(a) * 0.18, Math.sin(a)];
        if (prev) {
          const seg = `M${fmt(50 + prev[0] * R)} ${fmt(50 - prev[1] * R)}L${fmt(50 + p[0] * R)} ${fmt(50 - p[1] * R)}`;
          if (p[2] + prev[2] >= 0) rFront += seg; else rBack += seg;
        }
        prev = p;
      }
      ringFront.current?.setAttribute("d", rFront);
      ringBack.current?.setAttribute("d", rBack);
      const sat: Vec = [Math.cos(ringAngle) * 1.42, Math.sin(ringAngle) * 1.42 * 0.22 - Math.cos(ringAngle) * 0.18, Math.sin(ringAngle)];
      if (satellite.current) {
        satellite.current.setAttribute("cx", fmt(50 + sat[0] * R));
        satellite.current.setAttribute("cy", fmt(50 - sat[1] * R));
        satellite.current.style.opacity = sat[2] >= 0 || Math.hypot(sat[0], sat[1]) > 1 ? "1" : "0";
      }

      positions.forEach((position, index) => {
        const element = wordRefs.current[index];
        if (!element) return;
        const [x, y, z] = project(position);
        const depth = (z / WORD_RADIUS + 1) / 2; // 0 = far side, 1 = nearest
        const px = (50 + x * R) * scale;
        const py = (50 - y * R) * scale;
        element.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(0.62 + depth * 0.48).toFixed(3)})`;
        element.style.opacity = (0.12 + Math.pow(depth, 1.6) * 0.88).toFixed(3);
        element.style.zIndex = String(Math.round(depth * 100));
        element.style.pointerEvents = z > 0 ? "auto" : "none";
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const auto = motion.matches || hovering.current || dragging ? 0 : SPIN;
      yaw += (auto + velocity) * dt;
      velocity *= Math.pow(0.12, dt);
      if (Math.abs(velocity) < 0.002) velocity = 0;
      if (!motion.matches) ringAngle += dt * 0.55;
      render();
      const keepGoing = onScreen && document.visibilityState === "visible" && (!motion.matches || velocity !== 0 || dragging);
      frame = keepGoing ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => { size = root.clientWidth; render(); });
    resize.observe(root);
    const visibility = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; if (onScreen) start(); });
    visibility.observe(root);
    const onVisibility = () => { if (document.visibilityState === "visible") start(); };
    document.addEventListener("visibilitychange", onVisibility);

    // Drag (mouse, pen or touch) to spin; the globe keeps some momentum on release.
    const onDown = (event: PointerEvent) => {
      if ((event.target as HTMLElement).closest("a, button")) return;
      dragging = { x: event.clientX, t: performance.now() };
      velocity = 0;
      root.setPointerCapture(event.pointerId);
      start();
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const delta = ((event.clientX - dragging.x) / size) * Math.PI * 1.4;
      yaw += delta;
      velocity = delta / Math.max(0.016, (now - dragging.t) / 1000);
      dragging = { x: event.clientX, t: now };
    };
    const onUp = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = null;
      velocity = Math.max(-6, Math.min(6, velocity));
      if (root.hasPointerCapture(event.pointerId)) root.releasePointerCapture(event.pointerId);
      start();
    };
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);

    render();
    start();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
    };
  }, [positions]);

  const enter = (word: GlobeWord) => { hovering.current = true; setHovered(word); };
  const leave = () => { hovering.current = false; setHovered(null); };

  return (
    <div className="skglobe">
      <div ref={rootRef} className="skglobe-stage" data-active={active ?? undefined}>
        <svg className="skglobe-svg" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <radialGradient id="skglobe-ocean" cx="38%" cy="32%" r="75%">
              <stop offset="0%" stopColor="var(--globe-ocean-hi)" />
              <stop offset="55%" stopColor="var(--globe-ocean)" />
              <stop offset="100%" stopColor="var(--globe-ocean-lo)" />
            </radialGradient>
            <radialGradient id="skglobe-air" cx="50%" cy="50%" r="50%">
              <stop offset="62%" stopColor="var(--accent-2)" stopOpacity="0" />
              <stop offset="70%" stopColor="var(--accent-2)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="skglobe-shade" cx="30%" cy="26%" r="80%">
              <stop offset="45%" stopColor="#000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000" stopOpacity="0.55" />
            </radialGradient>
            <clipPath id="skglobe-clip"><circle cx="50" cy="50" r={R} /></clipPath>
          </defs>
          <circle className="skglobe-air" cx="50" cy="50" r={R * 1.5} fill="url(#skglobe-air)" />
          <path ref={ringBack} className="skglobe-ring is-back" />
          <circle cx="50" cy="50" r={R} fill="url(#skglobe-ocean)" />
          <g clipPath="url(#skglobe-clip)">
            <path ref={gridBack} className="skglobe-grid is-back" />
            <path ref={landBack} className="skglobe-land is-back" />
            <path ref={gridFront} className="skglobe-grid" />
            <path ref={landFront} className="skglobe-land" />
            <circle cx="50" cy="50" r={R} fill="url(#skglobe-shade)" />
          </g>
          <circle className="skglobe-rim" cx="50" cy="50" r={R} />
          <path ref={ringFront} className="skglobe-ring" />
          <circle ref={satellite} className="skglobe-satellite" r="1.3" />
        </svg>

        {shown.map((word, index) => {
          const className = `skglobe-word${word.core ? " is-core" : ""}${active && word.category !== active ? " is-dim" : ""}${active && word.category === active ? " is-lit" : ""}`;
          const common = {
            ref: (element: HTMLElement | null) => { wordRefs.current[index] = element; },
            className,
            onPointerEnter: () => enter(word),
            onPointerLeave: leave,
          };
          return word.href
            ? <Link key={word.label} href={word.href} {...common} onFocus={() => enter(word)} onBlur={leave}>{word.label}</Link>
            : <span key={word.label} {...common} aria-hidden="true">{word.label}</span>;
        })}

        <div className={`skglobe-tip${hovered ? " is-on" : ""}`} aria-live="polite">
          {hovered && (
            <>
              <small>{hovered.category}</small>
              <strong>{hovered.label}</strong>
              {hovered.level !== undefined
                ? <span className="skglobe-tip-bar"><i style={{ width: `${hovered.level}%` }} /><em>{hovered.level}%</em></span>
                : <em className="skglobe-tip-note">In my toolbox</em>}
            </>
          )}
        </div>
      </div>

      {categories.length > 1 && (
        <div className="skglobe-filters" role="group" aria-label="Highlight a skill area on the globe">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={active === category ? "is-on" : undefined}
              aria-pressed={active === category}
              onClick={() => setActive((value) => (value === category ? null : category))}
            >
              {category}
            </button>
          ))}
        </div>
      )}
      <p className="skglobe-hint" aria-hidden="true">Drag to spin · hover a skill</p>
    </div>
  );
}
