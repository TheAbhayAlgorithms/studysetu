"use client";

import { useEffect, useState } from "react";
import ThemedSelect, { type DropdownOption } from "./ThemedSelect";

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
    const id = window.requestAnimationFrame(() => {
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
    });
    return () => window.cancelAnimationFrame(id);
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

  const classOptions: DropdownOption<"IX" | "X">[] = [
    { value: "IX", label: "Class IX" },
    { value: "X", label: "Class X" },
  ];

  const subjectOptions: DropdownOption<"Mathematics">[] = [
    { value: "Mathematics", label: "Mathematics" },
  ];

  const bookOptions: DropdownOption<BookOption>[] =
    selectedClass === "X"
      ? [{ value: "Mathematics", label: "Mathematics" }]
      : [
          { value: "Ganita Manjari Part I", label: "Ganita Manjari Part I" },
          { value: "Ganita Manjari Part II", label: "Ganita Manjari Part II" },
        ];

  return (
    <section className="mt-8" aria-label="NCERT Textbook Finder">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-teal rounded-[24px] p-5 grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_auto] gap-4 items-end"
      >
        <ThemedSelect
          id="finder-class"
          label="Class"
          value={selectedClass}
          options={classOptions}
          onChange={handleClassChange}
        />

        <ThemedSelect
          id="finder-subject"
          label="Subject"
          value="Mathematics"
          options={subjectOptions}
          onChange={() => {}}
        />

        <ThemedSelect
          id="finder-book"
          label="Book"
          value={selectedClass === "X" ? "Mathematics" : selectedBook}
          options={bookOptions}
          onChange={handleBookChange}
        />

        <button type="submit" className="btn-primary min-w-[96px] cursor-pointer">
          Go
        </button>
      </form>
    </section>
  );
}
