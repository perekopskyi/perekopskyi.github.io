import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../types/content.ts";

/** Live work lists what it delivered; an MVP what it includes; ideas what they explore. */
const pointsLabel = (project: Project): string =>
  project.status === "live" ? "Outcomes" : project.status === "mvp" ? "Includes" : "Explores";

interface ProjectPointsProps {
  project: Project;
}

export const ProjectPoints = ({ project }: ProjectPointsProps) => {
  if (project.achievements.length === 0) {
    return null;
  }

  return (
    <>
      <p className="mt-8 text-xs tracking-[0.16em] text-muted uppercase">{pointsLabel(project)}</p>
      <ul className="mt-3 space-y-2">
        {project.achievements.map((item) => (
          <li key={item} className="grid grid-cols-[1rem_1fr] gap-2 text-sm leading-relaxed text-ink">
            <span aria-hidden="true" className="text-muted">
              —
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </>
  );
};

interface ProjectStackProps {
  project: Project;
  /** Show only the first `limit` technologies and count the rest. */
  limit?: number;
}

export const ProjectStack = ({ project, limit }: ProjectStackProps) => {
  const { technologies } = project;
  if (technologies.length === 0) {
    return null;
  }

  const shown = limit === undefined ? technologies : technologies.slice(0, limit);
  const hidden = technologies.length - shown.length;

  return (
    <p className="mt-6 text-sm text-muted">
      {shown.join(" · ")}
      {hidden > 0 ? (
        <>
          <span aria-hidden="true"> · </span>
          <span>+{hidden} more</span>
        </>
      ) : null}
    </p>
  );
};

interface ProjectLinksProps {
  project: Project;
}

/** External links. `relative z-10` keeps them above a card's whole-card link overlay. */
export const ProjectLinks = ({ project }: ProjectLinksProps) => {
  if (!project.url && !project.githubUrl) {
    return null;
  }

  return (
    <div className="relative z-10 mt-6 flex flex-wrap gap-x-6">
      {project.url ? <TextLink href={project.url}>Visit</TextLink> : null}
      {project.githubUrl ? <TextLink href={project.githubUrl}>Source</TextLink> : null}
    </div>
  );
};

interface TextLinkProps {
  href: string;
  children: string;
}

const TextLink = ({ href, children }: TextLinkProps) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex min-h-11 items-center gap-1 text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
    >
      {children}
      <ArrowUpRight className="size-4" aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
};
