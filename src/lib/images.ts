import type { ProjectImage } from "../types/content.ts";

/** srcset for a screenshot exported at 960w and up to 1920w (see ProjectImage). */
export function imageSrcSet(image: ProjectImage): string {
  return `/projects/${image.file}-960.webp 960w, /projects/${image.file}-1920.webp ${image.width}w`;
}

export function imageSrc(image: ProjectImage): string {
  return `/projects/${image.file}-960.webp`;
}

/** Size of every link-preview (og:image) card. */
export const shareImageSize = { width: 1200, height: 630 } as const;

/** Where a project's link-preview image is published; the prerender crops it from the first screenshot. */
export function projectShareImagePath(projectId: string): string {
  return `/projects/${projectId}/og.jpg`;
}
