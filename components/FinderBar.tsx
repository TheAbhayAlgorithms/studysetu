"use client";

import { useEffect, useState } from "react";

export type BookOption =
  | "Ganita Manjari Part I"
  | "Ganita Manjari Part II"
  | "Mathematics";

export default function FinderBar() {
  const [selectedClass, setSelectedClass] = useState<"IX" | "X">("IX");
  const [selectedBook, setSelectedBook] = useState<BookOption>(
    "Ganita Manjari Part I"
  );

  // Read URL hash ONLY on client after mount to avoid hydration errors
  useEffect(() => {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw || !raw.includes("=")) return;
    const params = new URLSearchParams(raw);
    const cls = params.get("class");
    const book = params.get("book");
    if (cls === "X") {
      setSelectedClass("X");
      setSelectedBook("Mathematics");
    } else if (cls === "IX") {
      setSelectedClass("IX");
      if (
        book === "Ganita Manjari Part II" ||
        book === "Ganita Manjari Part I"
      ) {
        setSelectedBook(book);
        window.dispatchEvent(
          new CustomEvent("studysetu:book", { detail: { book } })
        );
      }
    }
  }, []);

  function writeHash(cls: "IX" | "X", book: BookOption) {
    const params = new URLSearchParams();
    params.set("class", cls);
    params.set("subject", "Mathematics");
    params.set("book", cls === "X" ? "Mathematics" : book);
    window.history.replaceState(null, "", `#${params.toString()}`);
  }

  function handleClassChange(cls: "IX" | "X") {
    setSelectedClass(cls);
    const nextBook: BookOption =
      cls === "X" ? "Mathematics" : "Ganita Manjari Part I";
    setSelectedBook(nextBook);
    writeHash(cls, nextBook);
  }

  function handleBookChange(book: BookOption) {
    setSelectedBook(book);
    writeHash(selectedClass, book);
    if (selectedClass === "IX") {
      window.dispatchEvent(
        new CustomEvent("studysetu:book", { detail: { book } })
      );
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    writeHash(selectedClass, selectedBook);

    if (selectedClass === "X") {
      window.dispatchEvent(
        new CustomEvent("studysetu:c10tab", { detail: { tab: "ncert" } })
      );
      const el = document.getElementById("class-10");
      el?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    window.dispatchEvent(
      new CustomEvent("studysetu:book", {
        detail: { book: selectedBook, tab: "ncert" },
      })
    );
    const el = document.getElementById("class-9");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="mt-8" aria-label="NCERT Textbook Finder">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-teal rounded-[24px] p-5 grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-4 items-end"
      >
        <div className="flex flex-col gap-1.5 min-w-0">
          <label htmlFor="finder-class" className="text-sm font-bold text-white">
            Class
          </label>
          <select
            id="finder-class"
            name="class"
            value={selectedClass}
            onChange={(e) => handleClassChange(e.target.value as "IX" | "X")}
            className="w-full min-h-[48px] px-3.5 py-2 rounded-[14px] bg-white text-ink font-bold text-base focus:outline-[3px] focus:outline-orange focus:outline-offset-2"
          >
            <option value="IX">Class IX</option>
            <option value="X">Class X</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5 min-w-0">
          <label
            htmlFor="finder-subject"
            className="text-sm font-bold text-white"
          >
            Subject
          </label>
          <select
            id="finder-subject"
            name="subject"
            value="Mathematics"
            onChange={() => {}}
            className="w-full min-h-[48px] px-3.5 py-2 rounded-[14px] bg-white text-ink font-bold text-base focus:outline-[3px] focus:outline-orange focus:outline-offset-2"
          >
            <option value="Mathematics">Mathematics</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5 min-w-0">
          <label htmlFor="finder-book" className="text-sm font-bold text-white">
            Book
          </label>
          <select
            id="finder-book"
            name="book"
            value={selectedClass === "X" ? "Mathematics" : selectedBook}
            onChange={(e) => handleBookChange(e.target.value as BookOption)}
            className="w-full min-h-[48px] px-3.5 py-2 rounded-[14px] bg-white text-ink font-bold text-base focus:outline-[3px] focus:outline-orange focus:outline-offset-2"
          >
            {selectedClass === "X" ? (
              <option value="Mathematics">Mathematics</option>
            ) : (
              <>
                <option value="Ganita Manjari Part I">
                  Ganita Manjari Part I
                </option>
                <option value="Ganita Manjari Part II">
                  Ganita Manjari Part II
                </option>
              </>
            )}
          </select>
        </div>

        <button type="submit" className="btn-primary min-w-[96px] cursor-pointer">
          Go
        </button>
      </form>
    </section>
  );
}
