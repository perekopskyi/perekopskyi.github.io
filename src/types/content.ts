export type ProjectStatus = "live" | "mvp" | "concept" | "experimental" | "confidential";

export type CoverKind = "bracket" | "garden" | "monitor" | "e2e" | "commercial";

/**
 * A screenshot in public/projects/, exported as `<file>-960.webp` and `<file>-1920.webp`.
 * The large file is 1920 wide, or the original width when the capture is narrower (never upscaled).
 */
export interface ProjectImage {
  /** Path stem under /projects/, e.g. "charity-admin/dashboard". */
  file: string;
  alt: string;
  /** Intrinsic size of the large (`-1920`) file. */
  width: number;
  height: number;
}

export interface Project {
  id: string;
  name: string;
  summary: string;
  category: string;
  technologies: string[];
  achievements: string[];
  url?: string;
  githubUrl?: string;
  status: ProjectStatus;
  statusLabel: string;
  published: boolean;
  /** False keeps a published project off the CV PDF, which stays at two pages. Pet projects use it. */
  inCv?: boolean;
  /** Illustrated cover, used when the project has no gallery. */
  cover?: CoverKind;
  /** Screenshots. The first one replaces the cover on the card. */
  gallery?: ProjectImage[];
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface Role {
  id: string;
  published: boolean;
  company: string;
  position: string;
  location?: string;
  period: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  location: string;
  period: string;
}

export interface Certification {
  id: string;
  /** Course title exactly as on the certificate. */
  name: string;
  issuer: string;
  /** Completion date as ISO `YYYY-MM-DD`. */
  completed: string;
  /** Public page where anyone can check the certificate. */
  verifyUrl: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface Fact {
  /** The figure, shown large. */
  value: string;
  /** What it counts, read after the figure. */
  label: string;
}

export interface Site {
  /** Short name used in conversational copy ("Hi, I'm …"). */
  name: string;
  /** Legal / LinkedIn name. Used in the title, H1, and structured data. */
  fullName: string;
  role: string;
  title: string;
  description: string;
  /** One line under the name: what you do and with what. Used by the hero and the CV. */
  headline: string;
  /** Short proof paragraph. Used by the hero and the CV summary. */
  summary: string;
  location: string;
  yearsLabel: string;
  /** Headline figures in the About section. Only figures the owner has confirmed. */
  facts: Fact[];
  languages: Language[];
  availability: string | null;
  email: string | null;
  linkedin: string | null;
  telegram: string | null;
  github: string;
  /** Repository that holds this site's source. */
  sourceUrl: string;
  url: string;
}
