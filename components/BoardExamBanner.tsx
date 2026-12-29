"use client";

import { useSyncExternalStore } from "react";
import { cbseSamplePapers2026 } from "@/content/data";

// CBSE Class 10 Maths board exam: 17 February 2027 at 10:30 AM IST
export const CLASS10_MATHS_EXAM_ISO = "2027-02-17T10:30:00+05:30";

export function isBeforeMathsExam(nowMs: number = Date.now()): boolean {
  return nowMs <= Date.parse(CLASS10_MATHS_EXAM_ISO);
}

function getDaysToMathsExamIST(): number | null {
  const now = new Date();
  if (now.getTime() > Date.parse(CLASS10_MATHS_EXAM_ISO)) {
    return null;
  }
  const istDateStr = now.toLocaleDateString("en-CA", {
    timeZone: "Asia/Kolkata",
  }); // YYYY-MM-DD in IST
  const todayIST = Date.parse(`${istDateStr}T00:00:00+05:30`);
  const examDayIST = Date.parse("2027-02-17T00:00:00+05:30");
  return Math.max(0, Math.round((examDayIST - todayIST) / 86_400_000));
}

// Re-check every minute and on tab focus so the day count updates automatically at midnight IST
function subscribeCountdown(callback: () => void) {
  const timer = window.setInterval(callback, 60_000);
  const onFocus = () => callback();
  document.addEventListener("visibilitychange", onFocus);
  window.addEventListener("focus", onFocus);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onFocus);
    window.removeEventListener("focus", onFocus);
  };
}

export default function BoardExamBanner() {
  // Null on SSR/hydration to avoid server/browser date mismatch
  const daysLeft = useSyncExternalStore(
    subscribeCountdown,
    () => getDaysToMathsExamIST(),
    () => null
  );

  if (daysLeft === null) {
    return null;
  }

  return (
    <div className="mt-5 bg-teal text-white rounded-[24px] px-5 py-4 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <span className="inline-block bg-orange text-ink text-xs font-bold px-3 py-1 rounded-full shrink-0">
          Board Exam 2027
        </span>
        <p className="m-0 font-bold text-sm sm:text-base text-white">
          {daysLeft === 0
            ? "Today is the Class 10 Maths board exam!"
            : `${daysLeft} ${daysLeft === 1 ? "day" : "days"} to the Class 10 Maths board exam`}
        </p>
      </div>

      <a
        href={cbseSamplePapers2026}
        target="_blank"
        rel="noopener"
        className="btn-primary !min-h-[44px] !py-2 !px-4 text-sm shrink-0"
      >
        Sample Papers
      </a>
    </div>
  );
}
