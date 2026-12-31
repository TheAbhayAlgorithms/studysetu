"use client";

import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "studysetu-progress-v1";

interface ProgressContextValue {
  doneIds: Set<string>;
  toggleDone: (chapterId: string) => void;
  resetProgress: () => void;
  hydrated: boolean;
}

const ProgressContext = createContext<ProgressContextValue>({
  doneIds: new Set(),
  toggleDone: () => {},
  resetProgress: () => {},
  hydrated: false,
});

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [doneIds, setDoneIds] = useState<Set<string>>(new Set());
  const [hydrated, setHydrated] = useState(false);

  // Load saved ticks only after mount to avoid hydration mismatch
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed: unknown = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            const valid = parsed.filter((x): x is string => typeof x === "string");
            setDoneIds(new Set(valid));
          }
        }
      } catch {
        // Handle blocked storage or invalid JSON gracefully
      } finally {
        setHydrated(true);
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  function saveSet(next: Set<string>) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next)));
    } catch {
      // Ignore blocked storage
    }
  }

  function toggleDone(chapterId: string) {
    setDoneIds((prev) => {
      const next = new Set(prev);
      if (next.has(chapterId)) {
        next.delete(chapterId);
      } else {
        next.add(chapterId);
      }
      saveSet(next);
      return next;
    });
  }

  function resetProgress() {
    if (doneIds.size === 0) return;
    const confirmed = window.confirm(
      "Reset all chapter progress for Class 9 and Class 10? This cannot be undone."
    );
    if (!confirmed) return;
    const empty = new Set<string>();
    setDoneIds(empty);
    saveSet(empty);
  }

  return (
    <ProgressContext.Provider
      value={{ doneIds, toggleDone, resetProgress, hydrated }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  return useContext(ProgressContext);
}
