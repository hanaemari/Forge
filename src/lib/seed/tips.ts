import type { Tip } from "@/lib/types";
import { daysAgo } from "./clock";

/**
 * Knowledge left on the work itself. A tip belongs to a task, not to a person's
 * profile, so the next worker finds it by picking the card up rather than by
 * knowing who to ask.
 */
export const SEEDED_TIPS: Tip[] = [
  {
    id: "tip-ll-review",
    author_id: "c-andre",
    task_id: "t-ll-review-responses",
    text: "Keep a running list of the issue labels you use. By item ten you'll wish you'd been consistent from item one.",
    created_at: daysAgo(9),
  },
  {
    id: "tip-ll-categorize",
    author_id: "c-priya",
    task_id: "t-ll-categorize-feedback",
    text: "Make a \"doesn't fit\" pile early and don't fight it. It's usually the most interesting bucket in the whole batch.",
    created_at: daysAgo(6),
  },
  {
    id: "tip-ms-spreadsheet",
    author_id: "c-wes",
    task_id: "t-ms-spreadsheet",
    text: "Sort by email before you dedupe. The near-duplicates line up next to each other and the pattern shows up in about a minute.",
    created_at: daysAgo(4),
  },
  {
    id: "tip-pp-verify",
    author_id: "c-wes",
    task_id: "t-pp-verify-dataset",
    text: "Check timestamps before addresses. Impossible times are quicker to spot and they usually cluster on one driver.",
    created_at: daysAgo(3),
  },
  {
    id: "tip-tk-triage",
    author_id: "c-priya",
    task_id: "t-tk-triage",
    text: "Read all forty before you sort any of them. Half the \"urgent\" ones stop looking urgent once you've seen the whole week.",
    created_at: daysAgo(5),
  },
  {
    id: "tip-ns-review",
    author_id: "c-andre",
    task_id: "t-ns-review-outputs",
    text: "Anything with a number in it — headcount, years, awards — check it against the real site. That's where the errors hide.",
    created_at: daysAgo(2),
  },
  {
    id: "tip-tk-audit",
    author_id: "c-luis",
    task_id: "t-tk-audit",
    text: "Follow one meal count end to end before you map anything. You'll find the re-typing faster than any interview will tell you.",
    created_at: daysAgo(7),
  },
];

/**
 * Prompts offered when the worker leaves their own tip. Recognition beats a
 * blank box — tapping one fills the field, and they can edit from there.
 */
export const TIP_STARTERS: Record<string, string[]> = {
  "t-ll-review-responses": [
    "Read a few all the way through before flagging anything — you'll calibrate faster.",
    "Decide what counts as \"unclear\" before you start, or you'll drift by the end.",
    "The tone problems are harder to call than the factual ones. Do the facts first.",
  ],
  DEFAULT: [
    "Do a quick pass over everything before starting — it changes how you sequence the work.",
    "Write down your own rule for the judgement calls before item one, not after item ten.",
    "The setup took longer than the work. Budget for it.",
  ],
};

export function tipStartersFor(taskId: string): string[] {
  return TIP_STARTERS[taskId] ?? TIP_STARTERS.DEFAULT;
}
