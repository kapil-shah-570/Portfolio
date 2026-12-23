"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Scene3D } from "./Scene3D";

export type VaultDoc = { title: string; issuer?: string; date?: string; verified?: boolean };

const INTERVAL = 3600;

/** A rosette seal: scalloped badge with a check mark, drawn in SVG. */
export function CertSeal({ className = "" }: { className?: string }) {
  const points = Array.from({ length: 24 }, (_, index) => {
    const angle = (index / 24) * Math.PI * 2;
    const radius = index % 2 ? 42 : 48;
    return `${(50 + Math.cos(angle) * radius).toFixed(1)},${(50 + Math.sin(angle) * radius).toFixed(1)}`;
  }).join(" ");
  return (
    <svg className={`cert-seal-svg ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <polygon className="cert-seal-burst" points={points} />
      <circle className="cert-seal-ring" cx="50" cy="50" r="33" />
      <circle className="cert-seal-ring is-inner" cx="50" cy="50" r="27" />
      <path className="cert-seal-check" d="m38 51 8 8 17-18" />
    </svg>
  );
}

/**
 * The certificates hero: a fanned 3D stack of certificate documents. Every few
 * seconds the front one is dealt to the back; on each new front document a scan
 * line sweeps across and a "Verified" stamp lands when it has a verification link.
 * Without certificates it shows blank templates (no made-up titles).
 */
export function CertVault3D({ docs, total }: { docs: VaultDoc[]; total: number }) {
  const deck: VaultDoc[] = docs.length
    ? docs.slice(0, 5)
    : Array.from({ length: 3 }, () => ({ title: "" }));
  const count = deck.length;
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = true;
    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; });
    observer.observe(root);
    const timer = window.setInterval(() => {
      if (!onScreen || document.visibilityState !== "visible") return;
      setActive((index) => {
        setLeaving(index);
        return (index + 1) % count;
      });
    }, INTERVAL);
    return () => { window.clearInterval(timer); observer.disconnect(); };
  }, [count]);

  const front = deck[active];

  return (
    <Scene3D className="vault3d" intensity={11}>
      <div ref={rootRef} className="vault3d-stage" data-stage>
        <div className="vault3d-glow" aria-hidden="true" />
        <div className="vault3d-deck" aria-hidden="true">
          {deck.map((doc, index) => {
            const position = (index - active + count) % count;
            const blank = !doc.title;
            return (
              <div
                key={index}
                className={`vault3d-doc${position === 0 ? " is-front" : ""}${leaving === index ? " is-leaving" : ""}${blank ? " is-blank" : ""}`}
                style={{ "--pos": position } as CSSProperties}
                onAnimationEnd={() => { if (leaving === index) setLeaving(null); }}
              >
                <span className="vault3d-border" />
                <span className="vault3d-head">Certificate</span>
                {blank ? (
                  <>
                    <span className="vault3d-line is-title" />
                    <span className="vault3d-line" />
                    <span className="vault3d-line is-short" />
                  </>
                ) : (
                  <>
                    <span className="vault3d-sub">This certifies completion of</span>
                    <strong className="vault3d-title">{doc.title}</strong>
                    <span className="vault3d-meta">{[doc.issuer, doc.date].filter(Boolean).join(" · ")}</span>
                  </>
                )}
                <span className="vault3d-sign"><i /><small>Issuer</small></span>
                <CertSeal className="vault3d-seal" />
                {position === 0 && <span key={`scan-${active}`} className="vault3d-scan" />}
                {position === 0 && doc.verified && <span key={`stamp-${active}`} className="vault3d-stamp">✓ Verified</span>}
              </div>
            );
          })}
        </div>
        <div className="vault3d-shadow" aria-hidden="true" />

        <div className="vault3d-chip vault3d-chip-a">
          <b>{total || "∞"}</b>
          <span>{total ? (total === 1 ? "Credential" : "Credentials") : "Being added"}</span>
        </div>
        <div className="vault3d-chip vault3d-chip-b" aria-live="off">
          <span className="status-dot" aria-hidden="true" />
          <span>{front?.verified ? "Verified online" : front?.title ? (front.issuer || "Independent") : "Vault opening soon"}</span>
        </div>
      </div>
    </Scene3D>
  );
}
