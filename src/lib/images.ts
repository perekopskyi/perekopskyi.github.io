import type { ProjectImage } from "../types/content.ts";

/** srcset for a screenshot exported at 960w and 1920w (see ProjectImage). */
export function imageSrcSet(image: ProjectImage): string {
  return `/projects/${image.file}-960.webp 960w, /projects/${image.file}-1920.webp 1920w`;
}

export function imageSrc(image: ProjectImage): string {
  return `/projects/${image.file}-960.webp`;
}
