import { Clock, MapPin, Sparkles } from "lucide-react";
import { TaskCommunityBar } from "@/components/community/task-community-bar";
import { TipCallout } from "@/components/community/tip-callout";
import { Chip } from "@/components/ui/chip";
import { TierBadge } from "@/components/ui/tier";
import type { MatchResult } from "@/lib/matching";
import { getProject } from "@/lib/seed/projects";

/**
 * The centrepiece surface. Everything a worker needs to make a confident
 * yes/no in about four seconds, with "why you're a fit" given real estate.
 */
export function TaskCard({ match }: { match: MatchResult }) {
  const { task } = match;
  const project = getProject(task.project_id);

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-card border border-ink bg-surface shadow-[8px_8px_0_0_var(--color-ink)]">
      <header
        className="flex items-center gap-3 border-b border-line px-5 py-4"
        style={{ backgroundColor: `${project?.accent ?? "#E8542B"}12` }}
      >
        <span className="text-2xl" aria-hidden>
          {project?.logo}
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-base leading-tight">
            {project?.company_name}
          </p>
          <p className="truncate text-xs text-ink-3">{project?.name}</p>
        </div>
        <TierBadge size={task.size} className="ml-auto shrink-0" />
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto px-5 py-5">
        <div className="grid gap-1.5 rounded-xl bg-paper-2/70 px-3 py-2">
          <TaskCommunityBar task={task} bare />
          <TipCallout taskId={task.id} compact />
        </div>

        <h2 className="font-display text-[clamp(1.5rem,4.5vw,2rem)] leading-[1.05]">
          {task.title}
        </h2>

        <div className="flex flex-wrap gap-2">
          <Chip>
            <Clock className="size-3.5" aria-hidden />
            {task.duration_text}
          </Chip>
          {project ? (
            <Chip>
              <MapPin className="size-3.5" aria-hidden />
              {project.work_mode}
            </Chip>
          ) : null}
        </div>

        <p className="text-[15px] leading-relaxed text-ink-2">
          {task.description}
        </p>

        <div className="rounded-2xl border border-ember/40 bg-ember-soft/60 p-4">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-ember-dark">
            <Sparkles className="size-3.5" aria-hidden />
            Why you&apos;re a fit
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink">
            {match.reason}
          </p>
          {match.matchedSkills.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {match.matchedSkills.map((skill) => (
                <Chip key={skill} tone="accent">
                  {skill}
                </Chip>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-ink-3">
            Skills involved
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {task.skills.map((skill) => (
              <Chip key={skill}>{skill}</Chip>
            ))}
          </div>
        </div>
      </div>

      {/* Signals that the card body scrolls on short screens. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-surface to-transparent"
        aria-hidden
      />
    </article>
  );
}
