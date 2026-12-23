"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let revertContext: (() => void) | undefined;

    async function animatePage() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        const targets = gsap.utils.toArray<HTMLElement>(
          "[data-reveal], .about-section, .detail-hero, .detail-section",
        );
        targets.forEach((target) => {
          gsap.fromTo(
            target,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.72,
              ease: "power3.out",
              scrollTrigger: { trigger: target, start: "top 90%", once: true },
            },
          );
        });

        const grids = gsap.utils.toArray<HTMLElement>("main .grid");
        grids.forEach((grid) => {
          const cards = Array.from(grid.children).filter(
            (child): child is HTMLElement =>
              child instanceof HTMLElement && child.matches(".about-card, .card, .tilt-card"),
          );
          if (cards.length < 2) return;

          gsap.set(cards, { transformPerspective: 900, transformOrigin: "center bottom" });
          gsap.fromTo(
            cards,
            { autoAlpha: 0, y: 26, rotateX: -5 },
            {
              autoAlpha: 1,
              y: 0,
              rotateX: 0,
              duration: 0.76,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: { trigger: grid, start: "top 88%", once: true },
            },
          );
        });
      });

      revertContext = () => context.revert();
      ScrollTrigger.refresh();
    }

    void animatePage().catch((error: unknown) => {
      console.error("Page reveal animations could not be initialized.", error);
    });

    return () => {
      disposed = true;
      revertContext?.();
    };
  }, [pathname]);

  return null;
}
