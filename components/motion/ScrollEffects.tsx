"use client";

import { useEffect } from "react";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const FROM: Record<string, Keyframe> = {
  up: { translate: "0 36px" },
  left: { translate: "-56px 0" },
  right: { translate: "56px 0" },
  zoom: { translate: "0 24px", scale: "0.95" },
  fade: {},
};

/** Animate a [data-reveal] element into place. Uses the Web Animations API rather than
 *  toggling attributes, so React never sees DOM changes it didn't make (no hydration warnings). */
function reveal(el: HTMLElement) {
  const from = FROM[el.dataset.reveal || "up"] ?? FROM.up;
  const index = Number.parseFloat(getComputedStyle(el).getPropertyValue("--reveal-i")) || 0;
  el.animate(
    [
      { opacity: 0, ...from },
      { opacity: 1, translate: "0 0", scale: "1" },
    ],
    { duration: 900, delay: index * 100, easing: EASE, fill: "both" },
  );
}

/**
 * Page-wide scroll behaviour, mounted once in the root layout:
 * - animates [data-reveal] elements in as they scroll into view (see globals.css);
 * - sets [data-scrolled] and [data-scroll-dir] on <html> for the sticky header.
 * New elements (route changes, filtered lists) are picked up by a MutationObserver.
 */
export function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      root.toggleAttribute("data-scrolled", y > 8);
      if (Math.abs(y - lastY) > 6) {
        root.dataset.scrollDir = y > lastY && y > 320 ? "down" : "up";
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          if (!reduceMotion.matches) reveal(entry.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    let scanFrame = 0;
    const scan = () => {
      scanFrame = 0;
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(() => {
      if (!scanFrame) scanFrame = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(scanFrame);
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
