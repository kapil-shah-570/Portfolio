"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Scene3D } from "./Scene3D";

export type DeskPost = { title: string; tag?: string; minutes?: number };

const TYPE_MS = 45;
const HOLD_MS = 2600;
const ERASE_MS = 18;

/**
 * The blog hero: a 3D editor window that types out real article titles one
 * character at a time, fills in the body lines, and shows a reading-time ring.
 * Topic tags float around it. Without posts it types a status line, never a
 * made-up title. Reduced motion shows the first title fully written.
 */
export function WritingDesk3D({ posts, tags }: { posts: DeskPost[]; tags: string[] }) {
  const queue: DeskPost[] = posts.length ? posts.slice(0, 5) : [{ title: "Drafting the next article…" }];
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [erasing, setErasing] = useState(false);
  const [still, setStill] = useState(false);
  const [tick, setTick] = useState(0); // re-checks while the tab is hidden
  const current = queue[index % queue.length];
  const full = current.title;

  useEffect(() => {
    const frame = requestAnimationFrame(() => setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (still) return;
    let delay = erasing ? ERASE_MS : TYPE_MS;
    if (!erasing && typed >= full.length) delay = HOLD_MS;
    const timer = window.setTimeout(() => {
      if (document.visibilityState !== "visible") return setTick((value) => value + 1);
      if (!erasing && typed < full.length) setTyped(typed + 1);
      else if (!erasing) setErasing(true);
      else if (typed > 0) setTyped(typed - 1);
      else { setErasing(false); setIndex((value) => value + 1); }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [typed, erasing, full, still, tick]);

  const shownText = still ? full : full.slice(0, typed);
  const done = still || (!erasing && typed >= full.length);
  const minutes = current.minutes ?? 0;
  const chips = (tags.length ? tags : ["Engineering", "Design", "Lessons"]).slice(0, 5);

  return (
    <Scene3D className="desk3d" intensity={10}>
      <div className="desk3d-stage" data-stage>
        <div className="desk3d-glow" aria-hidden="true" />

        <div className="desk3d-window" aria-hidden="true">
          <div className="desk3d-bar">
            <span className="desk3d-dots"><i /><i /><i /></span>
            <span className="desk3d-file">{current.tag ? `${current.tag.toLowerCase().replace(/\s+/g, "-")}.md` : "draft.md"}</span>
            <span className="desk3d-live"><b /> Writing</span>
          </div>
          <div className="desk3d-body">
            <span className="desk3d-hash">#</span>
            <p className="desk3d-title">{shownText}<span className={`desk3d-caret${done ? " is-idle" : ""}`} /></p>
            <div className={`desk3d-lines${done ? " is-filled" : ""}`} key={index}>
              {[92, 84, 96, 70, 88, 58].map((width, line) => (
                <span key={line} style={{ "--w": `${width}%`, "--d": `${line * 0.12}s` } as CSSProperties} />
              ))}
            </div>
          </div>
          <div className="desk3d-foot">
            <span>{queue.length > 1 ? `Article ${(index % queue.length) + 1} of ${queue.length}` : "Latest"}</span>
            {current.tag && <span className="desk3d-tag">#{current.tag}</span>}
          </div>
        </div>

        {minutes > 0 && (
          <div className="desk3d-ring" aria-hidden="true">
            <svg viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="18" className="desk3d-ring-track" />
              <circle cx="22" cy="22" r="18" className={`desk3d-ring-fill${done ? " is-full" : ""}`} key={`ring-${index}`} />
            </svg>
            <span><b>{minutes}</b> min</span>
          </div>
        )}

        {chips.map((chip, chipIndex) => (
          <span key={chip} className={`desk3d-chip desk3d-chip-${chipIndex}`} aria-hidden="true">#{chip}</span>
        ))}

        <span className="desk3d-pen" aria-hidden="true" />
        <p className="sr-only">Latest article: {full}</p>
      </div>
    </Scene3D>
  );
}
