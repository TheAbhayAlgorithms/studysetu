"use client";

import { useEffect } from "react";

export default function MagneticEffect() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !finePointer) return;

    let activeBtn: HTMLElement | null = null;

    function resetBtn(btn: HTMLElement | null) {
      if (!btn) return;
      btn.style.removeProperty("--mag-x");
      btn.style.removeProperty("--mag-y");
    }

    function handleMouseMove(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest<HTMLElement>(".btn-primary, .btn-secondary") ?? null;

      if (btn !== activeBtn) {
        resetBtn(activeBtn);
        activeBtn = btn;
      }

      if (!btn || btn.getAttribute("aria-disabled") === "true") return;

      const rect = btn.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      const maxOffset = 7;

      const moveX = Math.max(-maxOffset, Math.min(maxOffset, relX * 0.22));
      const moveY = Math.max(-maxOffset, Math.min(maxOffset, relY * 0.22));

      btn.style.setProperty("--mag-x", `${moveX.toFixed(2)}px`);
      btn.style.setProperty("--mag-y", `${moveY.toFixed(2)}px`);
    }

    function handleMouseLeave() {
      resetBtn(activeBtn);
      activeBtn = null;
    }

    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      resetBtn(activeBtn);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return null;
}
