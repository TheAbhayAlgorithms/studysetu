"use client";

import { useEffect, useMemo, useState } from "react";
import type { Chapter, Note, Paper } from "@/content/data";
import {
  cbseSamplePapers2026,
  officialBookPage,
  officialClass10BookPage,
  withBasePath,
} from "@/content/data";
import ChapterCard from "./ChapterCard";
import EmptyState from "./EmptyState";
import type { BookOption } from "./FinderBar";

interface ResourceTabsProps {
  classLevel: "IX" | "X";
  chapters?: Chapter[];
  notes: Note[];
  papers: Paper[];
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
}: ResourceTabsProps) {
  const isClass9 = classLevel === "IX";

  const [c9Tab, setC9Tab] = useState<"ncert" | "notes" | "papers">("ncert");
  const [c10Tab, setC10Tab] = useState<"ncert" | "notes" | "papers">("ncert");
  const [activeBook, setActiveBook] = useState<BookOption>("Ganita Manjari Part I");

  const [noteChapterFilter, setNoteChapterFilter] = useState<string>("all");
  const [noteQuery, setNoteQuery] = useState("");
  const [paperYearFilter, setPaperYearFilter] = useState<string>("all");
  const [paperQuery, setPaperQuery] = useState("");

  // Sync with FinderBar events & hash jumps
  useEffect(() => {
    if (!isClass9) {
      function onC10TabEvent(e: Event) {
        const detail = (e as CustomEvent<{ tab?: "ncert" | "notes" | "papers" }>).detail;
        if (detail?.tab) setC10Tab(detail.tab);
      }
      window.addEventListener("studysetu:c10tab", onC10TabEvent);
      return () => window.removeEventListener("studysetu:c10tab", onC10TabEvent);
    }

    function onBookEvent(e: Event) {
      const detail = (e as CustomEvent<{ book?: BookOption; tab?: "ncert" | "notes" | "papers" }>).detail;
      if (detail?.book) setActiveBook(detail.book);
      if (detail?.tab) setC9Tab(detail.tab);
    }

    function onHashJump() {
      if (window.location.hash === "#c9-papers") {
        setC9Tab("papers");
      } else if (window.location.hash === "#c9-notes") {
        setC9Tab("notes");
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

  const activeTab = isClass9 ? c9Tab : c10Tab;

  return (
    <div>
      {/* Pill Tabs (Selected = teal fill with tick) */}
      <div className="flex flex-wrap gap-2.5 mb-5" role="tablist" aria-label={`Class ${classLevel} resources`}>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "ncert"}
          onClick={() => (isClass9 ? setC9Tab("ncert") : setC10Tab("ncert"))}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-sm cursor-pointer transition-colors ${
            activeTab === "ncert"
              ? isClass9
                ? "bg-teal text-white"
                : "bg-white text-ink"
              : isClass9
              ? "bg-card-grey text-ink hover:bg-[#E4DFDA]"
              : "bg-white/15 text-white hover:bg-white/25"
          }`}
        >
          {activeTab === "ncert" && <span aria-hidden="true">&#10003;</span>}
          NCERT Book
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "notes"}
          onClick={() => (isClass9 ? setC9Tab("notes") : setC10Tab("notes"))}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-sm cursor-pointer transition-colors ${
            activeTab === "notes"
              ? isClass9
                ? "bg-teal text-white"
                : "bg-white text-ink"
              : isClass9
              ? "bg-card-grey text-ink hover:bg-[#E4DFDA]"
              : "bg-white/15 text-white hover:bg-white/25"
          }`}
        >
          {activeTab === "notes" && <span aria-hidden="true">&#10003;</span>}
          Notes
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "papers"}
          onClick={() => (isClass9 ? setC9Tab("papers") : setC10Tab("papers"))}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-sm cursor-pointer transition-colors ${
            activeTab === "papers"
              ? isClass9
                ? "bg-teal text-white"
                : "bg-white text-ink"
              : isClass9
              ? "bg-card-grey text-ink hover:bg-[#E4DFDA]"
              : "bg-white/15 text-white hover:bg-white/25"
          }`}
        >
          {activeTab === "papers" && <span aria-hidden="true">&#10003;</span>}
          Papers
        </button>
      </div>

      {/* NCERT Book Panel (Class 9 & Class 10) */}
      {activeTab === "ncert" && (
        <div role="tabpanel">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            {isClass9 ? (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Select Mathematics book part">
                {(["Ganita Manjari Part I", "Ganita Manjari Part II"] as BookOption[]).map((book) => {
                  const selected = activeBook === book;
                  return (
                    <button
                      key={book}
                      type="button"
                      onClick={() => setActiveBook(book)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-bold text-sm cursor-pointer transition-colors ${
                        selected
                          ? "bg-teal text-white"
                          : "bg-card-grey text-ink hover:bg-[#E4DFDA]"
                      }`}
                    >
                      {selected && <span aria-hidden="true">&#10003;</span>}
                      {book === "Ganita Manjari Part I" ? "Part I (Ch 1–8)" : "Part II (Ch 9–14)"}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-bold text-sm bg-white/15 text-white">
                Mathematics (14 Chapters)
              </span>
            )}

            <a
              href={isClass9 ? officialBookPage : officialClass10BookPage}
              target="_blank"
              rel="noopener"
              className={`font-bold underline underline-offset-4 text-sm ${
                isClass9 ? "text-deep-teal" : "text-white"
              }`}
            >
              Official NCERT Book Page &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredChapters.map((ch) => (
              <ChapterCard
                key={`${ch.class}-${ch.number}`}
                chapter={ch}
                onOpenNotes={(num) => {
                  setNoteChapterFilter(String(num));
                  if (isClass9) {
                    setC9Tab("notes");
                  } else {
                    setC10Tab("notes");
                  }
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Notes Panel */}
      {activeTab === "notes" && (
        <div id={isClass9 ? "c9-notes" : "c10-notes"} role="tabpanel">
          <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-4 mb-5">
            <div className="flex flex-col gap-1 min-w-0">
              <label
                htmlFor={`${classLevel}-notes-chapter`}
                className={`text-sm font-bold ${isClass9 ? "text-[#5A534D]" : "text-white"}`}
              >
                Chapter
              </label>
              <select
                id={`${classLevel}-notes-chapter`}
                value={noteChapterFilter}
                onChange={(e) => setNoteChapterFilter(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-[14px] bg-white text-ink border border-[#E2DBD4] font-bold text-sm"
              >
                <option value="all">All Chapters</option>
                {noteChapters.map((num) => (
                  <option key={num} value={String(num)}>
                    Chapter {num}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1 min-w-0">
              <label
                htmlFor={`${classLevel}-notes-search`}
                className={`text-sm font-bold ${isClass9 ? "text-[#5A534D]" : "text-white"}`}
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
              <EmptyState message="Notes added in content/data.ts will appear right here." />
            ) : (
              filteredNotes.map((item, idx) => {
                const local = isLocalFile(item.link);
                const href = local ? withBasePath(item.link) : item.link;
                return (
                  <article
                    key={`${item.title}-${idx}`}
                    className="hover-card bg-white text-ink border border-[#E2DBD4] rounded-[24px] p-5 flex flex-col justify-between gap-4 min-w-0"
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
                        className="btn-primary !min-h-[42px] !py-2 !px-4 text-sm"
                      >
                        View
                      </a>
                      {local && (
                        <a
                          href={href}
                          download
                          className="btn-secondary !min-h-[42px] !py-2 !px-4 text-sm"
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
        <div id={isClass9 ? "c9-papers" : "c10-papers"} role="tabpanel">
          {isClass9 ? (
            <div className="bg-card-grey border-l-4 border-orange rounded-xl p-4 mb-5 text-sm text-ink">
              <strong>School &amp; Practice Papers:</strong> Class 9 has no board exam, so these are school or practice papers added by the teacher.
            </div>
          ) : (
            <div className="bg-white/15 border border-white/30 rounded-[24px] p-5 mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl text-white mb-1">
                  Class 10 Official Sample Papers (2026–27)
                </h3>
                <p className="text-sm text-white/90 m-0">
                  Open official CBSE Academic sample question papers and marking schemes.
                </p>
              </div>
              <a
                href={cbseSamplePapers2026}
                target="_blank"
                rel="noopener"
                className="btn-primary"
              >
                Open CBSE Sample Papers
              </a>
            </div>
          )}

          {paperYears.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filter papers by year">
              <button
                type="button"
                onClick={() => setPaperYearFilter("all")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-bold text-sm cursor-pointer ${
                  paperYearFilter === "all"
                    ? isClass9
                      ? "bg-teal text-white"
                      : "bg-white text-ink"
                    : isClass9
                    ? "bg-card-grey text-ink"
                    : "bg-white/15 text-white"
                }`}
              >
                {paperYearFilter === "all" && <span aria-hidden="true">&#10003;</span>}
                All Years
              </button>
              {paperYears.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setPaperYearFilter(yr)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-bold text-sm cursor-pointer ${
                    paperYearFilter === yr
                      ? isClass9
                        ? "bg-teal text-white"
                        : "bg-white text-ink"
                      : isClass9
                      ? "bg-card-grey text-ink"
                      : "bg-white/15 text-white"
                  }`}
                >
                  {paperYearFilter === yr && <span aria-hidden="true">&#10003;</span>}
                  {yr}
                </button>
              ))}
            </div>
          )}

          <div className="mb-5 max-w-md">
            <label
              htmlFor={`${classLevel}-papers-search`}
              className={`block text-sm font-bold mb-1 ${isClass9 ? "text-[#5A534D]" : "text-white"}`}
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
              <EmptyState message="Question papers added in content/data.ts will appear right here." />
            ) : (
              filteredPapers.map((item, idx) => {
                const local = isLocalFile(item.link);
                const href = local ? withBasePath(item.link) : item.link;
                return (
                  <article
                    key={`${item.title}-${idx}`}
                    className="hover-card bg-white text-ink border border-[#E2DBD4] rounded-[24px] p-5 flex flex-col justify-between gap-4 min-w-0"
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
                        className="btn-primary !min-h-[42px] !py-2 !px-4 text-sm"
                      >
                        View
                      </a>
                      {local && (
                        <a
                          href={href}
                          download
                          className="btn-secondary !min-h-[42px] !py-2 !px-4 text-sm"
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
