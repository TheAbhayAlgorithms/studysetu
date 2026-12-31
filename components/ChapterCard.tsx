"use client";

import type { Chapter } from "@/content/data";
import { officialBookPage, officialClass10BookPage, withBasePath } from "@/content/data";
import { useProgress } from "./ProgressContext";

interface ChapterCardProps {
  chapter: Chapter;
  matchedNoteLink?: string;
  matchedVideoLink?: string;
  showClassBadge?: boolean;
}

export default function ChapterCard({
  chapter,
  matchedNoteLink,
  matchedVideoLink,
  showClassBadge = false,
}: ChapterCardProps) {
  const { doneIds, toggleDone, hydrated } = useProgress();
  const isDone = hydrated && doneIds.has(chapter.id);

  const ncertLink =
    chapter.pdfUrl ||
    (chapter.class === "X" ? officialClass10BookPage : officialBookPage);
  const notesLink = chapter.notesUrl || matchedNoteLink;
  const videoLink = chapter.videoUrl || matchedVideoLink;

  const isLocalNotes =
    notesLink &&
    (notesLink.startsWith("/notes/") || notesLink.startsWith("/papers/"));

  return (
    <article
      className={`hover-card bg-white border rounded-[24px] p-5 flex flex-col justify-between gap-4 min-w-0 transition-transform duration-200 active:scale-[0.98] ${
        isDone ? "border-teal" : "border-[#E2DBD4]"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-[family-name:var(--font-heading)] text-2xl leading-none text-teal font-extrabold">
              Ch {chapter.number}
            </span>
            {showClassBadge && (
              <span className="inline-block bg-card-grey text-ink text-xs font-bold px-2.5 py-1 rounded-full">
                Class {chapter.class === "X" ? "10" : "9"}
              </span>
            )}
          </div>

          <label className="inline-flex items-center gap-2 min-h-[44px] px-2.5 -mr-2 -mt-2 rounded-xl cursor-pointer select-none text-sm font-bold text-ink hover:bg-card-grey transition-colors">
            <input
              type="checkbox"
              checked={isDone}
              onChange={() => toggleDone(chapter.id)}
              aria-label={`Mark Chapter ${chapter.number} (${chapter.title}) as done`}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-200 ${
                isDone
                  ? "bg-teal border-teal text-white"
                  : "bg-white border-[#B9B0A7]"
              }`}
            >
              {isDone && (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </span>
            <span>Done</span>
          </label>
        </div>

        <h3 className="text-xl text-ink mb-1">{chapter.title}</h3>
        <p className="text-sm text-[#5A534D] m-0">{chapter.book}</p>
      </div>

      {/* Three actions together: Video, Notes, NCERT */}
      <div className="flex flex-wrap items-center gap-2">
        {videoLink ? (
          <a
            href={videoLink}
            target="_blank"
            rel="noopener"
            className="btn-secondary !min-h-[44px] !py-2 !px-3.5 text-sm"
          >
            Video
          </a>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-[14px] bg-card-grey text-[#5A534D] opacity-70 text-xs font-bold cursor-not-allowed select-none"
          >
            Video - Coming soon
          </span>
        )}

        {notesLink ? (
          <a
            href={isLocalNotes ? withBasePath(notesLink) : notesLink}
            target="_blank"
            rel={isLocalNotes ? undefined : "noopener"}
            className="btn-secondary !min-h-[44px] !py-2 !px-3.5 text-sm"
          >
            Notes
          </a>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-[14px] bg-card-grey text-[#5A534D] opacity-70 text-xs font-bold cursor-not-allowed select-none"
          >
            Notes - Coming soon
          </span>
        )}

        <a
          href={ncertLink}
          target="_blank"
          rel="noopener"
          className="btn-primary !min-h-[44px] !py-2 !px-4 text-sm"
        >
          NCERT
        </a>
      </div>
    </article>
  );
}
