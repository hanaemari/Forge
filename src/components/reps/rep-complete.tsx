"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RepPips } from "@/components/ui/progress";
import { TierBadge } from "@/components/ui/tier";
import type { CommunityStanding } from "@/lib/community";
import {
  newlyEarned,
  SIZE_LABELS,
  type Reputation,
} from "@/lib/reputation";
import { getContributor } from "@/lib/seed/community";
import { getSignalKind } from "@/lib/seed/signals";
import type { Task, TaskSize, TeamSignalAward } from "@/lib/types";

export function RepComplete({
  task,
  before,
  after,
  signals,
  communityBefore,
  communityAfter,
  onLeaveTip,
  onClose,
}: {
  task: Task;
  before: Reputation;
  after: Reputation;
  signals: TeamSignalAward[];
  communityBefore: CommunityStanding;
  communityAfter: CommunityStanding;
  onLeaveTip: () => void;
  onClose: () => void;
}) {
  const badges = newlyEarned(before, after);
  const unlockedTier = (["M", "L"] as TaskSize[]).find(
    (size) => !before.unlocked[size] && after.unlocked[size],
  );
  const levelledUp = communityAfter.level !== communityBefore.level;
  const from = signals[0] ? getContributor(signals[0].from_id) : undefined;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/55 p-5 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.92, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 340, damping: 26 }}
        className="my-auto w-full max-w-md rounded-card border border-ink bg-surface p-7 shadow-[10px_10px_0_0_var(--color-ember)]"
        role="dialog"
        aria-modal="true"
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-3">
          Rep logged
        </p>
        <h2 className="mt-2 font-display text-3xl leading-tight">
          {task.title}
        </h2>

        <div className="mt-5 flex items-center gap-3 rounded-2xl border border-line bg-paper-2/60 p-4">
          <TierBadge size={task.size} />
          <span className="ml-auto font-display text-2xl">
            {SIZE_LABELS[task.size]} tasks: {after.counts[task.size]}
          </span>
        </div>

        {signals.length > 0 ? (
          <div className="mt-5">
            <p className="text-xs font-bold uppercase tracking-widest text-ink-3">
              {from
                ? `${from.name.split(" ")[0]} left you a signal`
                : "Your teammates left a signal"}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {signals.map((award, index) => {
                const kind = getSignalKind(award.signal_id);
                if (!kind) return null;
                return (
                  <motion.span
                    key={award.signal_id}
                    initial={{ scale: 0.5, opacity: 0, y: 8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 16,
                      delay: 0.15 + index * 0.12,
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-go bg-go-soft px-3 py-1.5 text-sm font-semibold text-go"
                  >
                    <span aria-hidden>{kind.icon}</span>
                    {kind.label}
                  </motion.span>
                );
              })}
            </div>
          </div>
        ) : null}

        {levelledUp ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-5 rounded-2xl border border-ink bg-ink p-4 text-paper"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-paper/70">
              Community level
            </p>
            <p className="mt-1 font-display text-xl">
              {communityBefore.level} → {communityAfter.level}
            </p>
          </motion.div>
        ) : null}

        {badges.length > 0 ? (
          <div className="mt-5">
            <p className="text-xs font-bold uppercase tracking-widest text-ink-3">
              Badge{badges.length > 1 ? "s" : ""} earned
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {badges.map((badge, index) => (
                <motion.span
                  key={badge.id}
                  initial={{ scale: 0.4, rotate: -12, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 14,
                    delay: 0.35 + index * 0.12,
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-ink bg-surface px-3 py-2 font-display shadow-[3px_3px_0_0_var(--color-ink)]"
                >
                  <span aria-hidden>{badge.icon}</span>
                  {badge.name}
                </motion.span>
              ))}
            </div>
          </div>
        ) : null}

        {unlockedTier ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-5 rounded-2xl border border-ember bg-ember-soft p-4"
          >
            <p className="font-display text-xl text-ember-dark">
              {unlockedTier === "M"
                ? "Short projects unlocked."
                : "Sprint opportunities unlocked."}
            </p>
            <p className="mt-1 text-sm text-ink-2">
              Your deck just got bigger. Fresh cards are waiting.
            </p>
          </motion.div>
        ) : after.nextUnlock ? (
          <div className="mt-5">
            <p className="text-sm text-ink-2">
              {after.nextUnlock.have} / {after.nextUnlock.need}{" "}
              {after.nextUnlock.size === "M" ? "Micro tasks" : "Short projects"}{" "}
              toward {after.nextUnlock.label}
            </p>
            <div className="mt-2">
              <RepPips
                have={after.nextUnlock.have}
                need={after.nextUnlock.need}
              />
            </div>
          </div>
        ) : null}

        <Button
          className="mt-7 w-full"
          size="lg"
          variant="accent"
          onClick={onLeaveTip}
        >
          Leave something for the next person
          <ArrowRight className="size-4" aria-hidden />
        </Button>
        <Button className="mt-2 w-full" variant="ghost" onClick={onClose}>
          Not this time
        </Button>
      </motion.div>
    </div>
  );
}
