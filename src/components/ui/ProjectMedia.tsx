import { imageSrc, imageSrcSet } from "../../lib/images.ts";
import type { Project } from "../../types/content.ts";
import { Cover } from "./Cover.tsx";

interface ProjectMediaProps {
  project: Project;
  index: string;
  /** Load eagerly: only for the first image a visitor sees. */
  eager?: boolean;
}

/**
 * The first screenshot when the project has a gallery, otherwise the drawn cover.
 * The view-transition-name is shared by the card and the project page, so the
 * media morphs between them when the route changes.
 */
export const ProjectMedia = ({ project, index, eager = false }: ProjectMediaProps) => {
  const image = project.gallery?.[0];

  return (
    <div style={{ viewTransitionName: `project-${project.id}` }}>
      {image ? (
        <img
          src={imageSrc(image)}
          srcSet={imageSrcSet(image)}
          sizes="(min-width: 1120px) 480px, (min-width: 768px) 42vw, 100vw"
          width={image.width}
          height={image.height}
          alt=""
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="aspect-[5/4] w-full border border-line bg-panel object-cover object-left-top"
        />
      ) : project.cover ? (
        <Cover kind={project.cover} index={index} />
      ) : null}
    </div>
  );
};
