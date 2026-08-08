import { Lock } from "lucide-react";
import { SIZE_BLURBS, SIZE_LABELS } from "@/lib/reputation";
import type { TaskSize } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Heat rises with size — the tier colours are the forge metaphor, literally. */
const TIER_CLASS: Record<TaskSize, string> = {
  S: "bg-tier-s-soft text-[#7a5205] border-[#e2c477]",
  M: "bg-tier-m-soft text-ember-dark border-[#f0a888]",
  L: "bg-tier-l-soft text-tier-l border-[#e3a3b4]",
};

export function TierBadge({
  size,
  locked = false,
  withLabel = true,
  className,
}: {
  size: TaskSize;
  locked?: boolean;
  withLabel?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold uppercase tracking-wide",
        TIER_CLASS[size],
        locked && "opacity-70",
        className,
      )}
    >
      {locked ? <Lock className="size-3" aria-hidden /> : null}
      <span className="font-display text-sm leading-none">{size}</span>
      {withLabel ? <span>{SIZE_LABELS[size]}</span> : null}
    </span>
  );
}

export function TierLadder({ className }: { className?: string }) {
  const sizes: TaskSize[] = ["S", "M", "L"];
  return (
    <div className={cn("grid gap-3 sm:grid-cols-3", className)}>
      {sizes.map((size, index) => (
        <div
          key={size}
          className="surface-card p-4"
          style={{ transform: `translateY(${index * -4}px)` }}
        >
          <TierBadge size={size} />
          <p className="mt-3 text-sm text-ink-2">{SIZE_BLURBS[size]}</p>
        </div>
      ))}
    </div>
  );
}
