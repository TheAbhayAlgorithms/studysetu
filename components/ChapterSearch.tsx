"use client";

import { useMemo, useState } from "react";
import type { Chapter, Note, Video } from "@/content/data";
import ChapterCard from "./ChapterCard";

interface ChapterSearchProps {
  chapters: Chapter[];
  notes: Note[];
  videos: Video[];
}

export default function ChapterSearch({
  chapters,
  notes,
  videos,
}: ChapterSearchProps) {
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!trimmed) return [];
    return chapters.filter((ch) => {
      const numStr = String(ch.number);
      const chLabel = `ch ${numStr} chapter ${numStr}`;
      return (
        ch.title.toLowerCase().includes(trimmed) ||
        numStr === trimmed ||
        chLabel.includes(trimmed)
      );
    });
  }, [chapters, trimmed]);

  function findNoteLink(ch: Chapter): string | undefined {
    return notes.find((n) => n.class === ch.class && n.chapter === ch.number)
      ?.link;
  }

  function findVideoLink(ch: Chapter): string | undefined {
    return videos.find(
      (v) =>
        v.class === ch.class &&
        v.chapter.toLowerCase().includes(String(ch.number))
    )?.url;
  }

  return (
    <section className="mt-10" aria-label="Search chapters across Class 9 and Class 10">
      <div className="bg-card-grey rounded-[24px] p-5 border border-[#E2DBD4]">
        <label
          htmlFor="global-chapter-search"
          className="block font-[family-name:var(--font-heading)] text-2xl text-ink mb-2"
        >
          Search chapters (Class 9 &amp; Class 10)
        </label>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            id="global-chapter-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type chapter name or number (e.g. Triangles, 4)..."
            className="flex-1 min-h-[44px] px-4 py-2 rounded-[14px] bg-white text-ink border border-[#E2DBD4] text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="btn-secondary !min-h-[44px] !py-2 !px-4 text-sm cursor-pointer shrink-0"
            >
              Clear
            </button>
          )}
        </div>

        {trimmed && (
          <div className="mt-5">
            {matches.length === 0 ? (
              <p className="text-sm font-bold text-[#5A534D] m-0 py-2">
                No chapter found
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {matches.map((ch) => (
                  <ChapterCard
                    key={ch.id}
                    chapter={ch}
                    matchedNoteLink={findNoteLink(ch)}
                    matchedVideoLink={findVideoLink(ch)}
                    showClassBadge
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
