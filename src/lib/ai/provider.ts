import Anthropic from "@anthropic-ai/sdk";
import { RESPONSIBILITIES } from "@/lib/seed/experiences";
import type { TranslationInput, TranslationResult } from "@/lib/types";
import { ALL_CATEGORIES } from "./skill-map";

const MODEL = "claude-opus-5";

/**
 * Optional LLM enrichment. Returns null whenever an API key is absent, so the
 * deterministic translation in `translate.ts` stays the default path and the
 * demo never depends on the network.
 *
 * The model only ever influences the prose summary and the ordering of
 * recommended categories — the skill vocabulary that matching depends on comes
 * from SKILL_MAP, and everything here is re-validated by `mergeTranslation`.
 */
export function getEnricher():
  | ((
      input: TranslationInput,
      base: TranslationResult,
    ) => Promise<Partial<TranslationResult> | null>)
  | undefined {
  if (!process.env.ANTHROPIC_API_KEY) return undefined;

  const client = new Anthropic();

  return async (input, base) => {
    const responsibilities = input.responsibilities
      .map((id) => RESPONSIBILITIES[id]?.label)
      .filter(Boolean)
      .join("; ");

    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      output_config: {
        effort: "low",
        format: {
          type: "json_schema",
          schema: {
            type: "object",
            properties: {
              summary: {
                type: "string",
                description:
                  "Two sentences, second person, warm and direct. No job-board cliches.",
              },
              recommendedRoles: {
                type: "array",
                items: { type: "string", enum: ALL_CATEGORIES },
                description: "2-4 categories, best fit first.",
              },
            },
            required: ["summary", "recommendedRoles"],
            additionalProperties: false,
          },
        },
      },
      system:
        "You help displaced workers see how their existing experience maps onto AI-adjacent project work. " +
        "Write plainly and specifically about what the person actually did. Never invent credentials, " +
        "job titles, or accomplishments they did not describe.",
      messages: [
        {
          role: "user",
          content: [
            `Someone worked as: ${base.saidLabel}.`,
            `They handled: ${responsibilities || "general operational work"}.`,
            `Skills identified: ${base.skills.map((s) => s.name).join(", ")}.`,
            input.rawDescription ? `In their words: ${input.rawDescription}` : "",
            "Write the summary they'll read on the results screen, and pick the work categories that fit.",
          ]
            .filter(Boolean)
            .join("\n"),
        },
      ],
    });

    const text = response.content.find((block) => block.type === "text");
    if (!text) return null;

    const parsed: unknown = JSON.parse(text.text);
    if (!parsed || typeof parsed !== "object") return null;
    return parsed as Partial<TranslationResult>;
  };
}
