"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import { useState } from "react";
import { Chip } from "@/components/ui/chip";
import { veteranForTask, type Veteran } from "@/lib/community";
import { insightsFor } from "@/lib/seed/insights";
import type { Task } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Knowledge from previous work stays attached to the work. This is not
 * messaging — the questions and answers are what the contributor already
 * recorded about reps they finished, so nobody is waiting on a reply.
 */
export function LearnFrom({
  task,
  variant = "block",
}: {
  task: Task;
  variant?: "block" | "inline";
}) {
  const [open, setOpen] = useState(false);
  const veteran = veteranForTask(task);
  if (!veteran) return null;

  const first = veteran.contributor.name.split(" ")[0];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "group w-full text-left transition-colors",
          variant === "block"
            ? "rounded-2xl border border-line bg-paper-2/60 p-4 hover:border-ink"
            : "rounded-xl px-2 py-1 text-sm hover:bg-paper-2",
        )}
      >
        <span className="flex items-center gap-2">
          <span className="text-lg" aria-hidden>
            {veteran.contributor.avatar}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold leading-snug">
              {first} completed {veteran.repsLikeThis} {veteran.category} reps
              like this.
            </span>
            <span className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-ember-dark">
              Ask {first} how they approached it
              <ArrowRight
                className="size-3 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </span>
          </span>
        </span>
      </button>

      <AnimatePresence>
        {open ? (
          <LearnFromPanel veteran={veteran} onClose={() => setOpen(false)} />
        ) : null}
      </AnimatePresence>
    </>
  );
}

function LearnFromPanel({
  veteran,
  onClose,
}: {
  veteran: Veteran;
  onClose: () => void;
}) {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const insights = insightsFor(veteran.contributor.id);
  const person = veteran.contributor;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 16, opacity: 0 }}
        transition={{ type: "spring", stiffness: 340, damping: 30 }}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`How ${person.name} approached this work`}
        className="flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-t-card border border-ink bg-surface sm:rounded-card"
      >
        <header className="flex items-start gap-3 border-b border-line px-5 py-4">
          <span
            className="grid size-11 shrink-0 place-items-center rounded-xl border border-ink bg-paper-2 text-xl"
            aria-hidden
          >
            {person.avatar}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg leading-tight">{person.name}</p>
            <p className="text-xs text-ink-3">
              {person.specialty} · {person.reps} reps · {person.level}
            </p>
            <p className="mt-1 text-xs italic text-ink-3">{person.came_from}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-8 shrink-0 place-items-center rounded-full text-ink-3 hover:bg-paper-2 hover:text-ink"
          >
            <X className="size-4" aria-hidden />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
          <Chip tone="accent">
            {veteran.repsLikeThis} reps in {veteran.category}
          </Chip>
          <p className="mt-3 text-xs font-bold uppercase tracking-widest text-ink-3">
            Pick a question
          </p>

          <ul className="mt-2 grid gap-2">
            {insights.map((insight, index) => {
              const expanded = openQuestion === index;
              return (
                <li key={insight.question}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenQuestion(expanded ? null : index)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-colors",
                      expanded
                        ? "border-ink bg-paper-2/70"
                        : "border-line bg-surface hover:border-line-strong",
                    )}
                  >
                    {insight.question}
                    <ChevronDown
                      className={cn(
                        "ml-auto size-4 shrink-0 text-ink-3 transition-transform",
                        expanded && "rotate-180",
                      )}
                      aria-hidden
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {expanded ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-2 rounded-2xl border-l-4 border-ember bg-ember-soft/50 px-4 py-3 text-[15px] leading-relaxed">
                          {insight.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>

        <footer className="border-t border-line px-5 py-3">
          <p className="text-xs text-ink-3">
            Recorded by {person.name.split(" ")[0]} after finishing this kind of
            work. Nothing was sent — this stays attached to the task.
          </p>
        </footer>
      </motion.div>
    </motion.div>
  );
}
