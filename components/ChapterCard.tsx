import type { Chapter } from "@/content/data";
import { officialBookPage } from "@/content/data";

interface ChapterCardProps {
  chapter: Chapter;
  onOpenNotes: (chapterNumber: number) => void;
}

export default function ChapterCard({ chapter, onOpenNotes }: ChapterCardProps) {
  const link = chapter.pdfUrl || officialBookPage;

  return (
    <article className="hover-card bg-white border border-[#E2DBD4] rounded-[24px] p-5 flex flex-col justify-between gap-4 min-w-0">
      <div>
        <div className="font-[family-name:var(--font-heading)] text-3xl leading-none text-teal mb-1.5">
          Ch {chapter.number}
        </div>
        <h3 className="text-xl text-ink mb-1">{chapter.title}</h3>
        <p className="text-sm text-[#5A534D] m-0">{chapter.book}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={link}
          target="_blank"
          rel="noopener"
          className="btn-primary !min-h-[42px] !py-2 !px-4 text-sm"
        >
          Read chapter
        </a>
        <button
          type="button"
          onClick={() => onOpenNotes(chapter.number)}
          className="btn-secondary !min-h-[42px] !py-2 !px-4 text-sm cursor-pointer"
        >
          Notes
        </button>
      </div>
    </article>
  );
}
