"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A perspective container whose `[data-stage]` child leans toward the pointer.
 * Children placed inside the stage with translateZ() get real parallax depth.
 */
export function Scene3D({
  children,
  className = "",
  intensity = 12,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const stage = scene?.querySelector<HTMLElement>("[data-stage]");
    if (!scene || !stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let visible = true;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      stage.style.setProperty("--rx", `${(-currentY * intensity).toFixed(3)}deg`);
      stage.style.setProperty("--ry", `${(currentX * intensity * 1.25).toFixed(3)}deg`);
      const settled = Math.abs(targetX - currentX) < 0.001 && Math.abs(targetY - currentY) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const clamp = (value: number) => Math.max(-0.5, Math.min(0.5, value));

    const handlePointerMove = (event: PointerEvent) => {
      if (!visible || event.pointerType === "touch") return;
      const bounds = scene.getBoundingClientRect();
      targetX = clamp((event.clientX - (bounds.left + bounds.width / 2)) / bounds.width);
      targetY = clamp((event.clientY - (bounds.top + bounds.height / 2)) / bounds.height);
      schedule();
    };
    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(scene);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [intensity]);

  return (
    <div ref={sceneRef} className={`scene3d ${className}`}>
      {children}
    </div>
  );
}
