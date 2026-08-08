"use client";

import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { RepRequested } from "@/components/deck/rep-requested";
import { SwipeDeck } from "@/components/deck/swipe-deck";
import { ButtonLink } from "@/components/ui/button";
import { RepPips } from "@/components/ui/progress";
import { TierBadge } from "@/components/ui/tier";
import { buildDeck, type MatchResult } from "@/lib/matching";
import { computeReputation } from "@/lib/reputation";
import { getProject } from "@/lib/seed/projects";
import { TASKS } from "@/lib/seed/tasks";
import { DAILY_PICK_LIMIT, picksRemaining, useForge } from "@/lib/store";
import type { Task } from "@/lib/types";
import { useHydrated } from "@/lib/use-hydrated";

export default function DeckPage() {
  const router = useRouter();
  const hydrated = useHydrated();

  const translation = useForge((state) => state.translation);
  const completions = useForge((state) => state.completions);
  const passed = useForge((state) => state.passed);
  const pickDate = useForge((state) => state.pickDate);
  const picksToday = useForge((state) => state.picksToday);
  const passTask = useForge((state) => state.passTask);
  const applyToTask = useForge((state) => state.applyToTask);

  const [matched, setMatched] = useState<Task | null>(null);

  useEffect(() => {
    if (hydrated && !translation) router.replace("/onboarding");
  }, [hydrated, translation, router]);

  const reputation = useMemo(
    () => computeReputation(completions),
    [completions],
  );

  const { deck, locked } = useMemo(() => {
    if (!translation) return { deck: [] as MatchResult[], locked: [] as MatchResult[] };
    const all = buildDeck(TASKS, translation, reputation);
    // Anything swiped on or already finished is off the table.
    const judged = new Set([
      ...passed,
      ...completions.map((entry) => entry.taskId),
    ]);
    return {
      deck: all.filter((match) => !match.locked && !judged.has(match.task.id)),
      locked: all.filter(
        (match) => match.locked && !judged.has(match.task.id),
      ),
    };
  }, [translation, reputation, passed, completions]);

  if (!hydrated || !translation) return <DeckSkeleton />;

  const left = picksRemaining({ pickDate, picksToday });
  const outOfPicks = left === 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Today&apos;s deck</h1>
          <p className="mt-1 text-sm text-ink-2">
            Matched against {translation.recommendedRoles.slice(0, 2).join(" · ")}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold uppercase tracking-widest text-ink-3">
            Picks left today
          </p>
          <p className="font-display text-2xl">
            {left}
            <span className="text-ink-3">/{DAILY_PICK_LIMIT}</span>
          </p>
        </div>
      </div>

      {outOfPicks ? (
        <DeckClosed
          picks={DAILY_PICK_LIMIT}
          title="That's today's deck."
          body={`You made ${DAILY_PICK_LIMIT} intentional picks. Come back tomorrow for fresh projects.`}
        />
      ) : deck.length === 0 ? (
        <DeckClosed
          picks={DAILY_PICK_LIMIT - left}
          title="You've seen everything that's ready."
          body="New tasks land as project owners move them out of backlog. Your reps are waiting in the meantime."
        />
      ) : (
        <SwipeDeck
          matches={deck}
          canApply={!outOfPicks}
          onPass={(match) => passTask(match.task.id)}
          onApply={(match) => {
            const application = applyToTask(match.task.id);
            if (application) setMatched(match.task);
          }}
        />
      )}

      {locked.length > 0 ? (
        <LockedStrip
          matches={locked}
          nextUnlock={reputation.nextUnlock}
        />
      ) : null}

      <RepRequested task={matched} onDismiss={() => setMatched(null)} />
    </div>
  );
}

function DeckSkeleton() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="h-9 w-48 animate-pulse rounded-full bg-paper-2" />
      <div className="mx-auto mt-8 h-[min(620px,72vh)] w-full max-w-[440px] animate-pulse rounded-card bg-paper-2" />
    </div>
  );
}

function DeckClosed({
  title,
  body,
  picks,
}: {
  title: string;
  body: string;
  picks: number;
}) {
  return (
    <div className="mx-auto max-w-[440px] rounded-card border border-ink bg-surface p-8 text-center shadow-[8px_8px_0_0_var(--color-ink)]">
      <span className="text-4xl" aria-hidden>
        🔨
      </span>
      <h2 className="mt-4 font-display text-3xl leading-tight">{title}</h2>
      <p className="mt-3 text-ink-2">{body}</p>
      <div className="mt-6 flex justify-center">
        <RepPips have={picks} need={DAILY_PICK_LIMIT} />
      </div>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/reps" variant="accent">
          Go to my reps
        </ButtonLink>
        <ButtonLink href="/profile" variant="outline">
          See my profile
        </ButtonLink>
      </div>
    </div>
  );
}

function LockedStrip({
  matches,
  nextUnlock,
}: {
  matches: MatchResult[];
  nextUnlock: ReturnType<typeof computeReputation>["nextUnlock"];
}) {
  return (
    <section className="mt-14 border-t border-line pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="flex items-center gap-2 font-display text-xl">
          <Lock className="size-4 text-ink-3" aria-hidden />
          Waiting for you
        </h2>
        {nextUnlock ? (
          <p className="text-sm text-ink-2">
            {nextUnlock.have}/{nextUnlock.need} toward{" "}
            <strong className="font-semibold text-ink">
              {nextUnlock.label}
            </strong>
          </p>
        ) : null}
      </div>

      <div className="no-scrollbar -mx-4 mt-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        {matches.map((match) => {
          const project = getProject(match.task.project_id);
          return (
            <div
              key={match.task.id}
              className="w-64 shrink-0 rounded-2xl border border-dashed border-line-strong bg-paper-2/60 p-4"
            >
              <div className="flex items-center gap-2">
                <span aria-hidden>{project?.logo}</span>
                <span className="truncate text-xs font-semibold text-ink-3">
                  {project?.company_name}
                </span>
                <TierBadge
                  size={match.task.size}
                  locked
                  withLabel={false}
                  className="ml-auto"
                />
              </div>
              <p className="mt-2 font-display text-base leading-tight">
                {match.task.title}
              </p>
              <p className="mt-2 text-xs text-ink-3">
                {match.task.duration_text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
