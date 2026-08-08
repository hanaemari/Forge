import type { Reputation } from "@/lib/reputation";
import type { SkillCategory, Task, TranslationResult } from "@/lib/types";

export interface MatchResult {
  task: Task;
  score: number;
  /** The one sentence shown on the card under "Why you're a fit". */
  reason: string;
  /** Short supporting chips — the overlapping skills, in plain words. */
  matchedSkills: string[];
  matchedCategories: SkillCategory[];
  locked: boolean;
}

const WEIGHT_SKILL = 26;
const WEIGHT_CATEGORY = 14;
const WEIGHT_PROVEN_CATEGORY = 9;
const WEIGHT_ENTRY_POINT = 6;

/**
 * Deliberately simple and transparent: overlap with the worker's translated
 * skills, plus the categories Forge recommended, plus a nudge toward tiers
 * they've already proven. The explanation matters more than the number.
 */
export function scoreTask(
  task: Task,
  translation: TranslationResult,
  reputation: Reputation,
): MatchResult {
  const userSkills = new Set(translation.skills.map((skill) => skill.name));
  const recommended = new Set<string>(translation.recommendedRoles);
  const proven = new Set<string>(reputation.categories);

  const matchedSkills = task.skills.filter((skill) => userSkills.has(skill));
  const matchedCategories = task.categories.filter((category) =>
    recommended.has(category),
  );
  const provenCategories = task.categories.filter((category) =>
    proven.has(category),
  );

  let score =
    matchedSkills.length * WEIGHT_SKILL +
    matchedCategories.length * WEIGHT_CATEGORY +
    provenCategories.length * WEIGHT_PROVEN_CATEGORY;

  // Micro tasks are the entry point; keep them near the top of a new deck.
  if (task.size === "S" && reputation.total < 3) score += WEIGHT_ENTRY_POINT;

  return {
    task,
    score,
    reason: buildReason(task, matchedSkills, matchedCategories, translation),
    matchedSkills,
    matchedCategories,
    locked: !reputation.unlocked[task.size],
  };
}

export function buildDeck(
  tasks: Task[],
  translation: TranslationResult,
  reputation: Reputation,
): MatchResult[] {
  return tasks
    .filter((task) => task.status === "ready")
    .map((task) => scoreTask(task, translation, reputation))
    .sort((a, b) => {
      // Locked tiers sit at the back of the deck as aspiration, not noise.
      if (a.locked !== b.locked) return a.locked ? 1 : -1;
      return b.score - a.score;
    });
}

/**
 * Phrasing that connects a specific past responsibility to this specific task.
 * Written per skill because "87% match" tells a displaced worker nothing.
 */
const SKILL_REASONS: Record<string, string> = {
  "Conflict de-escalation":
    "You've calmed down an angry customer face to face. Judging whether a written reply would work on a real one is the same read.",
  "Customer judgment":
    "You already know the difference between a reply that's technically correct and one that actually lands. That's the whole job here.",
  "Operations under pressure":
    "You kept a service running during a rush. This is the same instinct, applied to a queue instead of a floor.",
  "Rapid triage":
    "Sorting what needs attention now from what can wait is what you did every shift. Here it's a list instead of a room.",
  "Detail verification":
    "You caught the errors before they cost anyone money. This work is that, on a dataset.",
  "Data cleanup":
    "You've untangled records that three different people maintained differently. That's exactly what this is.",
  "Data reconciliation":
    "Matching what was recorded against what actually happened is something you did routinely.",
  "Categorization & labeling":
    "You've sorted messy real-world input into categories that other people could act on.",
  "Operational tracking":
    "Keeping an accurate running picture of what's happening is work you already did daily.",
  "Team coordination":
    "Getting several people pointed the same direction is the hardest part of this, and it's the part you've done for years.",
  "Resource allocation":
    "Deciding who covers what, with never quite enough people, is the core of this task.",
  "Workflow prioritization":
    "You've decided what happens first when everything is urgent. That judgment transfers directly.",
  "Process documentation":
    "You trained people on how things get done. Writing it down is the same knowledge, one step further.",
  "Output review":
    "You've checked other people's work against a standard before it went out the door.",
  "Rubric thinking":
    "You already know what 'good enough to serve' means. This asks you to write that standard down.",
  "Consistency checking":
    "Holding a standard across different people and different days is something you enforced constantly.",
  "Failure-mode documentation":
    "You noticed the same thing going wrong repeatedly and said so. That's the deliverable here.",
  "Structured research":
    "You've figured out what people actually needed by asking and observing, not guessing.",
  "Theme identification":
    "You've heard the same complaint from twenty different people and known it was one problem.",
  "Feedback synthesis":
    "Turning scattered complaints into something a team can act on is work you've already done.",
  "Summarization":
    "You've relayed what mattered from a long conversation without losing the point.",
  "Competitive research":
    "You paid attention to what the place down the street was doing and why it worked.",
  "Copy variation":
    "You've said the same thing three different ways until one of them worked on a customer.",
  "Stakeholder communication":
    "Keeping vendors, staff, and management aligned is the coordination this needs.",
  "Ambiguity handling":
    "Nobody gave you a script when something unexpected happened. You'll be fine with the gaps here.",
  "Parallel task handling":
    "You've held four things in your head at once during a rush. This is calmer than that.",
  "Deadline ownership":
    "You've been the person responsible for it being ready on time.",
  "Test case design":
    "You know how things break in practice, which is what makes a useful test.",
  "Information organization":
    "You've built order out of records nobody else could find anything in.",
};

function buildReason(
  task: Task,
  matchedSkills: string[],
  matchedCategories: SkillCategory[],
  translation: TranslationResult,
): string {
  for (const skill of matchedSkills) {
    const reason = SKILL_REASONS[skill];
    if (reason) return reason;
  }

  if (matchedSkills.length > 0) {
    return `Your ${matchedSkills[0].toLowerCase()} is the part of this that's hard to teach.`;
  }

  if (matchedCategories.length > 0) {
    return `Forge pointed you at ${matchedCategories[0].toLowerCase()}, and this is a clean, low-risk way to get a first rep in it.`;
  }

  return `A ${task.size === "S" ? "small" : "manageable"} way to widen what you can point to beyond ${translation.recommendedRoles[0]?.toLowerCase() ?? "your current lane"}.`;
}
