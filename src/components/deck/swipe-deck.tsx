"use client";

import { AnimatePresence, motion, useMotionValue, useTransform } from "motion/react";
import { Heart, X } from "lucide-react";
import { useRef } from "react";
import { TaskCard } from "@/components/deck/task-card";
import type { MatchResult } from "@/lib/matching";

const SWIPE_THRESHOLD = 110;

export function SwipeDeck({
  matches,
  onPass,
  onApply,
  canApply,
}: {
  matches: MatchResult[];
  onPass: (match: MatchResult) => void;
  onApply: (match: MatchResult) => void;
  canApply: boolean;
}) {
  // Remembered so the exit animation flies the card the way it was sent.
  const direction = useRef(1);
  const [top, ...rest] = matches;

  function decide(match: MatchResult, dir: 1 | -1) {
    direction.current = dir;
    if (dir === 1) onApply(match);
    else onPass(match);
  }

  return (
    <div className="mx-auto w-full max-w-[440px]">
      <div className="relative h-[min(620px,72vh)]">
        {/* Peek at the next two cards so the deck feels like a physical stack. */}
        {rest.slice(0, 2).map((match, index) => (
          <div
            key={match.task.id}
            className="absolute inset-x-0 top-0 h-full origin-bottom [&>article]:shadow-[4px_4px_0_0_var(--color-line-strong)]"
            style={{
              transform: `translateY(${(index + 1) * 9}px) scale(${1 - (index + 1) * 0.03})`,
              zIndex: 1,
              opacity: 1 - (index + 1) * 0.35,
            }}
            aria-hidden
          >
            <TaskCard match={match} />
          </div>
        ))}

        <AnimatePresence initial={false} mode="popLayout">
          {top ? (
            <SwipeCard
              key={top.task.id}
              match={top}
              direction={direction}
              onDecide={decide}
            />
          ) : null}
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          disabled={!top}
          onClick={() => top && decide(top, -1)}
          aria-label="Pass on this task"
          className="grid size-16 place-items-center rounded-full border border-ink bg-surface text-ink transition-transform hover:-translate-y-1 disabled:opacity-40 disabled:hover:translate-y-0"
        >
          <X className="size-7" strokeWidth={2.5} aria-hidden />
        </button>

        <button
          type="button"
          disabled={!top || !canApply}
          onClick={() => top && decide(top, 1)}
          aria-label="I'm interested in this task"
          className="grid size-20 place-items-center rounded-full border border-ember-dark bg-ember text-white shadow-[0_4px_0_0_var(--color-ember-dark)] transition-transform hover:-translate-y-1 disabled:opacity-40 disabled:hover:translate-y-0"
        >
          <Heart className="size-8" strokeWidth={2.5} aria-hidden />
        </button>
      </div>

      <p className="mt-4 text-center text-sm text-ink-3">
        Swipe, or use the buttons. Left to pass, right to raise your hand.
      </p>
    </div>
  );
}

function SwipeCard({
  match,
  direction,
  onDecide,
}: {
  match: MatchResult;
  direction: React.RefObject<number>;
  onDecide: (match: MatchResult, dir: 1 | -1) => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-260, 0, 260], [-11, 0, 11]);
  const likeOpacity = useTransform(x, [40, 150], [0, 1]);
  const passOpacity = useTransform(x, [-150, -40], [1, 0]);

  return (
    <motion.div
      className="absolute inset-x-0 top-0 h-full cursor-grab active:cursor-grabbing"
      style={{ x, rotate, zIndex: 2 }}
      drag="x"
      dragSnapToOrigin
      dragElastic={0.16}
      onDragEnd={(_, info) => {
        if (info.offset.x > SWIPE_THRESHOLD) onDecide(match, 1);
        else if (info.offset.x < -SWIPE_THRESHOLD) onDecide(match, -1);
      }}
      initial={{ scale: 0.97, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{
        x: direction.current * 620,
        rotate: direction.current * 18,
        opacity: 0,
        transition: { duration: 0.28 },
      }}
      transition={{ type: "spring", stiffness: 320, damping: 32 }}
    >
      <motion.span
        style={{ opacity: likeOpacity }}
        className="pointer-events-none absolute left-5 top-5 z-10 -rotate-12 rounded-lg border-4 border-go px-3 py-1 font-display text-2xl uppercase text-go"
        aria-hidden
      >
        Rep it
      </motion.span>
      <motion.span
        style={{ opacity: passOpacity }}
        className="pointer-events-none absolute right-5 top-5 z-10 rotate-12 rounded-lg border-4 border-ink-3 px-3 py-1 font-display text-2xl uppercase text-ink-3"
        aria-hidden
      >
        Pass
      </motion.span>

      <TaskCard match={match} />
    </motion.div>
  );
}
