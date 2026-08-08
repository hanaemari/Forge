"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useEffect } from "react";
import type { Task } from "@/lib/types";
import { getProject } from "@/lib/seed/projects";

/** Immediate optimistic feedback after a right swipe, then back to the deck. */
export function RepRequested({
  task,
  onDismiss,
}: {
  task: Task | null;
  onDismiss: () => void;
}) {
  useEffect(() => {
    if (!task) return;
    const timer = setTimeout(onDismiss, 1900);
    return () => clearTimeout(timer);
  }, [task, onDismiss]);

  const project = task ? getProject(task.project_id) : undefined;

  return (
    <AnimatePresence>
      {task ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 grid place-items-center bg-ink/45 p-6 backdrop-blur-sm"
          role="status"
          onClick={onDismiss}
        >
          <motion.div
            initial={{ scale: 0.9, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className="w-full max-w-sm rounded-card border border-ink bg-surface p-7 text-center shadow-[10px_10px_0_0_var(--color-ember)]"
          >
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-go text-white">
              <Check className="size-8" strokeWidth={3} aria-hidden />
            </span>
            <h2 className="mt-5 font-display text-3xl">Rep requested.</h2>
            <p className="mt-2 text-ink-2">
              {project?.company_name} can now review your profile.
            </p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-ink-3">
              Tap to keep going
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
