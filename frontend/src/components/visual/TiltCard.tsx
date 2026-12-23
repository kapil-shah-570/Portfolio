"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { gsap } from "gsap";

export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useRef<((value: number) => unknown) | undefined>(undefined);
  const rotateY = useRef<((value: number) => unknown) | undefined>(undefined);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    gsap.set(card, { transformPerspective: 1000, transformOrigin: "center" });
    rotateX.current = gsap.quickTo(card, "rotationX", { duration: 0.55, ease: "power3.out" });
    rotateY.current = gsap.quickTo(card, "rotationY", { duration: 0.55, ease: "power3.out" });

    return () => {
      gsap.killTweensOf(card);
      rotateX.current = undefined;
      rotateY.current = undefined;
    };
  }, []);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateX.current?.(-y * 8);
    rotateY.current?.(x * 10);
    event.currentTarget.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  }

  function resetTilt() {
    rotateX.current?.(0);
    rotateY.current?.(0);
  }

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      {children}
    </div>
  );
}
