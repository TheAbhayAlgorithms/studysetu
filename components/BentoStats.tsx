"use client";

import { useEffect, useRef, useState } from "react";

interface BentoStatsProps {
  chapterCount: number;
  classCount: number;
  videoCount: number;
  noteCount: number;
  paperCount?: number;
}

interface StatTile {
  label: string;
  target: number;
}

export default function BentoStats({
  chapterCount,
  classCount,
  videoCount,
  noteCount,
  paperCount = 0,
}: BentoStatsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  const tiles: StatTile[] = [];
  if (chapterCount > 0) {
    tiles.push({ label: "NCERT Maths chapters", target: chapterCount });
  }
  if (classCount > 0) {
    tiles.push({ label: "CBSE classes covered", target: classCount });
  }
  if (videoCount > 0) {
    tiles.push({ label: "YouTube video lessons", target: videoCount });
  }
  if (noteCount > 0) {
    tiles.push({ label: "Study notes uploaded", target: noteCount });
  }
  if (paperCount > 0) {
    tiles.push({ label: "Question papers", target: paperCount });
  }

  const [counts, setCounts] = useState<number[]>(() => tiles.map((t) => t.target));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();

            // Count up once
            const start = performance.now();
            const duration = 650;
            const step = (now: number) => {
              const progress = Math.min(1, (now - start) / duration);
              setCounts(tiles.map((t) => Math.max(1, Math.round(t.target * progress))));
              if (progress < 1) {
                requestAnimationFrame(step);
              }
            };
            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="mt-14" aria-label="Study Setu facts">
      <div
        ref={containerRef}
        className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-4 items-stretch"
      >
        {/* Student illustration block */}
        <div
          aria-hidden="true"
          className={`bento-reveal ${visible ? "is-visible" : ""} bg-teal rounded-[24px] overflow-hidden flex items-end justify-center`}
        >
          <svg viewBox="0 0 240 200" fill="none" className="w-full h-full">
            <rect width="240" height="200" fill="#2B7E76" />
            <circle
              cx="34"
              cy="34"
              r="10"
              stroke="#FBF7F4"
              strokeWidth="2"
              opacity="0.5"
              strokeDasharray="3 3"
            />
            <path
              d="M196 34L208 24M208 42L220 38"
              stroke="#FBF7F4"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.6"
            />
            <path
              d="M62 200C66 154 90 138 120 138C150 138 174 154 178 200H62Z"
              fill="#FBF7F4"
              stroke="#25211E"
              strokeWidth="2.6"
            />
            <circle
              cx="120"
              cy="96"
              r="32"
              fill="#E8B89A"
              stroke="#25211E"
              strokeWidth="2.6"
            />
            <path
              d="M88 94C88 72 102 58 120 58C138 58 152 72 152 94C146 80 134 74 120 74C106 74 94 80 88 94Z"
              fill="#25211E"
            />
            <circle cx="109" cy="98" r="3" fill="#25211E" />
            <circle cx="131" cy="98" r="3" fill="#25211E" />
            <path
              d="M112 110C117 115 123 115 128 110"
              stroke="#25211E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M72 152L120 162L168 152V192L120 200L72 192V152Z"
              fill="#FF9D02"
              stroke="#25211E"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <line
              x1="120"
              y1="162"
              x2="120"
              y2="200"
              stroke="#25211E"
              strokeWidth="2.4"
            />
          </svg>
        </div>

        {/* Orange stat tiles for real facts only */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tiles.map((tile, idx) => (
            <div
              key={tile.label}
              style={{ transitionDelay: `${(idx + 1) * 90}ms` }}
              className={`bento-reveal ${
                visible ? "is-visible" : ""
              } bg-orange text-ink rounded-[24px] p-6 flex flex-col justify-center gap-1`}
            >
              <span className="font-[family-name:var(--font-heading)] text-5xl leading-none">
                {counts[idx] ?? tile.target}
              </span>
              <span className="font-bold text-base">{tile.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
