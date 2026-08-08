import type { User } from "@/lib/types";

/** The demo worker. Everything in the worker flow is seen through her. */
export const DEMO_WORKER: User = {
  id: "u-maya",
  name: "Maya Ortiz",
  email: "maya@example.com",
  role: "worker",
  avatar: "🧡",
  location: "Mission District, SF",
  bio: "Ran the floor at a 90-seat restaurant for six years. Looking for work that uses the same judgment.",
  created_at: "2026-07-28T09:00:00.000Z",
};

export const OWNERS: User[] = [
  {
    id: "u-dev",
    name: "Devon Park",
    email: "devon@localloop.io",
    role: "owner",
    avatar: "🌀",
    location: "SoMa, SF",
    bio: "Building support tooling at LocalLoop.",
    created_at: "2026-05-02T09:00:00.000Z",
  },
  {
    id: "u-ines",
    name: "Inés Duarte",
    email: "ines@missionstreetcoffee.com",
    role: "owner",
    avatar: "☕",
    location: "Mission District, SF",
    bio: "Three cafés, one very messy spreadsheet.",
    created_at: "2026-04-14T09:00:00.000Z",
  },
  {
    id: "u-rashid",
    name: "Rashid Bell",
    email: "rashid@tlkitchen.org",
    role: "owner",
    avatar: "🥣",
    location: "Tenderloin, SF",
    bio: "Operations lead at a community kitchen serving 400 meals a day.",
    created_at: "2026-03-19T09:00:00.000Z",
  },
  {
    id: "u-june",
    name: "June Okafor",
    email: "june@parcelpilot.co",
    role: "owner",
    avatar: "📮",
    location: "Dogpatch, SF",
    bio: "Last-mile logistics, twelve people, too many spreadsheets.",
    created_at: "2026-06-01T09:00:00.000Z",
  },
  {
    id: "u-theo",
    name: "Theo Lindqvist",
    email: "theo@northstar.studio",
    role: "owner",
    avatar: "✶",
    location: "North Beach, SF",
    bio: "Small studio figuring out where AI fits in the creative process.",
    created_at: "2026-02-11T09:00:00.000Z",
  },
];

export const ALL_USERS: User[] = [DEMO_WORKER, ...OWNERS];

export function getUser(id: string): User | undefined {
  return ALL_USERS.find((user) => user.id === id);
}
