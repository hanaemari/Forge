import { ArrowRight, Hammer } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { TierLadder } from "@/components/ui/tier";
import { PROJECTS } from "@/lib/seed/projects";
import { TASKS } from "@/lib/seed/tasks";

const STEPS = [
  {
    n: "01",
    title: "Say what you actually did",
    body: "No résumé, no cover letter. Pick the work you handled from a list and Forge does the translating.",
  },
  {
    n: "02",
    title: "Swipe your next rep",
    body: "Six picks a day from real tasks on real projects. Every card tells you why it's a fit for you specifically.",
  },
  {
    n: "03",
    title: "Build proof, unlock bigger",
    body: "Finished work becomes evidence. Micro reps open short projects; short projects open two-week sprints.",
  },
];

export default function LandingPage() {
  const readyCount = TASKS.filter((task) => task.status === "ready").length;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <header className="flex h-20 items-center">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-ink text-paper font-display text-xl">
            F
          </span>
          <span className="font-display text-2xl">Forge</span>
        </Link>
        <Link
          href="/projects"
          className="ml-auto text-sm font-semibold text-ink-2 underline-offset-4 hover:text-ink hover:underline"
        >
          For project owners
        </Link>
      </header>

      <section className="grid items-center gap-12 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
        <div>
          <Chip tone="accent" className="mb-6">
            <Hammer className="size-3.5" aria-hidden />
            Built for displaced San Francisco workers
          </Chip>

          <h1 className="font-display text-[clamp(2.6rem,7vw,4.6rem)] leading-[0.95]">
            Your next job starts
            <br />
            <span className="text-ember">smaller than a job.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
            Turn the work you&apos;ve already done into skills fast-moving teams
            need. Build proof through real projects, one rep at a time.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/onboarding" size="lg" variant="accent">
              Find my next rep
              <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/projects" size="lg" variant="outline">
              Post a project
            </ButtonLink>
          </div>

          <p className="mt-6 text-sm text-ink-3">
            {readyCount} tasks ready right now across {PROJECTS.length} Bay Area
            projects.
          </p>
        </div>

        <div className="relative">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-ink-3">
            You&apos;re not swiping on jobs.
            <br />
            You&apos;re swiping on your next rep.
          </p>
          <TierLadder />
          <p className="mt-6 text-sm text-ink-2">
            Start with a 20-minute task. Finish three and short projects open
            up. Finish two of those and teams start inviting you to sprints.
          </p>
        </div>
      </section>

      <section className="border-t border-line py-14">
        <div className="grid gap-8 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.n}>
              <span className="font-display text-3xl text-line-strong">
                {step.n}
              </span>
              <h2 className="mt-2 font-display text-xl">{step.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line py-14">
        <h2 className="font-display text-2xl">Projects hiring in reps</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="surface-card p-5 transition-transform duration-150 hover:-translate-y-1"
            >
              <span className="text-2xl" aria-hidden>
                {project.logo}
              </span>
              <h3 className="mt-3 font-display text-lg">
                {project.company_name}
              </h3>
              <p className="mt-1 line-clamp-3 text-sm text-ink-2">
                {project.description}
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-ink-3">
                {project.location} · {project.work_mode}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
