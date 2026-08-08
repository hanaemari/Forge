"use client";

import { motion } from "motion/react";
import { Lightbulb, Sparkles } from "lucide-react";
import { useMemo } from "react";
import { LevelLadder } from "@/components/community/level-ladder";
import { DemoControls } from "@/components/profile/demo-controls";
import { TeammateSignals } from "@/components/profile/teammate-signals";
import { ButtonLink } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { RepPips } from "@/components/ui/progress";
import { TierBadge } from "@/components/ui/tier";
import { TimeAgo } from "@/components/ui/time-ago";
import { computeCommunity } from "@/lib/community";
import { computeReputation, SIZE_LABELS } from "@/lib/reputation";
import { BADGES } from "@/lib/seed/badges";
import { getProject } from "@/lib/seed/projects";
import { getTask } from "@/lib/seed/tasks";
import { DEMO_WORKER } from "@/lib/seed/users";
import { useForge } from "@/lib/store";
import type { TaskSize } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/lib/use-hydrated";

const SIZES: TaskSize[] = ["S", "M", "L"];

export default function ProfilePage() {
  const hydrated = useHydrated();
  const completions = useForge((state) => state.completions);
  const translation = useForge((state) => state.translation);
  const signals = useForge((state) => state.signals);
  const tips = useForge((state) => state.tips);

  const reputation = useMemo(
    () => computeReputation(completions),
    [completions],
  );

  const standing = useMemo(
    () => computeCommunity(completions, signals, tips),
    [completions, signals, tips],
  );

  const recent = useMemo(
    () =>
      [...completions]
        .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
        .slice(0, 6)
        .map((entry) => ({ entry, task: getTask(entry.taskId) })),
    [completions],
  );

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="h-32 animate-pulse rounded-card bg-paper-2" />
      </div>
    );
  }

  const earned = new Set(reputation.earnedBadges.map((badge) => badge.id));

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 pb-24 sm:px-6">
      <header className="flex items-start gap-4">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-ink bg-surface text-3xl shadow-[4px_4px_0_0_var(--color-ink)]">
          {DEMO_WORKER.avatar}
        </span>
        <div className="min-w-0">
          <h1 className="font-display text-3xl leading-tight">
            {DEMO_WORKER.name}
          </h1>
          <p className="text-sm text-ink-3">
            {DEMO_WORKER.location} · {standing.level}
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-2">
            {translation?.summary ?? DEMO_WORKER.bio}
          </p>
        </div>
      </header>

      {reputation.unlocked.L ? <SprintInvite /> : null}

      <div className="mt-8">
        <LevelLadder standing={standing} />
      </div>

      <section className="mt-4 grid grid-cols-3 gap-3">
        {SIZES.map((size) => (
          <div key={size} className="surface-card p-4">
            <p className="font-display text-4xl leading-none">
              {reputation.counts[size]}
            </p>
            <p className="mt-2 text-xs font-bold uppercase tracking-wide text-ink-3">
              {SIZE_LABELS[size]}
            </p>
            <TierBadge
              size={size}
              withLabel={false}
              locked={!reputation.unlocked[size]}
              className="mt-3"
            />
          </div>
        ))}
      </section>

      {reputation.nextUnlock ? (
        <section className="surface-card mt-4 p-5">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-display text-lg">
              {reputation.nextUnlock.have} / {reputation.nextUnlock.need}{" "}
              {reputation.nextUnlock.size === "M"
                ? "Micro tasks"
                : "Short projects"}{" "}
              toward {reputation.nextUnlock.label}
            </p>
            <div className="ml-auto">
              <RepPips
                have={reputation.nextUnlock.have}
                need={reputation.nextUnlock.need}
              />
            </div>
          </div>
        </section>
      ) : null}

      <Section title="Teammates say">
        <TeammateSignals standing={standing} />
      </Section>

      <Section title="Skills demonstrated">
        {reputation.skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {reputation.skills.map((skill) => (
              <Chip key={skill} tone="go">
                {skill}
              </Chip>
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink-2">
            Nothing proven yet — finish a rep and it lands here as evidence.
          </p>
        )}
      </Section>

      {translation ? (
        <Section title="Translated from experience">
          <div className="flex flex-wrap gap-2">
            {translation.skills.map((skill) => (
              <Chip key={skill.name}>{skill.name}</Chip>
            ))}
          </div>
        </Section>
      ) : null}

      <Section title="Knowledge shared">
        <div className="grid gap-3 sm:grid-cols-3">
          <Stat value={standing.tipsShared} label="Tips left on tasks" />
          <Stat
            value={standing.peopleHelped}
            label="Teammates who can pick them up"
          />
          <Stat
            value={standing.projectsContributed}
            label="Teams contributed to"
          />
        </div>

        {tips.length > 0 ? (
          <ul className="mt-3 grid gap-2">
            {tips.map((tip) => (
              <li
                key={tip.id}
                className="rounded-2xl border border-go bg-go-soft/50 p-4"
              >
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ink-2">
                  <Lightbulb className="size-3.5" aria-hidden />
                  {getTask(tip.task_id)?.title ?? "A task"}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed">{tip.text}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-ink-2">
            After your next rep you can leave a tip on the task. It shows up for
            whoever picks it up after you.
          </p>
        )}
      </Section>

      <Section title="Badges">
        <div className="grid gap-3 sm:grid-cols-2">
          {BADGES.map((badge) => {
            const has = earned.has(badge.id);
            return (
              <div
                key={badge.id}
                className={cn(
                  "flex items-start gap-3 rounded-2xl border p-4 transition-colors",
                  has
                    ? "border-ink bg-surface shadow-[3px_3px_0_0_var(--color-ink)]"
                    : "border-dashed border-line-strong bg-transparent opacity-60",
                )}
              >
                <span className="text-2xl" aria-hidden>
                  {badge.icon}
                </span>
                <div>
                  <p className="font-display text-base leading-tight">
                    {badge.name}
                  </p>
                  <p className="mt-1 text-xs text-ink-2">
                    {has ? badge.description : badge.criteria}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section title="Recent work">
        {recent.length === 0 ? (
          <p className="text-sm text-ink-2">
            Your completed reps will show up here with the project attached.
          </p>
        ) : (
          <ul className="grid gap-3">
            {recent.map(({ entry, task }) =>
              task ? (
                <li
                  key={entry.taskId}
                  className="surface-card flex items-center gap-3 p-4"
                >
                  <span aria-hidden>{getProject(task.project_id)?.logo}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-base leading-tight">
                      {task.title}
                    </p>
                    <p className="text-xs text-ink-3">
                      {getProject(task.project_id)?.company_name} ·{" "}
                      {SIZE_LABELS[task.size]} · completed{" "}
                      <TimeAgo iso={entry.completedAt} />
                    </p>
                  </div>
                  <TierBadge size={task.size} withLabel={false} />
                </li>
              ) : null,
            )}
          </ul>
        )}
      </Section>

      <DemoControls />
    </div>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="surface-card p-4">
      <p className="font-display text-3xl leading-none">{value}</p>
      <p className="mt-2 text-xs leading-snug text-ink-3">{label}</p>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8">
      <h2 className="text-xs font-bold uppercase tracking-widest text-ink-3">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function SprintInvite() {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-6 rounded-card border border-ink bg-ink p-6 text-paper shadow-[8px_8px_0_0_var(--color-ember)]"
    >
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-paper/70">
        <Sparkles className="size-3.5" aria-hidden />
        Invitation
      </p>
      <h2 className="mt-2 font-display text-2xl">
        You&apos;ve been invited to a Sprint.
      </h2>
      <p className="mt-2 max-w-lg text-sm text-paper/80">
        LocalLoop wants you for a larger QA engagement — two weeks owning
        quality for their v2 support model release. Andre put your name forward.
      </p>
      <ButtonLink
        href="/projects/p-localloop"
        variant="accent"
        className="mt-5"
      >
        See the engagement
      </ButtonLink>
    </motion.aside>
  );
}
