import { BADGES } from "@/lib/seed/badges";
import { getTask } from "@/lib/seed/tasks";
import type { Badge, SkillCategory, TaskSize } from "@/lib/types";

/** A completion, flattened to what reputation actually cares about. */
export interface CompletionRecord {
  taskId: string;
  completedAt: string;
}

export interface SizeCounts {
  S: number;
  M: number;
  L: number;
}

export interface Reputation {
  counts: SizeCounts;
  total: number;
  /** Distinct skills demonstrated, most-demonstrated first. */
  skills: string[];
  categories: SkillCategory[];
  earnedBadges: Badge[];
  unlocked: Record<TaskSize, boolean>;
  /** Progress toward the next locked tier, or null when everything is open. */
  nextUnlock: {
    size: TaskSize;
    label: string;
    have: number;
    need: number;
  } | null;
}

export const MICRO_TO_UNLOCK_SHORT = 3;
export const SHORT_TO_UNLOCK_SPRINT = 2;

export const SIZE_LABELS: Record<TaskSize, string> = {
  S: "Micro",
  M: "Short",
  L: "Sprint",
};

export const SIZE_BLURBS: Record<TaskSize, string> = {
  S: "10–30 minutes, one clear output",
  M: "Half a day to a few days, real judgment",
  L: "1–2 weeks, a proper trial engagement",
};

export function computeReputation(
  completions: CompletionRecord[],
): Reputation {
  const counts: SizeCounts = { S: 0, M: 0, L: 0 };
  const skillTally = new Map<string, number>();
  const categoryTally = new Map<SkillCategory, number>();

  for (const completion of completions) {
    const task = getTask(completion.taskId);
    if (!task) continue;
    counts[task.size] += 1;
    for (const skill of task.skills) {
      skillTally.set(skill, (skillTally.get(skill) ?? 0) + 1);
    }
    for (const category of task.categories) {
      categoryTally.set(category, (categoryTally.get(category) ?? 0) + 1);
    }
  }

  const total = counts.S + counts.M + counts.L;

  const shortUnlocked = counts.S >= MICRO_TO_UNLOCK_SHORT;
  const sprintUnlocked = shortUnlocked && counts.M >= SHORT_TO_UNLOCK_SPRINT;

  return {
    counts,
    total,
    skills: [...skillTally.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([skill]) => skill),
    categories: [...categoryTally.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([category]) => category),
    earnedBadges: BADGES.filter((badge) =>
      hasBadge(badge.id, counts, total, categoryTally),
    ),
    unlocked: { S: true, M: shortUnlocked, L: sprintUnlocked },
    nextUnlock: !shortUnlocked
      ? {
          size: "M",
          label: "Short projects",
          have: counts.S,
          need: MICRO_TO_UNLOCK_SHORT,
        }
      : !sprintUnlocked
        ? {
            size: "L",
            label: "Sprint opportunities",
            have: counts.M,
            need: SHORT_TO_UNLOCK_SPRINT,
          }
        : null,
  };
}

function hasBadge(
  id: string,
  counts: SizeCounts,
  total: number,
  categories: Map<SkillCategory, number>,
): boolean {
  switch (id) {
    case "first-rep":
      return total >= 1;
    case "scrappy-starter":
      return counts.S >= 3;
    case "reliable-operator":
      return total >= 5;
    case "qa-ready":
      return (categories.get("QA / Evaluation") ?? 0) >= 2;
    case "research-runner":
      return (categories.get("Research Support") ?? 0) >= 2;
    case "sprint-ready":
      return counts.M >= SHORT_TO_UNLOCK_SPRINT;
    default:
      return false;
  }
}

/** Badge ids present in `next` but not `previous` — drives the earned toast. */
export function newlyEarned(previous: Reputation, next: Reputation): Badge[] {
  const before = new Set(previous.earnedBadges.map((badge) => badge.id));
  return next.earnedBadges.filter((badge) => !before.has(badge.id));
}
