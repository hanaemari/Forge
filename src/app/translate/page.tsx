"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ButtonLink } from "@/components/ui/button";
import { useForge } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";

const REVEAL = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

export default function TranslatePage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const translation = useForge((state) => state.translation);

  useEffect(() => {
    if (hydrated && !translation) router.replace("/onboarding");
  }, [hydrated, translation, router]);

  if (!hydrated || !translation) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <div className="h-8 w-40 animate-pulse rounded-full bg-paper-2" />
        <div className="mt-6 h-40 animate-pulse rounded-card bg-paper-2" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 sm:px-6">
      <header className="flex h-20 items-center">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-ink text-paper font-display text-lg">
            F
          </span>
          <span className="font-display text-xl">Forge</span>
        </Link>
      </header>

      <motion.h1
        {...REVEAL}
        transition={{ duration: 0.4 }}
        className="font-display text-[clamp(2rem,5.5vw,3.2rem)] leading-tight"
      >
        Here&apos;s how your experience translates.
      </motion.h1>

      <motion.section
        {...REVEAL}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="mt-10"
      >
        <Label>You said</Label>
        <div className="surface-card mt-3 p-5">
          <p className="font-display text-2xl">{translation.saidLabel}</p>
        </div>
      </motion.section>

      <Arrow delay={0.3} />

      <motion.section {...REVEAL} transition={{ duration: 0.4, delay: 0.4 }}>
        <Label>Forge sees</Label>
        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {translation.skills.slice(0, 6).map((skill, index) => (
            <motion.li
              key={skill.name}
              {...REVEAL}
              transition={{ duration: 0.35, delay: 0.5 + index * 0.08 }}
              className="surface-raised flex flex-col gap-1 p-4"
            >
              <span className="font-display text-lg leading-tight">
                {skill.name}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wide text-ink-3">
                {skill.category}
              </span>
            </motion.li>
          ))}
        </ul>
      </motion.section>

      <Arrow delay={0.9} />

      <motion.section {...REVEAL} transition={{ duration: 0.4, delay: 1 }}>
        <Label>You&apos;re ready for</Label>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {translation.recommendedRoles.map((role) => (
            <span
              key={role}
              className="rounded-full border border-ember bg-ember-soft px-4 py-2 font-display text-base text-ember-dark"
            >
              {role}
            </span>
          ))}
        </div>
        <p className="mt-6 max-w-xl leading-relaxed text-ink-2">
          {translation.summary}
        </p>
      </motion.section>

      <motion.div
        {...REVEAL}
        transition={{ duration: 0.4, delay: 1.2 }}
        className="mt-10"
      >
        <ButtonLink href="/deck" size="lg" variant="accent">
          Show me my first reps
          <ArrowRight className="size-4" aria-hidden />
        </ButtonLink>
        <p className="mt-4 text-sm text-ink-3">
          Six picks a day. Start with a Micro task — most take under half an
          hour.
        </p>
      </motion.div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-3">
      {children}
    </p>
  );
}

function Arrow({ delay }: { delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay }}
      className="flex justify-center py-6"
      aria-hidden
    >
      <ArrowDown className="size-6 text-line-strong" />
    </motion.div>
  );
}
