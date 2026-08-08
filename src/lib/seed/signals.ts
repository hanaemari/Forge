import type { SkillCategory, Task, TeamSignalAward, TeamSignalKind } from "@/lib/types";

/** No stars, no 1–5 scale — just what working with someone was actually like. */
export const TEAM_SIGNALS: TeamSignalKind[] = [
  { id: "good-judgment", label: "Good judgment", icon: "🎯" },
  { id: "clear-communicator", label: "Clear communicator", icon: "💬" },
  { id: "reliable-ambiguity", label: "Reliable under ambiguity", icon: "🧭" },
  { id: "unblocked-team", label: "Unblocked the team", icon: "🔓" },
  { id: "strong-follow-through", label: "Strong follow-through", icon: "🪢" },
  { id: "took-initiative", label: "Took initiative", icon: "⚡" },
];

export function getSignalKind(id: string): TeamSignalKind | undefined {
  return TEAM_SIGNALS.find((signal) => signal.id === id);
}

/** Which signals a category of work tends to earn. */
const BY_CATEGORY: Record<SkillCategory, string[]> = {
  "QA / Evaluation": ["good-judgment", "strong-follow-through"],
  "Data Operations": ["strong-follow-through", "reliable-ambiguity"],
  "Research Support": ["clear-communicator", "took-initiative"],
  "Customer Operations": ["good-judgment", "clear-communicator"],
  "AI Operations": ["reliable-ambiguity", "took-initiative"],
  "Project Coordination": ["unblocked-team", "clear-communicator"],
};

/**
 * Deterministic so the demo tells the same story every run: the work you did
 * decides which signals teammates leave, and bigger work earns one more.
 */
export function signalsForTask(
  task: Task,
  fromId: string,
): TeamSignalAward[] {
  const ids = new Set<string>();
  for (const category of task.categories) {
    for (const id of BY_CATEGORY[category] ?? []) ids.add(id);
  }
  if (ids.size === 0) ids.add("strong-follow-through");
  if (task.size !== "S") ids.add("unblocked-team");

  const limit = task.size === "S" ? 2 : 3;
  return [...ids].slice(0, limit).map((signal_id) => ({
    signal_id,
    from_id: fromId,
    task_id: task.id,
  }));
}
