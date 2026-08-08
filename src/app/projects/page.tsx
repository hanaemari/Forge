import Link from "next/link";
import { Chip } from "@/components/ui/chip";
import { TierBadge } from "@/components/ui/tier";
import { PROJECTS } from "@/lib/seed/projects";
import { TASKS } from "@/lib/seed/tasks";
import { getUser } from "@/lib/seed/users";
import type { TaskSize } from "@/lib/types";

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 pb-20 sm:px-6">
      <h1 className="font-display text-3xl">Projects</h1>
      <p className="mt-1 max-w-xl text-sm text-ink-2">
        Owners organise work into projects, not listings. Only cards in{" "}
        <strong className="font-semibold text-ink">Ready</strong> reach the
        worker deck.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {PROJECTS.map((project) => {
          const tasks = TASKS.filter((task) => task.project_id === project.id);
          const ready = tasks.filter((task) => task.status === "ready");
          const sizes = [...new Set(ready.map((task) => task.size))].sort(
            (a, b) => "SML".indexOf(a) - "SML".indexOf(b),
          ) as TaskSize[];
          const owner = getUser(project.owner_id);

          return (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="surface-card flex flex-col p-5 transition-transform duration-150 hover:-translate-y-1"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl" aria-hidden>
                  {project.logo}
                </span>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-xl leading-tight">
                    {project.company_name}
                  </h2>
                  <p className="truncate text-xs text-ink-3">{project.name}</p>
                </div>
              </div>

              <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-2">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {sizes.map((size) => (
                  <TierBadge key={size} size={size} withLabel={false} />
                ))}
                <Chip>{ready.length} ready</Chip>
                <Chip>{project.work_mode}</Chip>
              </div>

              <p className="mt-3 text-xs text-ink-3">
                {owner?.name} · {project.location}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
