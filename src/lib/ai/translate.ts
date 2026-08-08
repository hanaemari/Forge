import { inferRoleLabel, RESPONSIBILITIES } from "@/lib/seed/experiences";
import type {
  SkillCategory,
  TranslationInput,
  TranslationResult,
} from "@/lib/types";
import { isSkillCategory, SKILL_MAP, type MappedSkill } from "./skill-map";

/**
 * Kept generous on purpose: matching reads every skill here, while the results
 * screen shows only the strongest handful. Truncating the data would silently
 * cost people relevant matches.
 */
const MAX_SKILLS = 8;
const MAX_ROLES = 4;

/**
 * The single entry point for skill translation.
 *
 * Always returns a valid, deterministic result. If an LLM is configured the
 * caller (see `app/api/translate/route.ts`) may pass an `enrich` function to
 * improve the prose summary — the structured skills are still ours.
 */
export async function translateExperienceToSkills(
  input: TranslationInput,
  enrich?: (
    input: TranslationInput,
    base: TranslationResult,
  ) => Promise<Partial<TranslationResult> | null>,
): Promise<TranslationResult> {
  const base = deterministicTranslation(input);
  if (!enrich) return base;

  try {
    const extra = await enrich(input, base);
    return mergeTranslation(base, extra);
  } catch {
    // Never let the model take the demo down.
    return base;
  }
}

export function deterministicTranslation(
  input: TranslationInput,
): TranslationResult {
  const selected = input.responsibilities.filter((id) => id in SKILL_MAP);

  // Count how often each skill is implied — more evidence ranks higher. The
  // first skill listed for a responsibility is its headline reading, so it
  // outweighs the secondary one; earlier selections break remaining ties.
  const weights = new Map<string, { skill: MappedSkill; weight: number }>();
  selected.forEach((id, index) => {
    SKILL_MAP[id].forEach((skill, position) => {
      const bump =
        (position === 0 ? 1 : 0.62) +
        (selected.length - index) / (selected.length * 20);
      const existing = weights.get(skill.name);
      if (existing) existing.weight += bump;
      else weights.set(skill.name, { skill, weight: bump });
    });
  });

  const ranked = [...weights.values()]
    .sort((a, b) => b.weight - a.weight)
    .map((entry) => entry.skill);

  const skills = ranked.slice(0, MAX_SKILLS);

  const categoryWeights = new Map<SkillCategory, number>();
  for (const entry of weights.values()) {
    categoryWeights.set(
      entry.skill.category,
      (categoryWeights.get(entry.skill.category) ?? 0) + entry.weight,
    );
  }

  const recommendedRoles = [...categoryWeights.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, MAX_ROLES)
    .map(([category]) => category);

  const saidLabel = inferRoleLabel(input.experienceType, selected);

  return {
    summary: buildSummary(saidLabel, selected, recommendedRoles),
    skills,
    recommendedRoles,
    saidLabel,
    source: "deterministic",
  };
}

function buildSummary(
  saidLabel: string,
  selected: string[],
  roles: SkillCategory[],
): string {
  if (selected.length === 0) {
    return `${saidLabel} with transferable operational experience.`;
  }
  const highlights = selected
    .slice(0, 3)
    .map((id) => RESPONSIBILITIES[id]?.label.toLowerCase())
    .filter(Boolean)
    .join(", ");
  const lead = roles[0] ?? "AI Operations";
  return `${saidLabel} who ${highlights}. That work maps cleanly onto ${lead} — the judgment is the same, only the surface changes.`;
}

/** Only accept model output that matches the shape and vocabulary we expect. */
export function mergeTranslation(
  base: TranslationResult,
  extra: Partial<TranslationResult> | null | undefined,
): TranslationResult {
  if (!extra || typeof extra !== "object") return base;

  const merged: TranslationResult = { ...base };
  let touched = false;

  if (typeof extra.summary === "string") {
    const summary = extra.summary.trim();
    if (summary.length >= 20 && summary.length <= 400) {
      merged.summary = summary;
      touched = true;
    }
  }

  if (Array.isArray(extra.recommendedRoles)) {
    const roles = extra.recommendedRoles
      .filter(isSkillCategory)
      .filter((role, i, all) => all.indexOf(role) === i)
      .slice(0, MAX_ROLES);
    if (roles.length >= 2) {
      merged.recommendedRoles = roles;
      touched = true;
    }
  }

  if (touched) merged.source = "llm";
  return merged;
}
