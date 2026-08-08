import type { Project } from "@/lib/types";

export const PROJECTS: Project[] = [
  {
    id: "p-localloop",
    owner_id: "u-dev",
    name: "Support Quality Program",
    company_name: "LocalLoop",
    description:
      "LocalLoop answers customer support for neighborhood businesses, half of it drafted by AI. We need people who can tell when a reply would actually land with a real customer — and when it would make things worse.",
    logo: "🔁",
    accent: "#E8542B",
    location: "SoMa, SF",
    work_mode: "Remote",
    created_at: "2026-06-12T09:00:00.000Z",
  },
  {
    id: "p-mission",
    owner_id: "u-ines",
    name: "Back-of-House Cleanup",
    company_name: "Mission Street Coffee",
    description:
      "Three cafés, six years of records, and a scheduling process held together by group texts. We're straightening out the data and the workflow before we open a fourth.",
    logo: "☕",
    accent: "#A8541F",
    location: "Mission District, SF",
    work_mode: "Hybrid",
    created_at: "2026-05-30T09:00:00.000Z",
  },
  {
    id: "p-kitchen",
    owner_id: "u-rashid",
    name: "Meal Program Operations",
    company_name: "Tenderloin Community Kitchen",
    description:
      "We serve 400 meals a day with eleven staff and forty volunteers. Everything we run on was designed for a much smaller operation. Help us document it, then improve it.",
    logo: "🥣",
    accent: "#2F7D55",
    location: "Tenderloin, SF",
    work_mode: "On-site",
    created_at: "2026-04-22T09:00:00.000Z",
  },
  {
    id: "p-parcel",
    owner_id: "u-june",
    name: "Dispatch Assistant Rollout",
    company_name: "ParcelPilot",
    description:
      "We're putting an AI scheduling assistant in front of our dispatchers. Before it touches a real route, it needs someone stubborn enough to find every way it gets things wrong.",
    logo: "📮",
    accent: "#1F6F8B",
    location: "Dogpatch, SF",
    work_mode: "Hybrid",
    created_at: "2026-06-28T09:00:00.000Z",
  },
  {
    id: "p-northstar",
    owner_id: "u-theo",
    name: "Studio AI Workflow",
    company_name: "Northstar Studio",
    description:
      "A six-person creative studio working out which parts of the process AI genuinely helps with. We need honest evaluation more than we need enthusiasm.",
    logo: "✶",
    accent: "#7A3FA0",
    location: "North Beach, SF",
    work_mode: "Remote",
    created_at: "2026-03-05T09:00:00.000Z",
  },
];

export function getProject(id: string): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}
