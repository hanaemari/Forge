"use client";

import { peopleOnProject, veteranForTask } from "@/lib/community";
import { getProject } from "@/lib/seed/projects";
import type { Task } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * One compact row on the swipe card: this is a team you'd be joining, and
 * somebody on it has already done work like this.
 */
export function TaskCommunityBar({
  task,
  bare = false,
}: {
  task: Task;
  /** Drop the chrome when sharing a container with the task's tip. */
  bare?: boolean;
}) {
  const project = getProject(task.project_id);
  const people = peopleOnProject(task.project_id);
  const veteran = veteranForTask(task);
  if (people.length === 0 && !veteran) return null;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-2 gap-y-1 text-xs",
        !bare && "rounded-xl bg-paper-2/70 px-3 py-2",
      )}
    >
      {people.length > 0 ? (
        <>
          <span className="flex -space-x-1.5" aria-hidden>
            {people.slice(0, 3).map((person) => (
              <span
                key={person.id}
                className="grid size-6 place-items-center rounded-full border border-surface bg-paper text-[11px]"
              >
                {person.avatar}
              </span>
            ))}
          </span>
          <span className="font-semibold text-ink-2">
            {people.length} {people.length === 1 ? "person" : "people"} on{" "}
            {project?.company_name}
          </span>
        </>
      ) : null}

      {veteran ? (
        <span className="text-ink-3">
          {people.length > 0 ? "· " : null}
          {veteran.contributor.name.split(" ")[0]} has done{" "}
          {veteran.repsLikeThis} like this
        </span>
      ) : null}
    </div>
  );
}
