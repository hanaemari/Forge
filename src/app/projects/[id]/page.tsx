import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectPeople } from "@/components/community/project-people";
import { KanbanBoard } from "@/components/kanban/board";
import { Chip } from "@/components/ui/chip";
import { PROJECTS, getProject } from "@/lib/seed/projects";
import { tasksForProject } from "@/lib/seed/tasks";
import { getUser } from "@/lib/seed/users";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[id]">) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  const tasks = tasksForProject(project.id);
  const owner = getUser(project.owner_id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 pb-20 sm:px-6">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-2 hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden />
        All projects
      </Link>

      <header className="mt-5 flex flex-wrap items-start gap-4">
        <span
          className="grid size-16 shrink-0 place-items-center rounded-2xl border border-ink text-3xl shadow-[4px_4px_0_0_var(--color-ink)]"
          style={{ backgroundColor: `${project.accent}1a` }}
          aria-hidden
        >
          {project.logo}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-tight">
            {project.company_name}
          </h1>
          <p className="text-sm font-semibold text-ink-3">{project.name}</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Chip>{project.location}</Chip>
            <Chip>{project.work_mode}</Chip>
            {owner ? (
              <Chip>
                {owner.avatar} {owner.name}
              </Chip>
            ) : null}
            <Chip tone="go">{tasks.length} cards on the board</Chip>
          </div>
        </div>
      </header>

      <section className="mt-10 border-t border-line pt-8">
        <ProjectPeople projectId={project.id} />
      </section>

      <section className="mt-10 border-t border-line pt-8">
        <h2 className="font-display text-xl">Board</h2>
        <p className="mt-1 text-sm text-ink-2">
          Drag a card between columns, or use the menu on each card. Cards in
          Ready are the ones workers see.
        </p>
        <div className="mt-5">
          <KanbanBoard tasks={tasks} />
        </div>
      </section>
    </div>
  );
}
