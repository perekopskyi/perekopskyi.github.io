import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { visibleProjects } from "../../data/projects.ts";
import type { Project } from "../../types/content.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Gallery } from "../ui/Gallery.tsx";
import { ProjectLinks, ProjectPoints, ProjectStack } from "../ui/ProjectDetails.tsx";
import { ProjectMedia } from "../ui/ProjectMedia.tsx";

interface ProjectPageProps {
  project: Project;
}

export const ProjectPage = ({ project }: ProjectPageProps) => {
  const all = visibleProjects();
  const position = all.findIndex((item) => item.id === project.id);
  const next = all[(position + 1) % all.length];
  const indexLabel = String(position + 1).padStart(2, "0");
  const gallery = project.gallery ?? [];

  return (
    <article className="pt-10 pb-20 md:pt-14 md:pb-28">
      <PageContainer>
        <Link
          to="/"
          hash="work"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All work
        </Link>

        <div className="mt-8 flex flex-col gap-10 md:flex-row md:items-start md:gap-16">
          <div className="md:w-[54%]">
            <p className="text-xs tracking-[0.16em] text-muted uppercase">
              {project.statusLabel}
              <span aria-hidden="true"> · </span>
              {project.category}
            </p>
            <h1
              tabIndex={-1}
              className="mt-3 font-serif text-4xl font-[520] tracking-tight text-balance text-ink outline-none md:text-6xl"
            >
              {project.name}
            </h1>
            <p className="mt-6 max-w-xl text-pretty leading-relaxed text-ink">{project.summary}</p>
            <ProjectPoints project={project} />
            <ProjectStack project={project} />
            <ProjectLinks project={project} />
          </div>
          <div className="md:w-[46%]">
            <ProjectMedia project={project} index={indexLabel} eager />
          </div>
        </div>

        {gallery.length > 0 ? (
          <section aria-labelledby="gallery-heading" className="mt-16 border-t border-line pt-10">
            <h2
              id="gallery-heading"
              className="font-serif text-2xl font-[520] tracking-tight text-ink md:text-3xl"
            >
              Screenshots
            </h2>
            <div className="mt-6">
              <Gallery images={gallery} label={project.name} />
            </div>
          </section>
        ) : null}

        {next && next.id !== project.id ? (
          <nav aria-label="More work" className="mt-16 border-t border-line pt-8">
            <p className="text-xs tracking-[0.16em] text-muted uppercase">Next project</p>
            <Link
              to="/projects/$projectId/"
              params={{ projectId: next.id }}
              className="mt-2 inline-flex min-h-11 items-center gap-2 font-serif text-2xl font-[520] tracking-tight text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              {next.name}
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </nav>
        ) : null}
      </PageContainer>
    </article>
  );
};
