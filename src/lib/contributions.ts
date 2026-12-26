import {
  contributions,
  type Contribution,
  type ContributionStatus,
} from "../data/contributions";

export { contributions };
export type { Contribution, ContributionStatus };

export interface SiteStats {
  total: number;
  merged: number;
  open: number;
  closed: number;
  repositoryCount: number;
}

export interface Project {
  name: string;
  slug: string;
  path: string;
  repos: string[];
  repositoryCount: number;
  count: number;
  merged: number;
  open: number;
  contributions: Contribution[];
}

function countByStatus(items: Contribution[], status: ContributionStatus): number {
  return items.filter((item) => item.status === status).length;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatRepoCount(count: number): string {
  return `${count} ${count === 1 ? "repository" : "repositories"}`;
}

export function formatDate(value: string): string {
  return value.slice(0, 10);
}

export function getSiteStats(): SiteStats {
  return {
    total: contributions.length,
    merged: countByStatus(contributions, "merged"),
    open: countByStatus(contributions, "open"),
    closed: countByStatus(contributions, "closed"),
    repositoryCount: new Set(contributions.map((item) => item.repo)).size,
  };
}

export function getProjects(): Project[] {
  const grouped = new Map<string, Contribution[]>();
  for (const item of contributions) {
    const list = grouped.get(item.project);
    if (list) list.push(item);
    else grouped.set(item.project, [item]);
  }

  return Array.from(grouped.entries())
    .map(([name, items]) => {
      const repos = Array.from(new Set(items.map((item) => item.repo)));
      const slug = slugify(name);
      return {
        name,
        slug,
        path: `/${slug}/`,
        repos,
        repositoryCount: repos.length,
        count: items.length,
        merged: countByStatus(items, "merged"),
        open: countByStatus(items, "open"),
        contributions: items,
      };
    })
    .sort(
      (a, b) =>
        b.count - a.count ||
        a.name.localeCompare(b.name, "en", { sensitivity: "base" }),
    );
}

export function getHighlights(): Contribution[] {
  return contributions.filter((item) => item.featured);
}
