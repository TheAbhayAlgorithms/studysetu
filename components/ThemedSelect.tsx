"use client";

import { useEffect, useRef, useState } from "react";

export interface DropdownOption<T extends string> {
  value: T;
  label: string;
}

interface ThemedSelectProps<T extends string> {
  id: string;
  label: string;
  value: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
  labelClassName?: string;
  triggerClassName?: string;
}

export default function ThemedSelect<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
  labelClassName = "text-sm font-bold text-white",
  triggerClassName = "",
}: ThemedSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<"bottom" | "top">("bottom");
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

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

  function toggleMenu() {
    if (!open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      setPlacement(spaceBelow < 260 && spaceAbove > spaceBelow ? "top" : "bottom");
    }
    setOpen((prev) => !prev);
  }

  function handleTriggerKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        toggleMenu();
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
      <label id={`${id}-label`} htmlFor={id} className={labelClassName}>
        {label}
      </label>

      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}`}
        onClick={toggleMenu}
        onKeyDown={handleTriggerKeyDown}
        className={`w-full min-h-[48px] pl-4 pr-3.5 py-2 rounded-[14px] bg-white text-ink font-bold text-base flex items-center justify-between gap-3 cursor-pointer text-left transition-shadow ${
          open
            ? "outline-[3px] outline-orange outline-offset-2"
            : "focus-visible:outline-[3px] focus-visible:outline-orange focus-visible:outline-offset-2"
        } ${triggerClassName}`}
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
          className={`absolute left-0 right-0 z-30 max-h-64 overflow-y-auto bg-white border-2 border-[#E2DBD4] rounded-[16px] p-1.5 shadow-lg flex flex-col gap-1 ${
            placement === "top"
              ? "bottom-[calc(100%+6px)] menu-origin-bottom"
              : "top-[calc(100%+6px)] menu-origin-top"
          }`}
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
