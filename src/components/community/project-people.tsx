"use client";

import { Chip } from "@/components/ui/chip";
import { TimeAgo } from "@/components/ui/time-ago";
import { isWorkerOnProject, peopleOnProject, recentActivity } from "@/lib/community";
import { getTask } from "@/lib/seed/tasks";
import { DEMO_WORKER } from "@/lib/seed/users";
import { useForge } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";

/** Makes a project read as an active team rather than a container of cards. */
export function ProjectPeople({ projectId }: { projectId: string }) {
  const hydrated = useHydrated();
  const completions = useForge((state) => state.completions);
  const applications = useForge((state) => state.applications);
  const tips = useForge((state) => state.tips);

  const people = peopleOnProject(projectId);
  const youAreOn =
    hydrated &&
    isWorkerOnProject(
      projectId,
      completions,
      applications.map((app) => app.task_id),
    );

  const activity = recentActivity(
    projectId,
    hydrated ? completions : [],
    hydrated ? tips : [],
  );

  return (
    <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <h2 className="font-display text-xl">
          People on this project{" "}
          <span className="text-ink-3">({people.length + (youAreOn ? 1 : 0)})</span>
        </h2>

        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {youAreOn ? (
            <li className="flex items-center gap-3 rounded-2xl border border-ink bg-surface p-3 shadow-[3px_3px_0_0_var(--color-ink)]">
              <span
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-paper-2 text-lg"
                aria-hidden
              >
                {DEMO_WORKER.avatar}
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold leading-tight">You</p>
                <p className="truncate text-xs text-ink-3">
                  {completions.length} rep
                  {completions.length === 1 ? "" : "s"} · on this team
                </p>
              </div>
            </li>
          ) : null}

          {people.map((person) => {
            const current = person.current_task_id
              ? getTask(person.current_task_id)
              : undefined;
            return (
              <li
                key={person.id}
                className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3"
              >
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-xl bg-paper-2 text-lg"
                  aria-hidden
                >
                  {person.avatar}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold leading-tight">
                    {person.name}
                  </p>
                  <p className="truncate text-xs text-ink-3">
                    {person.specialty} · {person.reps} reps · {person.level}
                  </p>
                  {current ? (
                    <p className="mt-1 truncate text-xs text-ember-dark">
                      On: {current.title}
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <h2 className="font-display text-xl">Recent activity</h2>
        {activity.length === 0 ? (
          <p className="mt-4 text-sm text-ink-2">Nothing yet on this board.</p>
        ) : (
          <ul className="mt-4 grid gap-2">
            {activity.map((entry) => (
              <li
                key={entry.id}
                className="flex items-start gap-2.5 text-sm text-ink-2"
              >
                <span className="text-base leading-none" aria-hidden>
                  {entry.avatar}
                </span>
                <span className="min-w-0 flex-1">
                  {entry.text}
                  <span className="text-ink-3">
                    {" "}
                    · <TimeAgo iso={entry.at} />
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
        <Chip className="mt-4">Built from the board, not a separate feed</Chip>
      </div>
    </section>
  );
}
