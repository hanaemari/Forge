import { NextResponse } from "next/server";
import { getEnricher } from "@/lib/ai/provider";
import { translateExperienceToSkills } from "@/lib/ai/translate";
import { RESPONSIBILITIES } from "@/lib/seed/experiences";
import { EXPERIENCE_TYPES } from "@/lib/seed/experiences";
import type { ExperienceType, TranslationInput } from "@/lib/types";

const VALID_TYPES = new Set<string>(EXPERIENCE_TYPES.map((t) => t.id));

/** Validate the client payload before it reaches the translation service. */
function parseInput(body: unknown): TranslationInput | null {
  if (!body || typeof body !== "object") return null;
  const raw = body as Record<string, unknown>;

  if (typeof raw.experienceType !== "string") return null;
  if (!VALID_TYPES.has(raw.experienceType)) return null;
  if (!Array.isArray(raw.responsibilities)) return null;

  const responsibilities = raw.responsibilities
    .filter((id): id is string => typeof id === "string")
    .filter((id) => id in RESPONSIBILITIES)
    .slice(0, 12);

  return {
    experienceType: raw.experienceType as ExperienceType,
    responsibilities,
    rawDescription:
      typeof raw.rawDescription === "string"
        ? raw.rawDescription.slice(0, 500)
        : undefined,
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const input = parseInput(body);
  if (!input) {
    return NextResponse.json(
      { error: "Pick a kind of work and at least one thing you handled." },
      { status: 400 },
    );
  }

  const result = await translateExperienceToSkills(input, getEnricher());
  return NextResponse.json(result);
}
