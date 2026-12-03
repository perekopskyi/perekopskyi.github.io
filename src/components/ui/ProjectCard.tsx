import { Link } from "@tanstack/react-router";
import type { Project } from "../../types/content.ts";
import { ProjectLinks, ProjectStack } from "./ProjectDetails.tsx";
import { ProjectMedia } from "./ProjectMedia.tsx";
import { Reveal } from "./Reveal.tsx";

interface ProjectCardProps {
  project: Project;
  index: number;
  reversed: boolean;
}

/**
 * The title links to the project page; its ::after overlay makes the whole card clickable.
 * The card stays short: points and the full stack live on the project page.
 */
export const ProjectCard = ({ project, index, reversed }: ProjectCardProps) => {
  const indexLabel = String(index).padStart(2, "0");

  const media = (
    <Reveal className={reversed ? "max-md:order-1 md:w-[46%]" : "md:w-[46%]"} delay={0.08}>
      <ProjectMedia project={project} index={indexLabel} />
    </Reveal>
  );

  const copy = (
    <Reveal className={reversed ? "max-md:order-2 md:w-[54%]" : "md:w-[54%]"}>
      <p className="text-xs tracking-[0.16em] text-muted uppercase">
        {project.statusLabel}
        <span aria-hidden="true"> · </span>
        {project.category}
      </p>
      <h3 className="mt-3 font-serif text-3xl font-[520] tracking-tight text-ink md:text-4xl">
        <Link
          to="/projects/$projectId/"
          params={{ projectId: project.id }}
          className="underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors group-hover:decoration-line after:absolute after:inset-0"
        >
          {project.name}
        </Link>
      </h3>
      <p className="mt-4 max-w-xl text-pretty leading-relaxed text-ink">{project.summary}</p>
      <ProjectStack project={project} limit={6} />
      <ProjectLinks project={project} />
    </Reveal>
  );

  return (
    <article className="group relative flex flex-col gap-8 border-t border-line py-12 hover:border-ink md:flex-row md:items-center md:gap-16 md:py-16">
      {reversed ? (
        <>
          {copy}
          {media}
        </>
      ) : (
        <>
          {media}
          {copy}
        </>
      )}
    </article>
  );
};
