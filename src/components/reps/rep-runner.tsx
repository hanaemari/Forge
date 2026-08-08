"use client";

import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, ArrowRight, Check, X } from "lucide-react";
import { useState } from "react";
import { LearnFrom } from "@/components/community/learn-from";
import { TipCallout } from "@/components/community/tip-callout";
import { Button } from "@/components/ui/button";
import { TierBadge } from "@/components/ui/tier";
import { getProject } from "@/lib/seed/projects";
import type { Task } from "@/lib/types";
import { cn } from "@/lib/utils";

type Verdict = "ok" | "flag";

/**
 * Where the worker actually does a Micro rep. Tasks that ship sample items get
 * a real judgement pass; everything else gets a short delivery write-up, since
 * faking a multi-day deliverable would be worse than admitting the boundary.
 */
export function RepRunner({
  task,
  onCancel,
  onComplete,
}: {
  task: Task;
  onCancel: () => void;
  onComplete: () => void;
}) {
  const items = task.sample_items ?? [];
  const [index, setIndex] = useState(0);
  const [verdicts, setVerdicts] = useState<Verdict[]>([]);
  const [notes, setNotes] = useState("");

  const project = getProject(task.project_id);
  const interactive = items.length > 0;
  const done = interactive ? index >= items.length : false;

  function judge(verdict: Verdict) {
    setVerdicts((current) => [...current, verdict]);
    setIndex((current) => current + 1);
  }

  const flagged = verdicts.filter((verdict) => verdict === "flag").length;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 340, damping: 30 }}
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-card border border-ink bg-surface sm:rounded-card"
        role="dialog"
        aria-modal="true"
        aria-label={`Working on ${task.title}`}
      >
        <header className="flex items-center gap-3 border-b border-line px-5 py-4">
          <span aria-hidden>{project?.logo}</span>
          <div className="min-w-0">
            <p className="truncate font-display text-base leading-tight">
              {task.title}
            </p>
            <p className="truncate text-xs text-ink-3">
              {project?.company_name}
            </p>
          </div>
          <TierBadge size={task.size} withLabel={false} className="ml-auto" />
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close"
            className="grid size-8 place-items-center rounded-full text-ink-3 hover:bg-paper-2 hover:text-ink"
          >
            <X className="size-4" aria-hidden />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
          {/* Before you start: what the last person left, and who to ask. */}
          <div className="mb-5 grid gap-2.5">
            <TipCallout taskId={task.id} />
            <LearnFrom task={task} />
          </div>

          {!interactive ? (
            <div>
              <p className="text-sm leading-relaxed text-ink-2">
                {task.description}
              </p>
              <label
                htmlFor="delivery-notes"
                className="mt-6 block text-xs font-bold uppercase tracking-widest text-ink-3"
              >
                What did you deliver?
              </label>
              <textarea
                id="delivery-notes"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={4}
                placeholder="A link, a doc, or a couple of sentences."
                className="mt-2 w-full resize-none rounded-2xl border border-line bg-paper-2/50 p-3 text-[15px] outline-none placeholder:text-ink-3 focus:border-ink"
              />
            </div>
          ) : done ? (
            <div className="py-4 text-center">
              <span className="text-4xl" aria-hidden>
                ✅
              </span>
              <p className="mt-4 font-display text-2xl">
                {items.length} reviewed, {flagged} flagged.
              </p>
              <p className="mt-2 text-sm text-ink-2">
                That&apos;s the whole task. Submit it and it goes to{" "}
                {project?.company_name} for review.
              </p>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-ink-3">
                  Item {index + 1} of {items.length}
                </span>
                <div className="flex flex-1 gap-1">
                  {items.map((_, itemIndex) => (
                    <span
                      key={itemIndex}
                      className={cn(
                        "h-1 flex-1 rounded-full",
                        itemIndex < index ? "bg-ember" : "bg-paper-2",
                      )}
                    />
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.18 }}
                  className="mt-4 rounded-2xl border border-line bg-paper-2/50 p-4 text-[15px] leading-relaxed"
                >
                  {items[index]}
                </motion.blockquote>
              </AnimatePresence>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => judge("ok")}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-go bg-go-soft py-3 font-semibold text-go transition-transform hover:-translate-y-0.5"
                >
                  <Check className="size-4" aria-hidden />
                  Looks fine
                </button>
                <button
                  type="button"
                  onClick={() => judge("flag")}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-ember bg-ember-soft py-3 font-semibold text-ember-dark transition-transform hover:-translate-y-0.5"
                >
                  <AlertTriangle className="size-4" aria-hidden />
                  Flag it
                </button>
              </div>
            </div>
          )}
        </div>

        <footer className="border-t border-line p-4">
          <Button
            variant="accent"
            size="lg"
            className="w-full"
            disabled={interactive ? !done : notes.trim().length < 3}
            onClick={onComplete}
          >
            Submit rep
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </footer>
      </motion.div>
    </div>
  );
}
