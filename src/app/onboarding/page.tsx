"use client";

import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChoiceCard } from "@/components/onboarding/choice-card";
import { Button } from "@/components/ui/button";
import { deterministicTranslation } from "@/lib/ai/translate";
import {
  EXPERIENCE_TYPES,
  RESPONSIBILITIES,
  RESPONSIBILITIES_BY_TYPE,
} from "@/lib/seed/experiences";
import { useForge } from "@/lib/store";
import type { ExperienceType, TranslationResult } from "@/lib/types";

export default function OnboardingPage() {
  const router = useRouter();
  const setExperience = useForge((state) => state.setExperience);
  const setTranslation = useForge((state) => state.setTranslation);

  const [step, setStep] = useState<1 | 2>(1);
  const [type, setType] = useState<ExperienceType | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const [usedFallback, setUsedFallback] = useState(false);

  function chooseType(next: ExperienceType) {
    setType(next);
    setPicked([]);
    setStep(2);
  }

  function toggle(id: string) {
    setPicked((current) =>
      current.includes(id)
        ? current.filter((entry) => entry !== id)
        : [...current, id],
    );
  }

  async function submit() {
    if (!type || picked.length === 0) return;
    setPending(true);

    const payload = { experienceType: type, responsibilities: picked };
    setExperience(payload);

    let result: TranslationResult;
    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("translation failed");
      result = (await response.json()) as TranslationResult;
    } catch {
      // The deck must open even if the route is unreachable.
      result = deterministicTranslation(payload);
      setUsedFallback(true);
    }

    setTranslation(result);
    router.push("/translate");
  }

  const options = type ? RESPONSIBILITIES_BY_TYPE[type] : [];

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 sm:px-6">
      <header className="flex h-20 items-center gap-4">
        {step === 1 ? (
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-2 hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Back
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setStep(1)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-2 hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Back
          </button>
        )}
        <span className="ml-auto text-sm font-semibold text-ink-3">
          Step {step} of 2
        </span>
      </header>

      <div className="h-1 w-full overflow-hidden rounded-full bg-paper-2">
        <div
          className="h-full rounded-full bg-ember transition-[width] duration-500"
          style={{ width: step === 1 ? "50%" : "100%" }}
        />
      </div>

      {step === 1 ? (
        <section className="pt-10">
          <h1 className="font-display text-[clamp(2rem,5vw,3rem)] leading-tight">
            What kind of work have you done?
          </h1>
          <p className="mt-3 max-w-lg text-ink-2">
            Pick the one that fits best. You can be approximate — this is just
            where we start.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {EXPERIENCE_TYPES.map((option) => (
              <ChoiceCard
                key={option.id}
                icon={option.icon}
                label={option.label}
                blurb={option.blurb}
                selected={type === option.id}
                onSelect={() => chooseType(option.id)}
              />
            ))}
          </div>
        </section>
      ) : (
        <section className="pt-10">
          <h1 className="font-display text-[clamp(2rem,5vw,3rem)] leading-tight">
            What did you actually handle?
          </h1>
          <p className="mt-3 max-w-lg text-ink-2">
            Pick everything that was part of your job — even the parts that felt
            ordinary. Those are usually the transferable ones.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {options.map((id) => {
              const option = RESPONSIBILITIES[id];
              return (
                <ChoiceCard
                  key={id}
                  icon={option.icon}
                  label={option.label}
                  selected={picked.includes(id)}
                  onSelect={() => toggle(id)}
                />
              );
            })}
          </div>

          {usedFallback ? (
            <p role="status" className="mt-6 text-sm text-ink-3">
              Working offline — using Forge&apos;s built-in translation.
            </p>
          ) : null}

          <div className="sticky bottom-4 mt-10 flex items-center gap-4 rounded-full border border-line bg-surface/95 p-2 pl-5 backdrop-blur">
            <span className="text-sm font-semibold text-ink-2">
              {picked.length === 0
                ? "Pick at least one"
                : `${picked.length} selected`}
            </span>
            <Button
              className="ml-auto"
              variant="accent"
              disabled={picked.length === 0 || pending}
              onClick={submit}
            >
              {pending ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                  Translating
                </>
              ) : (
                <>
                  Translate my experience
                  <ArrowRight className="size-4" aria-hidden />
                </>
              )}
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}
