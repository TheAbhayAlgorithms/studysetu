"use client";

import { useEffect, useRef, useState } from "react";

export type BookOption =
  | "Ganita Manjari Part I"
  | "Ganita Manjari Part II"
  | "Mathematics";

interface DropdownOption<T extends string> {
  value: T;
  label: string;
}

interface ThemedSelectProps<T extends string> {
  id: string;
  label: string;
  value: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
}

function ThemedSelect<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: ThemedSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption =
    options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function handleTriggerKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      const idx = options.findIndex((o) => o.value === value);
      const nextIdx =
        e.key === "ArrowDown"
          ? (idx + 1) % options.length
          : (idx - 1 + options.length) % options.length;
      onChange(options[nextIdx].value);
    }
  }

  return (
    <div ref={containerRef} className="relative flex flex-col gap-1.5 min-w-0">
      <label id={`${id}-label`} htmlFor={id} className="text-sm font-bold text-white">
        {label}
      </label>

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}`}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        className={`w-full min-h-[48px] pl-4 pr-3.5 py-2 rounded-[14px] bg-white text-ink font-bold text-base flex items-center justify-between gap-3 cursor-pointer text-left transition-shadow ${
          open
            ? "outline-[3px] outline-orange outline-offset-2"
            : "focus-visible:outline-[3px] focus-visible:outline-orange focus-visible:outline-offset-2"
        }`}
      >
        <span className="truncate">{selectedOption?.label}</span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`shrink-0 text-teal transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={`${id}-label`}
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 bg-white border-2 border-[#E2DBD4] rounded-[16px] p-1.5 shadow-lg flex flex-col gap-1"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-[11px] font-bold text-sm flex items-center justify-between gap-2 text-left cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-teal text-white"
                      : "text-ink hover:bg-cream"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="shrink-0"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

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
