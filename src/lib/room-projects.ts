import type { ProjectType } from "@/lib/case-studies";
import { caseStudies } from "@/lib/case-studies";

/** Slim case study projection for the work panel (keeps the full corpus off the client). */
export interface RoomProject {
  slug: string;
  title: string;
  description: string;
  category: string;
  projectType: ProjectType;
  featured: boolean;
  hero: boolean;
  image?: string;
  logo?: string;
  externalLink?: {
    url: string;
    label: string;
  };
}

function rank(p: RoomProject): number {
  if (p.hero) return 0;
  if (p.featured) return 1;
  return 2;
}

/** Hero first, then other featured studies, then the rest in array order. */
export function getRoomProjects(): RoomProject[] {
  const slim = caseStudies.map((cs) => ({
    slug: cs.slug,
    title: cs.title,
    description: cs.description,
    category: cs.category,
    projectType: cs.projectType,
    featured: Boolean(cs.featured),
    hero: Boolean(cs.hero),
    ...(cs.image ? { image: cs.image } : {}),
    ...(cs.logo ? { logo: cs.logo } : {}),
    ...(cs.externalLink ? { externalLink: cs.externalLink } : {}),
  }));
  return [...slim].sort((a, b) => rank(a) - rank(b));
}

export function getHeroProject(projects: RoomProject[] = getRoomProjects()): RoomProject | undefined {
  return projects.find((p) => p.hero) ?? projects.find((p) => p.featured);
}
