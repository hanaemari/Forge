import { CONTRIBUTORS, getContributor } from "@/lib/seed/community";
import { SEEDED_CLAIMS } from "@/lib/seed/claims";
import { getSignalKind, TEAM_SIGNALS } from "@/lib/seed/signals";
import { getTask, TASKS } from "@/lib/seed/tasks";
import { SEEDED_TIPS } from "@/lib/seed/tips";
import { DEMO_WORKER } from "@/lib/seed/users";
import type { CompletionRecord } from "@/lib/reputation";
import type {
  CommunityLevel,
  Contributor,
  SkillCategory,
  Task,
  TeamSignalAward,
  Tip,
} from "@/lib/types";

export const LEVEL_ORDER: CommunityLevel[] = [
  "Contributor",
  "Teammate",
  "Project Lead",
  "Guide",
];

export const LEVEL_BLURBS: Record<CommunityLevel, string> = {
  Contributor: "Getting your first reps in",
  Teammate: "A proven, reliable pair of hands",
  "Project Lead": "Trusted with ownership and coordination",
  Guide: "Experienced enough to bring the next person up",
};

/** Short display names for the six work categories. */
export const CATEGORY_SHORT: Record<SkillCategory, string> = {
  "AI Operations": "AI Ops",
  "Project Coordination": "Coordination",
  "Data Operations": "Data",
  "Customer Operations": "Customer",
  "QA / Evaluation": "QA",
  "Research Support": "Research",
};

// ─── Who's on a project ────────────────────────────────────────────────────

export function peopleOnProject(projectId: string): Contributor[] {
  return CONTRIBUTORS.filter((person) =>
    person.project_ids.includes(projectId),
  ).sort((a, b) => b.reps - a.reps);
}

/** Maya counts as part of the team once she has work on the project. */
export function isWorkerOnProject(
  projectId: string,
  completions: CompletionRecord[],
  applicationTaskIds: string[],
): boolean {
  const involved = new Set([
    ...completions.map((entry) => entry.taskId),
    ...applicationTaskIds,
  ]);
  return TASKS.some(
    (task) => task.project_id === projectId && involved.has(task.id),
  );
}

// ─── Who has done work like this ───────────────────────────────────────────

export interface Veteran {
  contributor: Contributor;
  category: SkillCategory;
  repsLikeThis: number;
}

/**
 * The person best placed to say something useful about this specific task:
 * whoever has the most completed reps in one of the task's own categories.
 */
export function veteranForTask(task: Task): Veteran | null {
  let best: Veteran | null = null;

  for (const contributor of CONTRIBUTORS) {
    for (const category of task.categories) {
      const repsLikeThis = contributor.reps_by_category[category] ?? 0;
      if (repsLikeThis === 0) continue;
      if (!best || repsLikeThis > best.repsLikeThis) {
        best = { contributor, category, repsLikeThis };
      }
    }
  }

  return best;
}

// ─── Tips attached to work ─────────────────────────────────────────────────

export function tipsForTask(taskId: string, workerTips: Tip[]): Tip[] {
  return [
    ...workerTips.filter((tip) => tip.task_id === taskId),
    ...SEEDED_TIPS.filter((tip) => tip.task_id === taskId),
  ];
}

export function tipAuthorName(authorId: string): {
  name: string;
  avatar: string;
  isYou: boolean;
} {
  if (authorId === DEMO_WORKER.id) {
    return { name: "You", avatar: DEMO_WORKER.avatar, isYou: true };
  }
  const contributor = getContributor(authorId);
  return {
    name: contributor?.name.split(" ")[0] ?? "A teammate",
    avatar: contributor?.avatar ?? "👤",
    isYou: false,
  };
}

// ─── Community standing ────────────────────────────────────────────────────

export interface SignalCount {
  id: string;
  label: string;
  icon: string;
  count: number;
}

export interface CommunityStanding {
  level: CommunityLevel;
  levelIndex: number;
  signalCounts: SignalCount[];
  totalSignals: number;
  tipsShared: number;
  projectsContributed: number;
  /** Teammates on projects where you've left knowledge behind. */
  peopleHelped: number;
  next: {
    level: CommunityLevel;
    requirement: string;
    /** Where you actually stand against that requirement right now. */
    progress: string;
  } | null;
}

interface LevelInput {
  reps: number;
  signals: number;
  projects: number;
  tips: number;
}

const RULES: {
  level: CommunityLevel;
  requirement: string;
  met: (input: LevelInput) => boolean;
  progress: (input: LevelInput) => string;
}[] = [
  {
    level: "Teammate",
    requirement: "1 completed rep and 2 teammate signals",
    met: ({ reps, signals }) => reps >= 1 && signals >= 2,
    progress: ({ reps, signals }) =>
      `${reps} rep${reps === 1 ? "" : "s"}, ${signals} signal${signals === 1 ? "" : "s"} so far.`,
  },
  {
    level: "Project Lead",
    requirement: "4 reps across 2 projects and 6 teammate signals",
    met: ({ reps, projects, signals }) =>
      reps >= 4 && projects >= 2 && signals >= 6,
    progress: ({ reps, projects, signals }) =>
      `${reps} reps across ${projects} project${projects === 1 ? "" : "s"}, ${signals} signals so far.`,
  },
  {
    level: "Guide",
    requirement: "Project Lead, plus 2 tips left for the next person",
    met: ({ reps, projects, signals, tips }) =>
      reps >= 4 && projects >= 2 && signals >= 6 && tips >= 2,
    progress: ({ tips }) =>
      `${tips} of 2 tips shared so far.`,
  },
];

export function computeCommunity(
  completions: CompletionRecord[],
  signals: TeamSignalAward[],
  tips: Tip[],
): CommunityStanding {
  const projects = new Set(
    completions
      .map((entry) => getTask(entry.taskId)?.project_id)
      .filter(Boolean) as string[],
  );

  const input = {
    reps: completions.length,
    signals: signals.length,
    projects: projects.size,
    tips: tips.length,
  };

  let level: CommunityLevel = "Contributor";
  let next: CommunityStanding["next"] = null;
  for (const rule of RULES) {
    if (rule.met(input)) level = rule.level;
    else {
      next = {
        level: rule.level,
        requirement: rule.requirement,
        progress: rule.progress(input),
      };
      break;
    }
  }

  const tally = new Map<string, number>();
  for (const award of signals) {
    tally.set(award.signal_id, (tally.get(award.signal_id) ?? 0) + 1);
  }

  const tipProjects = new Set(
    tips.map((tip) => getTask(tip.task_id)?.project_id).filter(Boolean) as string[],
  );
  const peopleHelped = new Set(
    CONTRIBUTORS.filter((person) =>
      person.project_ids.some((id) => tipProjects.has(id)),
    ).map((person) => person.id),
  ).size;

  return {
    level,
    levelIndex: LEVEL_ORDER.indexOf(level),
    signalCounts: TEAM_SIGNALS.map((signal) => ({
      id: signal.id,
      label: signal.label,
      icon: signal.icon,
      count: tally.get(signal.id) ?? 0,
    }))
      .filter((entry) => entry.count > 0)
      .sort((a, b) => b.count - a.count),
    totalSignals: signals.length,
    tipsShared: tips.length,
    projectsContributed: projects.size,
    peopleHelped,
    next,
  };
}

export function describeSignal(id: string): string {
  return getSignalKind(id)?.label ?? id;
}

// ─── Project activity ──────────────────────────────────────────────────────

export interface ActivityEntry {
  id: string;
  avatar: string;
  text: string;
  at: string;
}

/**
 * Derived from the seeded claims, tips and the worker's own history — no
 * separate activity log to keep in sync.
 */
export function recentActivity(
  projectId: string,
  completions: CompletionRecord[],
  workerTips: Tip[],
): ActivityEntry[] {
  const tasks = TASKS.filter((task) => task.project_id === projectId);
  const entries: ActivityEntry[] = [];

  for (const task of tasks) {
    const claim = SEEDED_CLAIMS[task.id];
    if (claim) {
      entries.push({
        id: `claim-${task.id}`,
        avatar: claim.avatar,
        text:
          task.status === "done"
            ? `${claim.workerName} completed ${task.title}`
            : `${claim.workerName} claimed ${task.title}`,
        at: claim.claimedAt,
      });
    }

    for (const tip of SEEDED_TIPS.filter((entry) => entry.task_id === task.id)) {
      const author = tipAuthorName(tip.author_id);
      entries.push({
        id: `tip-${tip.id}`,
        avatar: author.avatar,
        text: `${author.name} left a tip on ${task.title}`,
        at: tip.created_at,
      });
    }
  }

  const taskIds = new Set(tasks.map((task) => task.id));

  for (const completion of completions) {
    if (!taskIds.has(completion.taskId)) continue;
    entries.push({
      id: `you-done-${completion.taskId}`,
      avatar: DEMO_WORKER.avatar,
      text: `You completed ${getTask(completion.taskId)?.title ?? "a task"}`,
      at: completion.completedAt,
    });
  }

  for (const tip of workerTips) {
    if (!taskIds.has(tip.task_id)) continue;
    entries.push({
      id: `you-tip-${tip.id}`,
      avatar: DEMO_WORKER.avatar,
      text: `You left a tip on ${getTask(tip.task_id)?.title ?? "a task"}`,
      at: tip.created_at,
    });
  }

  return entries.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 6);
}
