import type { Badge } from "@/lib/types";

/** Evaluation lives in lib/reputation.ts — this is the display catalogue. */
export const BADGES: Badge[] = [
  {
    id: "first-rep",
    name: "First Rep",
    description: "Finished your first piece of real project work.",
    icon: "🔥",
    criteria: "Complete 1 task",
  },
  {
    id: "scrappy-starter",
    name: "Scrappy Starter",
    description: "Three micro tasks done. The hard part is behind you.",
    icon: "⚡",
    criteria: "Complete 3 Micro tasks",
  },
  {
    id: "reliable-operator",
    name: "Reliable Operator",
    description: "Five completions across more than one project.",
    icon: "🛠️",
    criteria: "Complete 5 tasks",
  },
  {
    id: "qa-ready",
    name: "QA Ready",
    description: "Repeated evaluation work that teams can point to.",
    icon: "🔍",
    criteria: "Complete 2 QA / Evaluation tasks",
  },
  {
    id: "research-runner",
    name: "Research Runner",
    description: "Turned messy input into findings people used.",
    icon: "🧭",
    criteria: "Complete 2 Research Support tasks",
  },
  {
    id: "sprint-ready",
    name: "Sprint Ready",
    description: "Two short projects delivered. Sprints are open to you.",
    icon: "🚀",
    criteria: "Complete 2 Short projects",
  },
];

export function getBadge(id: string): Badge | undefined {
  return BADGES.find((badge) => badge.id === id);
}
