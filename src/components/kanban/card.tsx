"use client";

import { GripVertical } from "lucide-react";
import { Chip } from "@/components/ui/chip";
import { TimeAgo } from "@/components/ui/time-ago";
import { TierBadge } from "@/components/ui/tier";
import { SEEDED_CLAIMS } from "@/lib/seed/claims";
import { DEMO_WORKER } from "@/lib/seed/users";
import { useForge } from "@/lib/store";
import type { Task, TaskStatus } from "@/lib/types";

const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: "backlog", label: "Backlog" },
  { value: "ready", label: "Ready" },
  { value: "in_progress", label: "In progress" },
  { value: "done", label: "Done" },
];

export function KanbanCard({
  task,
  status,
}: {
  task: Task;
  status: TaskStatus;
}) {
  const moveTask = useForge((state) => state.moveTask);
  const setApplicationStatus = useForge((state) => state.setApplicationStatus);
  const application = useForge((state) =>
    state.applications.find((app) => app.task_id === task.id),
  );

  const seeded = SEEDED_CLAIMS[task.id];
  const claim =
    application && application.status !== "interested"
      ? {
          workerName: DEMO_WORKER.name.split(" ")[0],
          avatar: DEMO_WORKER.avatar,
          claimedAt: application.claimed_at ?? application.created_at,
        }
      : seeded;

  const interested = application?.status === "interested";

  return (
    <article
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData("text/plain", task.id);
        event.dataTransfer.effectAllowed = "move";
      }}
      className="group cursor-grab rounded-2xl border border-line bg-surface p-3 shadow-[0_1px_0_0_var(--color-line-strong)] active:cursor-grabbing"
    >
      <div className="flex items-start gap-2">
        <GripVertical
          className="mt-0.5 size-4 shrink-0 text-line-strong"
          aria-hidden
        />
        <p className="flex-1 text-sm font-semibold leading-snug">
          {task.title}
        </p>
        <TierBadge size={task.size} withLabel={false} />
      </div>

      <p className="mt-2 pl-6 text-xs text-ink-3">{task.duration_text}</p>

      {status === "in_progress" && claim ? (
        <p className="mt-2 pl-6 text-xs font-semibold text-ink-2">
          <span aria-hidden>{claim.avatar}</span> Claimed by {claim.workerName} ·{" "}
          <TimeAgo iso={claim.claimedAt} />
        </p>
      ) : null}

      {status === "ready" && interested ? (
        <div className="mt-3 flex flex-wrap items-center gap-2 pl-6">
          <Chip tone="accent">
            {DEMO_WORKER.avatar} {DEMO_WORKER.name.split(" ")[0]} raised a hand
          </Chip>
          <button
            type="button"
            onClick={() => {
              if (application) setApplicationStatus(application.id, "accepted");
              moveTask(task.id, "in_progress");
            }}
            className="rounded-full border border-ink px-2.5 py-1 text-xs font-semibold hover:bg-ink hover:text-paper"
          >
            Pick them
          </button>
        </div>
      ) : null}

      <label className="mt-3 flex items-center gap-2 pl-6 text-xs text-ink-3">
        <span className="sr-only">Status for {task.title}</span>
        <select
          value={status}
          onChange={(event) =>
            moveTask(task.id, event.target.value as TaskStatus)
          }
          className="w-full rounded-lg border border-line bg-paper-2/60 px-2 py-1 text-xs font-semibold text-ink-2 outline-none focus:border-ink"
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </article>
  );
}
