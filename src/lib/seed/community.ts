import type { Contributor } from "@/lib/types";

/**
 * The people already doing the work. Names and avatars match the existing
 * seeded claims in `claims.ts`, so a person holding a card on a board is the
 * same person you can learn from.
 *
 * Every one of them made the same transition Maya is making — that's the point
 * of `came_from`.
 */
export const CONTRIBUTORS: Contributor[] = [
  {
    id: "c-luis",
    name: "Luis Rivera",
    avatar: "🧱",
    specialty: "Operations",
    primary_category: "Project Coordination",
    reps: 9,
    level: "Project Lead",
    project_ids: ["p-kitchen", "p-parcel", "p-mission"],
    came_from: "Ran a warehouse floor for eleven years.",
    reps_by_category: {
      "Project Coordination": 5,
      "AI Operations": 3,
      "Data Operations": 1,
    },
  },
  {
    id: "c-andre",
    name: "Andre Boateng",
    avatar: "🎧",
    specialty: "QA",
    primary_category: "QA / Evaluation",
    reps: 7,
    level: "Project Lead",
    project_ids: ["p-localloop", "p-northstar", "p-kitchen"],
    current_task_id: "t-tk-intake-doc",
    came_from: "Ten years answering phones for a utility company.",
    reps_by_category: {
      "QA / Evaluation": 4,
      "Customer Operations": 2,
      "AI Operations": 1,
    },
  },
  {
    id: "c-priya",
    name: "Priya Nair",
    avatar: "🌾",
    specialty: "Research",
    primary_category: "Research Support",
    reps: 5,
    level: "Teammate",
    project_ids: ["p-localloop", "p-mission"],
    current_task_id: "t-ll-label-intents",
    came_from: "Pharmacy tech before the store closed.",
    reps_by_category: {
      "Research Support": 3,
      "Data Operations": 2,
    },
  },
  {
    id: "c-wes",
    name: "Wes Coleman",
    avatar: "🧭",
    specialty: "Data",
    primary_category: "Data Operations",
    reps: 6,
    level: "Teammate",
    project_ids: ["p-parcel", "p-northstar", "p-mission"],
    came_from: "Drove last-mile delivery for six years.",
    reps_by_category: {
      "Data Operations": 4,
      "QA / Evaluation": 2,
    },
  },
];

export function getContributor(id: string): Contributor | undefined {
  return CONTRIBUTORS.find((person) => person.id === id);
}
