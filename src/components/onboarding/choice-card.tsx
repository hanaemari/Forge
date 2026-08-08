"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function ChoiceCard({
  icon,
  label,
  blurb,
  selected,
  onSelect,
}: {
  icon: string;
  label: string;
  blurb?: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "group relative flex h-full flex-col items-start gap-1 rounded-2xl border p-4 text-left transition-all duration-150",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember",
        selected
          ? "border-ink bg-surface shadow-[4px_4px_0_0_var(--color-ink)] -translate-y-0.5"
          : "border-line bg-surface hover:-translate-y-0.5 hover:border-line-strong",
      )}
    >
      <span
        className={cn(
          "absolute right-3 top-3 grid size-5 place-items-center rounded-full border transition-all",
          selected
            ? "border-ember bg-ember text-white"
            : "border-line-strong bg-paper-2 text-transparent group-hover:border-ink-3",
        )}
        aria-hidden
      >
        <Check className="size-3" strokeWidth={3} />
      </span>

      <span className="text-2xl" aria-hidden>
        {icon}
      </span>
      <span className="pr-6 font-semibold leading-snug">{label}</span>
      {blurb ? (
        <span className="text-xs leading-relaxed text-ink-3">{blurb}</span>
      ) : null}
    </button>
  );
}
