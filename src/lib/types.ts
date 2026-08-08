/**
 * Forge domain model.
 *
 * Mirrors the table shapes we'd create in Postgres if/when this moves off the
 * seeded local store — ids are strings, timestamps are ISO strings, and the
 * loosely-structured bits (skills, responsibilities) are arrays that map onto
 * jsonb columns.
 */

export type UserRole = "worker" | "owner";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string; // emoji or image url
  location: string;
  bio: string;
  created_at: string;
}

/** Broad sector the worker came from — first onboarding question. */
export type ExperienceType =
  | "food_hospitality"
  | "retail"
  | "customer_support"
  | "administration"
  | "logistics"
  | "sales"
  | "creative"
  | "technical"
  | "other";

export interface Experience {
  id: string;
  user_id: string;
  experience_type: ExperienceType;
  /** ids from RESPONSIBILITIES */
  selected_responsibilities: string[];
  raw_description?: string;
}

/** The vocabulary tasks and translated skills are matched on. */
export type SkillCategory =
  | "AI Operations"
  | "Project Coordination"
  | "Data Operations"
  | "Customer Operations"
  | "QA / Evaluation"
  | "Research Support";

export interface TranslatedSkill {
  id: string;
  user_id: string;
  skill: string;
  category: SkillCategory;
  source_experience: string;
}

export interface Project {
  id: string;
  owner_id: string;
  name: string;
  description: string;
  company_name: string;
  logo: string; // emoji
  accent: string; // hex, used for the card chip
  location: string;
  work_mode: "Remote" | "On-site" | "Hybrid";
  created_at: string;
}

/** S = micro, M = short, L = sprint. Heat rises with size. */
export type TaskSize = "S" | "M" | "L";

export type TaskStatus = "backlog" | "ready" | "in_progress" | "done";

export interface Task {
  id: string;
  project_id: string;
  title: string;
  description: string;
  size: TaskSize;
  duration_text: string;
  estimated_minutes: number;
  status: TaskStatus;
  skills: string[];
  categories: SkillCategory[];
  created_at: string;
  /** Optional hands-on step shown when the worker actually does the rep. */
  sample_items?: string[];
}

export type ApplicationStatus =
  | "interested"
  | "accepted"
  | "rejected"
  | "completed";

export interface Application {
  id: string;
  worker_id: string;
  task_id: string;
  status: ApplicationStatus;
  created_at: string;
  claimed_at?: string;
  completed_at?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  /** Human-readable criteria, evaluated in lib/reputation.ts */
  criteria: string;
}

export interface UserBadge {
  user_id: string;
  badge_id: string;
  earned_at: string;
}

/** Output of the skill-translation service. Validated before it is stored. */
export interface TranslationResult {
  summary: string;
  skills: { name: string; category: SkillCategory }[];
  recommendedRoles: SkillCategory[];
  /** "Restaurant floor manager" — the plain-language "You said" line. */
  saidLabel: string;
  source: "deterministic" | "llm";
}

export interface TranslationInput {
  experienceType: ExperienceType;
  responsibilities: string[];
  rawDescription?: string;
}

// ─── Community layer ───────────────────────────────────────────────────────
// Community in Forge comes from shared work, so every type below hangs off a
// task, a project, or a completion — never off a social graph.

/** Responsibility ladder, parallel to (not replacing) the S/M/L tier ladder. */
export type CommunityLevel =
  | "Contributor"
  | "Teammate"
  | "Project Lead"
  | "Guide";

export interface Contributor {
  id: string;
  name: string;
  avatar: string;
  /** Short display specialty, e.g. "QA" or "Operations". */
  specialty: string;
  primary_category: SkillCategory;
  reps: number;
  level: CommunityLevel;
  project_ids: string[];
  /** The task they're holding right now, if any. */
  current_task_id?: string;
  /** One line on where they came from — the transition, not a bio. */
  came_from: string;
  /** Reps completed per category, used for "done 4 like this". */
  reps_by_category: Partial<Record<SkillCategory, number>>;
}

/** A seeded question/answer pair surfaced by the Learn From panel. */
export interface Insight {
  question: string;
  answer: string;
}

/** Knowledge left attached to a task for whoever picks it up next. */
export interface Tip {
  id: string;
  author_id: string;
  task_id: string;
  text: string;
  created_at: string;
}

export interface TeamSignalKind {
  id: string;
  label: string;
  icon: string;
}

/** One signal, left by one teammate, on one completed task. */
export interface TeamSignalAward {
  signal_id: string;
  from_id: string;
  task_id: string;
}
