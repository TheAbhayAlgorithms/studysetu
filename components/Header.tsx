"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { channelUrl, withBasePath } from "@/content/data";
import { isBeforeMathsExam } from "./BoardExamBanner";

const emptySubscribe = () => () => {};

function isValidUrl(url: string): boolean {
  return Boolean(url && url.trim() !== "" && !(url.startsWith("[") && url.endsWith("]")));
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const class10First = useSyncExternalStore(
    emptySubscribe,
    () => isBeforeMathsExam(),
    () => true
  );
  const hasChannel = isValidUrl(channelUrl);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem("studysetu-theme");
        if (saved === "dark") {
          document.documentElement.classList.add("dark");
          setIsDark(true);
        }
      } catch {
        // Ignore storage access errors
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  function toggleDarkMode() {
    const next = !isDark;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReduced) {
      document.documentElement.classList.add("theme-transition");
      window.setTimeout(() => {
        document.documentElement.classList.remove("theme-transition");
      }, 800);
    }

    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      window.localStorage.setItem("studysetu-theme", next ? "dark" : "light");
    } catch {
      // Ignore storage access errors
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-[#E2DBD4]">
      <div className="max-w-[1100px] mx-auto px-4 min-h-[70px] flex items-center justify-between gap-4 relative">
        <Link href="/" className="inline-flex items-center gap-2.5 text-ink no-underline">
          <span className="w-10 h-10 rounded-full overflow-hidden shrink-0 inline-flex items-center justify-center">
            <Image
              src={withBasePath("/images/logo.png")}
              alt="Study Setu logo"
              width={40}
              height={40}
              className="w-full h-full object-contain"
              priority
            />
          </span>
          <span className="font-[family-name:var(--font-heading)] text-2xl leading-none font-extrabold tracking-tight">
            Study Setu
          </span>
        </Link>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-pressed={isDark}
            aria-label={isDark ? "Switch to light mode" : "Switch to night mode"}
            className="inline-flex items-center justify-center w-11 h-11 rounded-[14px] bg-card-grey border border-[#E2DBD4] text-ink cursor-pointer"
          >
            {isDark ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center w-11 h-11 rounded-[14px] bg-card-grey border border-[#E2DBD4] text-ink cursor-pointer"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </div>

        <nav
          id="primary-nav"
          aria-label="Primary navigation"
          className={`${
            menuOpen ? "flex menu-origin-top-right" : "hidden"
          } md:flex flex-col md:flex-row items-stretch md:items-center gap-2 md:gap-5 absolute md:static top-full left-0 right-0 bg-cream md:bg-transparent border-b md:border-none border-[#E2DBD4] px-4 py-4 md:p-0`}
        >
          {class10First ? (
            <>
              <Link
                href="#class-10"
                onClick={() => setMenuOpen(false)}
                className="font-bold text-ink hover:text-deep-teal min-h-[44px] flex items-center py-1"
              >
                Class 10
              </Link>
              <Link
                href="#class-9"
                onClick={() => setMenuOpen(false)}
                className="font-bold text-ink hover:text-deep-teal min-h-[44px] flex items-center py-1"
              >
                Class 9
              </Link>
            </>
          ) : (
            <>
              <Link
                href="#class-9"
                onClick={() => setMenuOpen(false)}
                className="font-bold text-ink hover:text-deep-teal min-h-[44px] flex items-center py-1"
              >
                Class 9
              </Link>
              <Link
                href="#class-10"
                onClick={() => setMenuOpen(false)}
                className="font-bold text-ink hover:text-deep-teal min-h-[44px] flex items-center py-1"
              >
                Class 10
              </Link>
            </>
          )}
          <Link
            href="#videos"
            onClick={() => setMenuOpen(false)}
            className="font-bold text-ink hover:text-deep-teal min-h-[44px] flex items-center py-1"
          >
            Videos
          </Link>
          <Link
            href="#links"
            onClick={() => setMenuOpen(false)}
            className="font-bold text-ink hover:text-deep-teal min-h-[44px] flex items-center py-1"
          >
            Links
          </Link>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-pressed={isDark}
            aria-label={isDark ? "Switch to light mode" : "Switch to night mode"}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-[14px] bg-card-grey border border-[#E2DBD4] text-ink font-bold text-sm cursor-pointer hover:border-teal transition-colors"
          >
            {isDark ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
            <span>{isDark ? "Day" : "Night"}</span>
          </button>

          {hasChannel ? (
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener"
              onClick={() => setMenuOpen(false)}
              className="btn-primary !min-h-[44px] !py-2 !px-4 text-sm"
            >
              Watch on YouTube
            </a>
          ) : (
            <Link
              href="#videos"
              onClick={() => setMenuOpen(false)}
              className="btn-primary !min-h-[42px] !py-2 !px-4 text-sm"
            >
              Watch on YouTube
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
