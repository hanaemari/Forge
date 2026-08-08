"use client";

import { CheckCircle2, Clock3, Hourglass, Lightbulb } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { LearnFrom } from "@/components/community/learn-from";
import { LeaveTip } from "@/components/reps/leave-tip";
import { RepComplete } from "@/components/reps/rep-complete";
import { RepRunner } from "@/components/reps/rep-runner";
import { Button, ButtonLink } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { TierBadge } from "@/components/ui/tier";
import { TimeAgo } from "@/components/ui/time-ago";
import { computeCommunity, type CommunityStanding } from "@/lib/community";
import { computeReputation, type Reputation } from "@/lib/reputation";
import { getProject } from "@/lib/seed/projects";
import { getTask } from "@/lib/seed/tasks";
import { useForge } from "@/lib/store";
import type { Application, Task, TeamSignalAward } from "@/lib/types";
import { useHydrated } from "@/lib/use-hydrated";

/** How long the seeded owner "takes" to look at a request. */
const OWNER_REVIEW_MS = 1400;

interface Celebration {
  task: Task;
  before: Reputation;
  after: Reputation;
  signals: TeamSignalAward[];
  communityBefore: CommunityStanding;
  communityAfter: CommunityStanding;
}

export default function RepsPage() {
  const hydrated = useHydrated();
  const applications = useForge((state) => state.applications);
  const completions = useForge((state) => state.completions);
  const signals = useForge((state) => state.signals);
  const tips = useForge((state) => state.tips);
  const setApplicationStatus = useForge((state) => state.setApplicationStatus);
  const completeTask = useForge((state) => state.completeTask);
  const leaveTip = useForge((state) => state.leaveTip);

  const [running, setRunning] = useState<Task | null>(null);
  const [celebration, setCelebration] = useState<Celebration | null>(null);
  const [tipTask, setTipTask] = useState<Task | null>(null);

  const pendingIds = applications
    .filter((app) => app.status === "interested")
    .map((app) => app.id)
    .join(",");

  // Owners in the demo respond quickly, so the loop stays visible end to end.
  useEffect(() => {
    if (!pendingIds) return;
    const ids = pendingIds.split(",");
    const timer = setTimeout(() => {
      ids.forEach((id) => setApplicationStatus(id, "accepted"));
    }, OWNER_REVIEW_MS);
    return () => clearTimeout(timer);
  }, [pendingIds, setApplicationStatus]);

  const groups = useMemo(() => {
    const withTask = applications
      .map((app) => ({ app, task: getTask(app.task_id) }))
      .filter((entry): entry is { app: Application; task: Task } =>
        Boolean(entry.task),
      );
    return {
      pending: withTask.filter((entry) => entry.app.status === "interested"),
      active: withTask.filter((entry) => entry.app.status === "accepted"),
      done: withTask.filter((entry) => entry.app.status === "completed"),
    };
  }, [applications]);

  function finishRep(task: Task) {
    const before = computeReputation(completions);
    const communityBefore = computeCommunity(completions, signals, tips);

    completeTask(task.id);

    // Read back from the store so the awarded signals are exactly the ones
    // that were persisted, rather than a second guess at the same rules.
    const next = useForge.getState();
    setRunning(null);
    setCelebration({
      task,
      before,
      after: computeReputation(next.completions),
      signals: next.signals.filter((award) => award.task_id === task.id),
      communityBefore,
      communityAfter: computeCommunity(next.completions, next.signals, next.tips),
    });
  }

  if (!hydrated) return <RepsSkeleton />;

  const tippedTaskIds = new Set(tips.map((tip) => tip.task_id));
  const empty =
    groups.pending.length + groups.active.length + groups.done.length === 0;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-3xl">My reps</h1>
      <p className="mt-1 text-sm text-ink-2">
        Everything you&apos;ve raised your hand for, and everything you&apos;ve
        finished.
      </p>

      {empty ? (
        <div className="mt-10 rounded-card border border-dashed border-line-strong p-10 text-center">
          <span className="text-4xl" aria-hidden>
            🫱
          </span>
          <h2 className="mt-4 font-display text-2xl">No reps yet.</h2>
          <p className="mt-2 text-ink-2">
            Swipe right on something in your deck and it shows up here.
          </p>
          <ButtonLink href="/deck" variant="accent" className="mt-6">
            Open my deck
          </ButtonLink>
        </div>
      ) : null}

      <Section
        title="Ready to start"
        icon={<Clock3 className="size-4" aria-hidden />}
        entries={groups.active}
        withLearnFrom
        action={(task) => (
          <Button size="sm" variant="accent" onClick={() => setRunning(task)}>
            Start rep
          </Button>
        )}
      />

      <Section
        title="With the owner"
        icon={<Hourglass className="size-4" aria-hidden />}
        entries={groups.pending}
        action={() => (
          <Chip>
            <span className="size-1.5 animate-pulse rounded-full bg-ember" />
            Reviewing
          </Chip>
        )}
      />

      <Section
        title="Completed"
        icon={<CheckCircle2 className="size-4" aria-hidden />}
        entries={groups.done}
        action={(task) => (
          <div className="flex items-center gap-2">
            {tippedTaskIds.has(task.id) ? (
              <Chip>
                <Lightbulb className="size-3" aria-hidden />
                Tip left
              </Chip>
            ) : null}
            <Chip tone="go">Done</Chip>
          </div>
        )}
      />

      {running ? (
        <RepRunner
          task={running}
          onCancel={() => setRunning(null)}
          onComplete={() => finishRep(running)}
        />
      ) : null}

      {celebration ? (
        <RepComplete
          task={celebration.task}
          before={celebration.before}
          after={celebration.after}
          signals={celebration.signals}
          communityBefore={celebration.communityBefore}
          communityAfter={celebration.communityAfter}
          onLeaveTip={() => {
            setTipTask(celebration.task);
            setCelebration(null);
          }}
          onClose={() => setCelebration(null)}
        />
      ) : null}

      {tipTask ? (
        <LeaveTip
          task={tipTask}
          onSave={(text) => leaveTip(tipTask.id, text)}
          onSkip={() => setTipTask(null)}
        />
      ) : null}
    </div>
  );
}

function Section({
  title,
  icon,
  entries,
  action,
  withLearnFrom = false,
}: {
  title: string;
  icon: React.ReactNode;
  entries: { app: Application; task: Task }[];
  action: (task: Task) => React.ReactNode;
  withLearnFrom?: boolean;
}) {
  if (entries.length === 0) return null;

  return (
    <section className="mt-8">
      <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ink-3">
        {icon}
        {title}
        <span className="text-ink-3">({entries.length})</span>
      </h2>

      <ul className="mt-3 grid gap-3">
        {entries.map(({ app, task }) => {
          const project = getProject(task.project_id);
          return (
            <li key={app.id} className="surface-card p-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xl" aria-hidden>
                  {project?.logo}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg leading-tight">
                    {task.title}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-3">
                    {project?.company_name} · {task.duration_text} ·{" "}
                    <TimeAgo iso={app.completed_at ?? app.created_at} />
                  </p>
                </div>
                <TierBadge size={task.size} withLabel={false} />
                {action(task)}
              </div>

              {withLearnFrom ? (
                <div className="mt-3 border-t border-line pt-3">
                  <LearnFrom task={task} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function RepsSkeleton() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="h-9 w-40 animate-pulse rounded-full bg-paper-2" />
      <div className="mt-8 grid gap-3">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="h-20 animate-pulse rounded-card bg-paper-2"
          />
        ))}
      </div>
    </div>
  );
}
