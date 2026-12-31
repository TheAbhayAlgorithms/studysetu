"use client";

import { useSyncExternalStore } from "react";
import type { Chapter, Note, Paper, Video } from "@/content/data";
import { isBeforeMathsExam } from "./BoardExamBanner";
import ResourceTabs from "./ResourceTabs";

interface ClassOrderSectionsProps {
  chapters: Chapter[];
  notes: Note[];
  papers: Paper[];
  videos: Video[];
}

const emptySubscribe = () => () => {};

export default function ClassOrderSections({
  chapters,
  notes,
  papers,
  videos,
}: ClassOrderSectionsProps) {
  const class10First = useSyncExternalStore(
    emptySubscribe,
    () => isBeforeMathsExam(),
    () => true
  );

  const class9Section = (
    <section
      key="class-9"
      id="class-9"
      className="mt-14 transition-opacity duration-300"
      aria-labelledby="class-9-heading"
    >
      <div className="mb-5">
        <div className="flex items-center gap-3 mb-1">
          <h2 id="class-9-heading" className="text-4xl m-0">
            Class 9
          </h2>
          <span className="inline-block bg-teal text-white text-xs font-bold px-3 py-1 rounded-full">
            Ready
          </span>
        </div>
        <p className="text-[#5A534D] m-0">
          NCERT Mathematics chapters, notes, and school/practice question papers.
        </p>
      </div>

      <ResourceTabs
        classLevel="IX"
        chapters={chapters.filter((c) => c.class === "IX")}
        notes={notes}
        papers={papers}
        videos={videos}
      />
    </section>
  );

  const class10Section = (
    <section
      key="class-10"
      id="class-10"
      className="mt-14 transition-opacity duration-300"
      aria-labelledby="class-10-heading"
    >
      <div className="mb-5">
        <div className="flex flex-wrap items-center gap-3 mb-1">
          <h2 id="class-10-heading" className="text-4xl m-0">
            Class 10
          </h2>
          <span className="inline-block bg-orange text-ink text-xs font-bold px-3.5 py-1 rounded-full">
            NCERT chapters ready, video sessions coming soon
          </span>
        </div>
        <p className="text-[#5A534D] max-w-xl m-0">
          NCERT Mathematics chapters, notes, practice papers, and official CBSE sample papers.
        </p>
      </div>

      <ResourceTabs
        classLevel="X"
        chapters={chapters.filter((c) => c.class === "X")}
        notes={notes}
        papers={papers}
        videos={videos}
      />
    </section>
  );

  return <>{class10First ? [class10Section, class9Section] : [class9Section, class10Section]}</>;
}
