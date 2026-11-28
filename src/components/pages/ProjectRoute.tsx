import { getRouteApi } from "@tanstack/react-router";
import { ProjectPage } from "./ProjectPage.tsx";

const route = getRouteApi("/projects/$projectId");

/** Route component for /projects/<id>/: the loader in router.tsx has already found the project. */
export const ProjectRoute = () => {
  return <ProjectPage project={route.useLoaderData()} />;
};
