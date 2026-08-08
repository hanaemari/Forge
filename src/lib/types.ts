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
