import { daysAgo, hoursAgo } from "./clock";

export interface SeededClaim {
  workerName: string;
  avatar: string;
  claimedAt: string;
}

/** Who is holding the seeded `in_progress` and `done` cards on the boards. */
export const SEEDED_CLAIMS: Record<string, SeededClaim> = {
  "t-ll-label-intents": {
    workerName: "Priya",
    avatar: "🌾",
    claimedAt: hoursAgo(2),
  },
  "t-tk-intake-doc": {
    workerName: "Andre",
    avatar: "🎧",
    claimedAt: hoursAgo(29),
  },
  "t-ms-service-log": {
    workerName: "Priya",
    avatar: "🌾",
    claimedAt: daysAgo(11),
  },
  "t-pp-exceptions": {
    workerName: "Wes",
    avatar: "🧭",
    claimedAt: daysAgo(13),
  },
  "t-ns-portal-qa": {
    workerName: "Andre",
    avatar: "🎧",
    claimedAt: daysAgo(19),
  },
};
