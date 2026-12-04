"use client";

import { useEffect } from "react";

export default function EditorialMotion() {
  useEffect(() => {
    const frames = Array.from(document.querySelectorAll<HTMLElement>(".editorial-home [data-editorial-frame]"));
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const draw = () => {
      raf = 0;
      if (preference.matches) return;
      const height = window.innerHeight;
      const positions = frames.map((frame) => {
        const top = frame.getBoundingClientRect().top;
        const progress = Math.max(0, Math.min(1, (height * .94 - top) / (height * .37)));
        return progress * progress * (3 - 2 * progress);
      });
      frames.forEach((frame, index) => {
        const open = 1 - positions[index];
        frame.style.setProperty("--frame-inset", (open * 27).toFixed(1) + "px");
        frame.style.setProperty("--frame-opacity", (.28 + positions[index] * .54).toFixed(2));
      });
    };
    const queue = () => {
      if (!raf && !preference.matches) raf = window.requestAnimationFrame(draw);
    };

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    preference.addEventListener("change", queue);
    queue();
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      preference.removeEventListener("change", queue);
      window.cancelAnimationFrame(raf);
      frames.forEach((frame) => {
        frame.style.removeProperty("--frame-inset");
        frame.style.removeProperty("--frame-opacity");
      });
    };
  }, []);
  return null;
}
