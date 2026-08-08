"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import {
  LEVEL_BLURBS,
  LEVEL_ORDER,
  type CommunityStanding,
} from "@/lib/community";
import { cn } from "@/lib/utils";

/**
 * Responsibility, kept separate from the S/M/L tier ladder: one is about how
 * big the work is, this one is about how much the team trusts you with it.
 */
export function LevelLadder({ standing }: { standing: CommunityStanding }) {
  return (
    <section className="surface-card p-5">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p className="text-xs font-bold uppercase tracking-widest text-ink-3">
          Community level
        </p>
        <p className="font-display text-2xl leading-none">{standing.level}</p>
        <p className="text-sm text-ink-2">{LEVEL_BLURBS[standing.level]}</p>
      </div>

      <ol className="mt-4 grid gap-2 sm:grid-cols-4">
        {LEVEL_ORDER.map((level, index) => {
          const reached = index <= standing.levelIndex;
          const current = index === standing.levelIndex;
          return (
            <li key={level}>
              <motion.div
                layout
                className={cn(
                  "flex h-full flex-col gap-1 rounded-2xl border p-3 transition-colors",
                  current
                    ? "border-ink bg-surface shadow-[3px_3px_0_0_var(--color-ember)]"
                    : reached
                      ? "border-line bg-paper-2/70"
                      : "border-dashed border-line-strong bg-transparent",
                )}
              >
                <span className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "grid size-4 place-items-center rounded-full text-[10px]",
                      reached
                        ? "bg-ember text-white"
                        : "bg-paper-2 text-transparent",
                    )}
                    aria-hidden
                  >
                    <Check className="size-2.5" strokeWidth={4} />
                  </span>
                  <span
                    className={cn(
                      "font-display text-sm leading-tight",
                      !reached && "text-ink-3",
                    )}
                  >
                    {level}
                  </span>
                </span>
                <span className="text-xs leading-snug text-ink-3">
                  {LEVEL_BLURBS[level]}
                </span>
              </motion.div>
            </li>
          );
        })}
      </ol>

      {standing.next ? (
        <p className="mt-4 text-sm text-ink-2">
          Next:{" "}
          <strong className="font-semibold text-ink">
            {standing.next.level}
          </strong>{" "}
          — {standing.next.requirement}.{" "}
          <span className="text-ink-3">{standing.next.progress}</span>
        </p>
      ) : (
        <p className="mt-4 text-sm text-ink-2">
          Top of the ladder. Newcomers can learn from the work you&apos;ve left
          behind.
        </p>
      )}
    </section>
  );
}
