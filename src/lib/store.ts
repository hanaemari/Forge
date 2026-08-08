"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CompletionRecord } from "@/lib/reputation";
import { getTask } from "@/lib/seed/tasks";
import type {
  Application,
  ApplicationStatus,
  ExperienceType,
  TaskStatus,
  TranslationResult,
} from "@/lib/types";
import { todayKey } from "@/lib/utils";

/** Intentional scarcity: six considered picks a day, not infinite scrolling. */
export const DAILY_PICK_LIMIT = 6;

/** Completions the "skip ahead" demo control adds, in order. */
const FAST_FORWARD_TASK_IDS = [
  "t-ll-categorize-feedback",
  "t-ns-review-outputs",
  "t-ms-spreadsheet",
  "t-ll-theme-feedback",
  "t-pp-qa-assistant",
];

export interface ExperienceSelection {
  experienceType: ExperienceType;
  responsibilities: string[];
}

interface ForgeState {
  experience: ExperienceSelection | null;
  translation: TranslationResult | null;
  applications: Application[];
  completions: CompletionRecord[];
  /** Task ids the worker has already judged, so the deck never repeats. */
  passed: string[];
  pickDate: string;
  picksToday: number;
  /** Owner-side board moves, layered over the seeded task statuses. */
  statusOverrides: Record<string, TaskStatus>;

  setExperience: (selection: ExperienceSelection) => void;
  setTranslation: (translation: TranslationResult) => void;
  passTask: (taskId: string) => void;
  applyToTask: (taskId: string) => Application | null;
  setApplicationStatus: (id: string, status: ApplicationStatus) => void;
  completeTask: (taskId: string) => void;
  moveTask: (taskId: string, status: TaskStatus) => void;
  fastForward: () => void;
  reset: () => void;
}

const EMPTY = {
  experience: null,
  translation: null,
  applications: [] as Application[],
  completions: [] as CompletionRecord[],
  passed: [] as string[],
  pickDate: todayKey(),
  picksToday: 0,
  statusOverrides: {} as Record<string, TaskStatus>,
};

export const useForge = create<ForgeState>()(
  persist(
    (set, get) => ({
      ...EMPTY,

      setExperience: (experience) => set({ experience }),
      setTranslation: (translation) => set({ translation }),

      passTask: (taskId) =>
        set((state) =>
          state.passed.includes(taskId)
            ? state
            : { passed: [...state.passed, taskId] },
        ),

      applyToTask: (taskId) => {
        const state = get();
        const today = todayKey();
        const picksToday = state.pickDate === today ? state.picksToday : 0;
        if (picksToday >= DAILY_PICK_LIMIT) return null;
        if (state.applications.some((app) => app.task_id === taskId)) return null;

        const application: Application = {
          id: `a-${taskId}-${picksToday}`,
          worker_id: "u-maya",
          task_id: taskId,
          status: "interested",
          created_at: new Date().toISOString(),
        };

        set({
          applications: [...state.applications, application],
          passed: state.passed.includes(taskId)
            ? state.passed
            : [...state.passed, taskId],
          pickDate: today,
          picksToday: picksToday + 1,
        });

        return application;
      },

      setApplicationStatus: (id, status) =>
        set((state) => ({
          applications: state.applications.map((app) =>
            app.id === id
              ? {
                  ...app,
                  status,
                  claimed_at:
                    status === "accepted"
                      ? (app.claimed_at ?? new Date().toISOString())
                      : app.claimed_at,
                }
              : app,
          ),
        })),

      completeTask: (taskId) =>
        set((state) => {
          if (state.completions.some((entry) => entry.taskId === taskId)) {
            return state;
          }
          const completedAt = new Date().toISOString();
          return {
            completions: [...state.completions, { taskId, completedAt }],
            applications: state.applications.map((app) =>
              app.task_id === taskId
                ? { ...app, status: "completed", completed_at: completedAt }
                : app,
            ),
            statusOverrides: { ...state.statusOverrides, [taskId]: "done" },
          };
        }),

      moveTask: (taskId, status) =>
        set((state) => ({
          statusOverrides: { ...state.statusOverrides, [taskId]: status },
        })),

      fastForward: () =>
        set((state) => {
          const existing = new Set(
            state.completions.map((entry) => entry.taskId),
          );
          const added: CompletionRecord[] = [];
          const overrides = { ...state.statusOverrides };

          FAST_FORWARD_TASK_IDS.forEach((taskId, index) => {
            if (existing.has(taskId) || !getTask(taskId)) return;
            added.push({
              taskId,
              completedAt: new Date(
                Date.now() - (FAST_FORWARD_TASK_IDS.length - index) * 86_400_000,
              ).toISOString(),
            });
            overrides[taskId] = "done";
          });

          return {
            completions: [...state.completions, ...added],
            statusOverrides: overrides,
          };
        }),

      reset: () => set({ ...EMPTY, pickDate: todayKey() }),
    }),
    {
      name: "forge-demo-v1",
      version: 1,
    },
  ),
);

/** Picks left today, accounting for the day having rolled over. */
export function picksRemaining(state: {
  pickDate: string;
  picksToday: number;
}): number {
  const used = state.pickDate === todayKey() ? state.picksToday : 0;
  return Math.max(0, DAILY_PICK_LIMIT - used);
}
