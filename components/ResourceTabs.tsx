"use client";

import { useEffect, useMemo, useState } from "react";
import type { Chapter, Note, Paper, Video } from "@/content/data";
import {
  cbseSamplePapers2026,
  officialBookPage,
  officialClass10BookPage,
  withBasePath,
} from "@/content/data";
import ChapterCard from "./ChapterCard";
import EmptyState from "./EmptyState";
import type { BookOption } from "./FinderBar";
import { useProgress } from "./ProgressContext";
import ThemedSelect from "./ThemedSelect";

interface ResourceTabsProps {
  classLevel: "IX" | "X";
  chapters?: Chapter[];
  notes: Note[];
  papers: Paper[];
  videos?: Video[];
}

function isLocalFile(link: string): boolean {
  const clean = link.trim().toLowerCase();
  return clean.startsWith("/notes/") || clean.startsWith("/papers/");
}

export default function ResourceTabs({
  classLevel,
  chapters = [],
  notes,
  papers,
  videos = [],
}: ResourceTabsProps) {
  const isClass9 = classLevel === "IX";
  const { doneIds, resetProgress, hydrated } = useProgress();

  const [activeTab, setActiveTab] = useState<"ncert" | "notes" | "papers">(
    "ncert"
  );
  const [activeBook, setActiveBook] = useState<BookOption>(
    "Ganita Manjari Part I"
  );

  const [noteChapterFilter, setNoteChapterFilter] = useState<string>("all");
  const [noteQuery, setNoteQuery] = useState("");
  const [paperYearFilter, setPaperYearFilter] = useState<string>("all");
  const [paperQuery, setPaperQuery] = useState("");

  // Sync with FinderBar events & #c9-papers / #c9-notes hash jumps
  useEffect(() => {
    function scrollToIdAfterRender(id: string) {
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    }

    if (!isClass9) {
      function onC10TabEvent(e: Event) {
        const detail = (
          e as CustomEvent<{ tab?: "ncert" | "notes" | "papers" }>
        ).detail;
        if (detail?.tab) setActiveTab(detail.tab);
      }
      window.addEventListener("studysetu:c10tab", onC10TabEvent);
      return () =>
        window.removeEventListener("studysetu:c10tab", onC10TabEvent);
    }

    function onBookEvent(e: Event) {
      const detail = (
        e as CustomEvent<{
          book?: BookOption;
          tab?: "ncert" | "notes" | "papers";
        }>
      ).detail;
      if (detail?.book) setActiveBook(detail.book);
      if (detail?.tab) setActiveTab(detail.tab);
    }

    function onHashJump() {
      if (window.location.hash === "#c9-papers") {
        setActiveTab("papers");
        scrollToIdAfterRender("c9-papers");
      } else if (window.location.hash === "#c9-notes") {
        setActiveTab("notes");
        scrollToIdAfterRender("c9-notes");
      }
    }

    onHashJump();
    window.addEventListener("studysetu:book", onBookEvent);
    window.addEventListener("hashchange", onHashJump);
    return () => {
      window.removeEventListener("studysetu:book", onBookEvent);
      window.removeEventListener("hashchange", onHashJump);
    };
  }, [isClass9]);

  const classNotes = useMemo(
    () => notes.filter((n) => n.class === classLevel),
    [notes, classLevel]
  );

  const classPapers = useMemo(
    () => papers.filter((p) => p.class === classLevel),
    [papers, classLevel]
  );

  const noteChapters = useMemo(() => {
    const nums = new Set<number>();
    chapters.forEach((c) => nums.add(c.number));
    classNotes.forEach((n) => nums.add(n.chapter));
    return Array.from(nums).sort((a, b) => a - b);
  }, [chapters, classNotes]);

  const paperYears = useMemo(() => {
    const yrs = new Set<string>();
    classPapers.forEach((p) => {
      if (p.year) yrs.add(p.year);
    });
    return Array.from(yrs).sort().reverse();
  }, [classPapers]);

  const filteredChapters = useMemo(
    () =>
      isClass9
        ? chapters.filter((c) => c.class === "IX" && c.book === activeBook)
        : chapters.filter((c) => c.class === "X"),
    [isClass9, chapters, activeBook]
  );

  const filteredNotes = useMemo(() => {
    const q = noteQuery.trim().toLowerCase();
    return classNotes.filter((n) => {
      if (noteChapterFilter !== "all" && String(n.chapter) !== noteChapterFilter) {
        return false;
      }
      if (q) {
        const hay = `${n.title} ${n.subject} ${n.chapter}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [classNotes, noteChapterFilter, noteQuery]);

  const filteredPapers = useMemo(() => {
    const q = paperQuery.trim().toLowerCase();
    return classPapers.filter((p) => {
      if (paperYearFilter !== "all" && p.year !== paperYearFilter) {
        return false;
      }
      if (q) {
        const hay = `${p.title} ${p.subject} ${p.year} ${p.type}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [classPapers, paperYearFilter, paperQuery]);

  const totalChapters = chapters.length;
  const doneCount = hydrated
    ? chapters.filter((c) => doneIds.has(c.id)).length
    : 0;
  const progressPct =
    totalChapters > 0 ? Math.round((doneCount / totalChapters) * 100) : 0;

  return (
    <div>
      {/* Progress Bar & Counter */}
      {totalChapters > 0 && (
        <div className="bg-card-grey rounded-[20px] p-4 mb-5 border border-[#E2DBD4]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <p className="text-sm font-bold text-ink m-0">
              {doneCount} of {totalChapters} chapters done
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-xs text-[#5A534D]">
                Progress is saved only in this browser
              </span>
              {doneCount > 0 && (
                <button
                  type="button"
                  onClick={resetProgress}
                  className="text-xs font-bold text-deep-teal underline underline-offset-4 min-h-[44px] px-2 cursor-pointer"
                >
                  Reset progress
                </button>
              )}
            </div>
          </div>
          <div
            className="w-full h-2.5 bg-white rounded-full overflow-hidden border border-[#E2DBD4]"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Class ${classLevel === "X" ? "10" : "9"} chapter progress`}
          >
            <div
              className="h-full bg-teal rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}

      {/* Pill Tabs (Selected = teal fill with tick) */}
      <div
        className="flex flex-wrap gap-2.5 mb-5"
        role="tablist"
        aria-label={`Class ${classLevel} resources`}
      >
        {(
          [
            { key: "ncert", label: "NCERT Book" },
            { key: "notes", label: "Notes" },
            { key: "papers", label: "Papers" },
          ] as const
        ).map((tab) => {
          const selected = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full font-bold text-sm cursor-pointer transition-colors duration-200 ${
                selected
                  ? "bg-teal text-white"
                  : "bg-card-grey text-ink hover:bg-[#E4DFDA]"
              }`}
            >
              {selected && <span aria-hidden="true">&#10003;</span>}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* NCERT Book Panel */}
      {activeTab === "ncert" && (
        <div role="tabpanel" className="transition-opacity duration-200">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            {isClass9 ? (
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Select Mathematics book part"
              >
                {(
                  [
                    "Ganita Manjari Part I",
                    "Ganita Manjari Part II",
                  ] as BookOption[]
                ).map((book) => {
                  const selected = activeBook === book;
                  return (
                    <button
                      key={book}
                      type="button"
                      onClick={() => setActiveBook(book)}
                      className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full font-bold text-sm cursor-pointer transition-colors duration-200 ${
                        selected
                          ? "bg-teal text-white"
                          : "bg-card-grey text-ink hover:bg-[#E4DFDA]"
                      }`}
                    >
                      {selected && <span aria-hidden="true">&#10003;</span>}
                      {book === "Ganita Manjari Part I"
                        ? "Part I (Ch 1–8)"
                        : "Part II (Ch 9–14)"}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-bold text-sm bg-card-grey text-ink">
                Mathematics (14 Chapters)
              </span>
            )}

            <a
              href={isClass9 ? officialBookPage : officialClass10BookPage}
              target="_blank"
              rel="noopener"
              className="text-deep-teal font-bold underline underline-offset-4 text-sm min-h-[44px] inline-flex items-center"
            >
              Official NCERT Book Page &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredChapters.map((ch) => {
              const matchedNote = classNotes.find(
                (n) => n.chapter === ch.number
              )?.link;
              const matchedVideo = videos.find(
                (v) =>
                  v.class === classLevel &&
                  v.chapter.toLowerCase().includes(String(ch.number))
              )?.url;
              return (
                <ChapterCard
                  key={ch.id}
                  chapter={ch}
                  matchedNoteLink={matchedNote}
                  matchedVideoLink={matchedVideo}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Notes Panel */}
      {activeTab === "notes" && (
        <div
          id={isClass9 ? "c9-notes" : "c10-notes"}
          role="tabpanel"
          className="transition-opacity duration-200"
        >
          <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-4 mb-5 items-end">
            <ThemedSelect
              id={`${classLevel}-notes-chapter`}
              label="Chapter"
              value={noteChapterFilter}
              options={[
                { value: "all", label: "All Chapters" },
                ...noteChapters.map((num) => ({
                  value: String(num),
                  label: `Chapter ${num}`,
                })),
              ]}
              onChange={setNoteChapterFilter}
              labelClassName="text-sm font-bold text-[#5A534D]"
              triggerClassName="!min-h-[44px] !text-sm border border-[#E2DBD4]"
            />

            <div className="flex flex-col gap-1.5 min-w-0">
              <label
                htmlFor={`${classLevel}-notes-search`}
                className="text-sm font-bold text-[#5A534D]"
              >
                Search notes
              </label>
              <input
                id={`${classLevel}-notes-search`}
                type="search"
                value={noteQuery}
                onChange={(e) => setNoteQuery(e.target.value)}
                placeholder="Search by title or topic..."
                className="w-full min-h-[44px] px-3.5 py-2 rounded-[14px] bg-white text-ink border border-[#E2DBD4] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredNotes.length === 0 ? (
              <EmptyState message="Notes coming soon." />
            ) : (
              filteredNotes.map((item, idx) => {
                const local = isLocalFile(item.link);
                const href = local ? withBasePath(item.link) : item.link;
                return (
                  <article
                    key={`${item.title}-${idx}`}
                    className="hover-card bg-white text-ink border border-[#E2DBD4] rounded-[24px] p-5 flex flex-col justify-between gap-4 min-w-0 active:scale-[0.98]"
                  >
                    <div>
                      <span className="inline-block bg-card-grey text-ink text-xs font-bold px-2.5 py-1 rounded-full mb-2">
                        {item.type}
                      </span>
                      <h3 className="text-xl text-ink mb-1">{item.title}</h3>
                      <p className="text-sm text-[#5A534D] m-0">
                        {item.subject} &middot; Chapter {item.chapter}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={href}
                        target="_blank"
                        rel={local ? undefined : "noopener"}
                        className="btn-primary !min-h-[44px] !py-2 !px-4 text-sm"
                      >
                        View
                      </a>
                      {local && (
                        <a
                          href={href}
                          download
                          className="btn-secondary !min-h-[44px] !py-2 !px-4 text-sm"
                        >
                          Download
                        </a>
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Papers Panel */}
      {activeTab === "papers" && (
        <div
          id={isClass9 ? "c9-papers" : "c10-papers"}
          role="tabpanel"
          className="transition-opacity duration-200"
        >
          <h3 className="text-2xl text-ink mb-3">Question Papers</h3>

          {isClass9 ? (
            <div className="bg-card-grey border-l-4 border-orange rounded-xl p-4 mb-5 text-sm text-ink">
              <strong>School &amp; Practice Papers:</strong> Class 9 has no board exam, so these are school or practice papers added by the teacher.
            </div>
          ) : (
            <div className="bg-card-grey border border-[#E2DBD4] rounded-[24px] p-5 mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h4 className="text-xl text-ink mb-1">
                  Class 10 Official Sample Papers (2026–27)
                </h4>
                <p className="text-sm text-[#5A534D] m-0">
                  Open official CBSE Academic sample question papers and marking schemes.
                </p>
              </div>
              <a
                href={cbseSamplePapers2026}
                target="_blank"
                rel="noopener"
                className="btn-primary"
              >
                Sample Papers
              </a>
            </div>
          )}

          {paperYears.length > 0 && (
            <div
              className="flex flex-wrap gap-2 mb-4"
              role="group"
              aria-label="Filter papers by year"
            >
              <button
                type="button"
                onClick={() => setPaperYearFilter("all")}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-1.5 rounded-full font-bold text-sm cursor-pointer ${
                  paperYearFilter === "all"
                    ? "bg-teal text-white"
                    : "bg-card-grey text-ink"
                }`}
              >
                {paperYearFilter === "all" && (
                  <span aria-hidden="true">&#10003;</span>
                )}
                All Years
              </button>
              {paperYears.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setPaperYearFilter(yr)}
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-1.5 rounded-full font-bold text-sm cursor-pointer ${
                    paperYearFilter === yr
                      ? "bg-teal text-white"
                      : "bg-card-grey text-ink"
                  }`}
                >
                  {paperYearFilter === yr && (
                    <span aria-hidden="true">&#10003;</span>
                  )}
                  {yr}
                </button>
              ))}
            </div>
          )}

          <div className="mb-5 max-w-md">
            <label
              htmlFor={`${classLevel}-papers-search`}
              className="block text-sm font-bold mb-1 text-[#5A534D]"
            >
              Search papers
            </label>
            <input
              id={`${classLevel}-papers-search`}
              type="search"
              value={paperQuery}
              onChange={(e) => setPaperQuery(e.target.value)}
              placeholder="Search by title or year..."
              className="w-full min-h-[44px] px-3.5 py-2 rounded-[14px] bg-white text-ink border border-[#E2DBD4] text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPapers.length === 0 ? (
              <EmptyState
                title="Question papers coming soon"
                message="First lesson coming soon, subscribe to catch it."
              />
            ) : (
              filteredPapers.map((item, idx) => {
                const local = isLocalFile(item.link);
                const href = local ? withBasePath(item.link) : item.link;
                return (
                  <article
                    key={`${item.title}-${idx}`}
                    className="hover-card bg-white text-ink border border-[#E2DBD4] rounded-[24px] p-5 flex flex-col justify-between gap-4 min-w-0 active:scale-[0.98]"
                  >
                    <div>
                      <span className="inline-block bg-card-grey text-ink text-xs font-bold px-2.5 py-1 rounded-full mb-2">
                        {item.type}
                      </span>
                      <h3 className="text-xl text-ink mb-1">{item.title}</h3>
                      <p className="text-sm text-[#5A534D] m-0">
                        {item.subject} &middot; {item.year}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={href}
                        target="_blank"
                        rel={local ? undefined : "noopener"}
                        className="btn-primary !min-h-[44px] !py-2 !px-4 text-sm"
                      >
                        View
                      </a>
                      {local && (
                        <a
                          href={href}
                          download
                          className="btn-secondary !min-h-[44px] !py-2 !px-4 text-sm"
                        >
                          Download
                        </a>
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
