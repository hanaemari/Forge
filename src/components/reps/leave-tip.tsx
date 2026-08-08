"use client";

import { motion } from "motion/react";
import { Lightbulb } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { peopleOnProject } from "@/lib/community";
import { getProject } from "@/lib/seed/projects";
import { tipStartersFor } from "@/lib/seed/tips";
import type { Task } from "@/lib/types";

/**
 * Closes the loop: the person who just did the work leaves the thing they wish
 * they'd known, and it lands on the card for whoever picks it up next.
 */
export function LeaveTip({
  task,
  onSave,
  onSkip,
}: {
  task: Task;
  onSave: (text: string) => void;
  onSkip: () => void;
}) {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);

  const starters = tipStartersFor(task.id);
  const project = getProject(task.project_id);
  const teamSize = peopleOnProject(task.project_id).length;

  function save() {
    onSave(text);
    setSaved(true);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/55 backdrop-blur-sm sm:items-center sm:p-6">
      <motion.div
        initial={{ y: 36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 340, damping: 28 }}
        role="dialog"
        aria-modal="true"
        aria-label="Leave something for the next person"
        className="w-full max-w-lg rounded-t-card border border-ink bg-surface p-6 sm:rounded-card"
      >
        {saved ? (
          <div className="text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-go-soft text-2xl">
              💡
            </span>
            <h2 className="mt-4 font-display text-2xl leading-tight">
              Your tip is on the card now.
            </h2>
            <p className="mt-2 text-ink-2">
              The next person to pick up{" "}
              <strong className="font-semibold text-ink">{task.title}</strong>{" "}
              starts with what you learned — along with {teamSize} others on{" "}
              {project?.company_name}.
            </p>
            <Button className="mt-6 w-full" size="lg" onClick={onSkip}>
              Done
            </Button>
          </div>
        ) : (
          <>
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ink-3">
              <Lightbulb className="size-3.5" aria-hidden />
              Leave something for the next person
            </p>
            <h2 className="mt-2 font-display text-2xl leading-tight">
              What would have helped you before starting?
            </h2>
            <p className="mt-2 text-sm text-ink-2">
              One sentence is plenty. It gets attached to this task, not to your
              profile.
            </p>

            <div className="mt-4 grid gap-2">
              {starters.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => setText(starter)}
                  className="rounded-2xl border border-line bg-paper-2/50 px-3.5 py-2.5 text-left text-sm leading-snug transition-colors hover:border-ink"
                >
                  {starter}
                </button>
              ))}
            </div>

            <label
              htmlFor="tip-text"
              className="mt-5 block text-xs font-bold uppercase tracking-widest text-ink-3"
            >
              Your tip
            </label>
            <textarea
              id="tip-text"
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={3}
              placeholder="Tap one above to start, or write your own."
              className="mt-2 w-full resize-none rounded-2xl border border-line bg-paper-2/50 p-3 text-[15px] outline-none placeholder:text-ink-3 focus:border-ink"
            />

            <div className="mt-5 flex gap-3">
              <Button variant="ghost" onClick={onSkip}>
                Skip
              </Button>
              <Button
                variant="accent"
                className="flex-1"
                disabled={text.trim().length < 8}
                onClick={save}
              >
                Leave it on the card
              </Button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
