import { visibleProjects } from "../../data/projects.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { ProjectCard } from "../ui/ProjectCard.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

export const Projects = () => {
  const visible = visibleProjects();

  return (
    <section id="work" className="border-t border-line py-20 md:py-28">
      <PageContainer>
        <SectionHeading
          index="03"
          title="Selected work"
          lede="Products that real people use. Commercial work stays unpublished until it can be described without breaking confidentiality."
        />
        <div>
          {visible.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index + 1} reversed={index % 2 === 1} />
          ))}
        </div>
      </PageContainer>
    </section>
  );
};
