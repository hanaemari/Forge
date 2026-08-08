"use client";

import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { KanbanCard } from "@/components/kanban/card";
import { useForge } from "@/lib/store";
import type { Task, TaskStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/lib/use-hydrated";

const COLUMNS: { status: TaskStatus; title: string; hint: string }[] = [
  { status: "backlog", title: "Backlog", hint: "Loose ideas, not ready yet" },
  { status: "ready", title: "Ready", hint: "Detailed enough to start now" },
  { status: "in_progress", title: "In progress", hint: "Claimed work" },
  { status: "done", title: "Done", hint: "Feeds worker reputation" },
];

export function KanbanBoard({ tasks }: { tasks: Task[] }) {
  const hydrated = useHydrated();
  const overrides = useForge((state) => state.statusOverrides);
  const moveTask = useForge((state) => state.moveTask);
  const [dragOver, setDragOver] = useState<TaskStatus | null>(null);

  const byStatus = useMemo(() => {
    const grouped: Record<TaskStatus, Task[]> = {
      backlog: [],
      ready: [],
      in_progress: [],
      done: [],
    };
    for (const task of tasks) {
      const status = (hydrated ? overrides[task.id] : undefined) ?? task.status;
      grouped[status].push(task);
    }
    return grouped;
  }, [tasks, overrides, hydrated]);

  return (
    <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4">
      {COLUMNS.map((column) => (
        <section
          key={column.status}
          onDragOver={(event) => {
            event.preventDefault();
            setDragOver(column.status);
          }}
          onDragLeave={() => setDragOver(null)}
          onDrop={(event) => {
            event.preventDefault();
            const taskId = event.dataTransfer.getData("text/plain");
            if (taskId) moveTask(taskId, column.status);
            setDragOver(null);
          }}
          className={cn(
            "w-[78vw] shrink-0 snap-start rounded-card border p-3 transition-colors sm:w-72 lg:w-auto",
            dragOver === column.status
              ? "border-ember bg-ember-soft/50"
              : "border-line bg-paper-2/40",
          )}
        >
          <header className="px-1 pb-3">
            <h3 className="flex items-center gap-2 font-display text-base">
              {column.title}
              <span className="rounded-full bg-paper px-2 py-0.5 text-xs font-semibold text-ink-3">
                {byStatus[column.status].length}
              </span>
            </h3>
            <p className="mt-0.5 text-xs text-ink-3">{column.hint}</p>
          </header>

          <div className="grid gap-2.5">
            {byStatus[column.status].map((task) => (
              <motion.div key={task.id} layout>
                <KanbanCard task={task} status={column.status} />
              </motion.div>
            ))}

            {byStatus[column.status].length === 0 ? (
              <p className="rounded-2xl border border-dashed border-line-strong px-3 py-6 text-center text-xs text-ink-3">
                Drop a card here
              </p>
            ) : null}
          </div>
        </section>
      ))}
    </div>
  );
}
