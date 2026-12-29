"use client";

import { useEffect, useState } from "react";

const PREFIX = "Keep your studies ";
const HIGHLIGHT = "on track";
const FULL_TEXT = PREFIX + HIGHLIGHT;

export default function TypewriterHeading() {
  const [count, setCount] = useState(FULL_TEXT.length);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      return;
    }

    let current = 0;
    let direction: "typing" | "pausing" | "deleting" = "typing";
    let pauseTicks = 0;

    const rafId = window.requestAnimationFrame(() => setCount(0));

    const timer = window.setInterval(() => {
      if (direction === "typing") {
        current += 1;
        setCount(current);
        if (current >= FULL_TEXT.length) {
          direction = "pausing";
          pauseTicks = 0;
        }
      } else if (direction === "pausing") {
        pauseTicks += 1;
        if (pauseTicks >= 24) {
          direction = "deleting";
        }
      } else {
        current -= 1;
        setCount(current);
        if (current <= 0) {
          direction = "typing";
        }
      }
    }, 75);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(timer);
    };
  }, []);

  const prefixText = FULL_TEXT.slice(0, Math.min(count, PREFIX.length));
  const highlightText =
    count > PREFIX.length ? FULL_TEXT.slice(PREFIX.length, count) : "";
  const isComplete = count >= FULL_TEXT.length;

  return (
    <h1
      aria-label={FULL_TEXT}
      className="text-[2.05rem] sm:text-5xl md:text-[3.4rem] mb-4 min-h-[2.4em]"
    >
      <span aria-hidden="true">
        {prefixText}
        {count <= PREFIX.length && (
          <span className="inline-block w-[3px] h-[0.9em] bg-orange align-middle ml-0.5 animate-pulse" />
        )}
        {count > PREFIX.length && (
          <>
            <br className="sm:hidden" />
            <span className="relative inline-block whitespace-nowrap">
              {highlightText}
              <span className="inline-block w-[3px] h-[0.9em] bg-orange align-middle ml-1 animate-pulse" />
              {isComplete && (
                <svg
                  className="absolute -left-1 -bottom-1.5 w-[calc(100%+8px)] h-4"
                  viewBox="0 0 210 18"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className="stroke-draw"
                    d="M3 12C48 4 132 3 207 10"
                    stroke="#FF9D02"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </span>
          </>
        )}
      </span>
    </h1>
  );
}
