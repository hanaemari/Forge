import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Chip({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "go";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        tone === "neutral" && "border-line bg-paper-2 text-ink-2",
        tone === "accent" && "border-[#f0b69f] bg-ember-soft text-ember-dark",
        tone === "go" && "border-[#a9d3bd] bg-go-soft text-go",
        className,
      )}
    >
      {children}
    </span>
  );
}
