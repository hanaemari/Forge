"use client";

import { Lightbulb } from "lucide-react";
import { tipAuthorName, tipsForTask } from "@/lib/community";
import { useForge } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";

/**
 * The payoff of the handoff loop: whatever the last person learned is sitting
 * on the card before you start.
 */
export function TipCallout({
  taskId,
  className,
  limit = 1,
  clamp = false,
  compact = false,
}: {
  taskId: string;
  className?: string;
  limit?: number;
  /** Keeps the swipe card from overflowing on a long tip. */
  clamp?: boolean;
  /** Single-line form, for sharing a row with the team context. */
  compact?: boolean;
}) {
  const hydrated = useHydrated();
  const workerTips = useForge((state) => state.tips);
  const tips = tipsForTask(taskId, hydrated ? workerTips : []).slice(0, limit);
  if (tips.length === 0) return null;

  if (compact) {
    const tip = tips[0];
    const author = tipAuthorName(tip.author_id);
    return (
      <p
        className={cn(
          "flex items-start gap-1.5 text-xs leading-snug text-ink-2",
          className,
        )}
      >
        <Lightbulb className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        <span className="line-clamp-2">
          <strong className="font-semibold text-ink">
            {author.isYou ? "Your tip" : `${author.name}'s tip`}:
          </strong>{" "}
          {tip.text}
        </span>
      </p>
    );
  }

  return (
    <div className={cn("grid gap-2", className)}>
      {tips.map((tip) => {
        const author = tipAuthorName(tip.author_id);
        return (
          <div
            key={tip.id}
            className={cn(
              "rounded-2xl border p-3.5",
              author.isYou
                ? "border-go bg-go-soft/60"
                : "border-[#e2c477] bg-tier-s-soft/60",
            )}
          >
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ink-2">
              <Lightbulb className="size-3.5" aria-hidden />
              {author.isYou ? "Your tip" : `${author.name}'s tip`}
            </p>
            <p
              className={cn(
                "mt-1.5 text-sm leading-relaxed text-ink",
                clamp && "line-clamp-2",
              )}
            >
              {tip.text}
            </p>
          </div>
        );
      })}
    </div>
  );
}
