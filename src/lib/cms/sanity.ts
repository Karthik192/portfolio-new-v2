import {
  BlogPost,
  BucketListItem,
  ExperienceItem,
  GuestbookEntry,
  PortfolioData,
  Project,
  SiteConfig,
  TechItem,
  UseItem,
} from "./types";
import { PLACEHOLDER_PORTFOLIO_DATA } from "./placeholders";

const SANITY_GROQ_QUERY = `{
  "siteConfig": *[_type == "siteConfig"][0],
  "projects": *[_type == "project"] | order(year desc),
  "posts": *[_type == "post"] | order(publishedAt desc),
  "experiences": *[_type == "experience"] | order(current desc),
  "techStack": *[_type == "techItem"],
  "uses": *[_type == "useItem"],
  "guestbook": *[_type == "guestbookEntry"] | order(createdAt desc)[0...20],
  "bucketList": *[_type == "bucketListItem"]
}`;

/**
 * Fetches portfolio content from Sanity CMS (free tier) using Sanity's GROQ HTTP API.
 * Configure SANITY_PROJECT_ID and SANITY_DATASET (default: "production") in .env.local.
 */
export async function fetchFromSanity(): Promise<PortfolioData | null> {
  const projectId = process.env.SANITY_PROJECT_ID;
  if (!projectId) return null;

  const dataset = process.env.SANITY_DATASET ?? "production";
  const apiVersion = process.env.SANITY_API_VERSION ?? "2024-01-01";
  const encodedQuery = encodeURIComponent(SANITY_GROQ_QUERY);
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodedQuery}`;

  const headers: Record<string, string> = {};
  if (process.env.SANITY_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.SANITY_TOKEN}`;
  }

  try {
    const res = await fetch(url, {
      headers,
      next: { revalidate: 60, tags: ["cms", "sanity"] },
    });

    if (!res.ok) {
      console.warn(`[CMS:Sanity] HTTP ${res.status} — falling back to local data`);
      return null;
    }

    const json = await res.json();
    const d = json.result;
    if (!d) return null;

    const rawSite = d.siteConfig;
    const siteConfig: SiteConfig = rawSite
      ? {
          ...PLACEHOLDER_PORTFOLIO_DATA.siteConfig,
          ...rawSite,
          socialLinks: {
            github: rawSite.githubUrl ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.socialLinks.github,
            linkedin: rawSite.linkedinUrl ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.socialLinks.linkedin,
            x: rawSite.xUrl ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.socialLinks.x,
          },
        }
      : PLACEHOLDER_PORTFOLIO_DATA.siteConfig;

    const projects: Project[] = Array.isArray(d.projects) && d.projects.length
      ? d.projects.map((p: Record<string, unknown>) => ({
          slug: String(p.slug ?? ""),
          title: String(p.title ?? "Untitled Project"),
          category: String(p.category ?? "PROJECT"),
          tagline: String(p.tagline ?? ""),
          description: String(p.description ?? ""),
          highlights: Array.isArray(p.highlights) ? (p.highlights as string[]) : [],
          techStack: Array.isArray(p.techStack) ? (p.techStack as string[]) : [],
          gradient: String(p.gradient ?? "from-blue-600 via-indigo-600 to-violet-700"),
          githubUrl: p.githubUrl ? String(p.githubUrl) : undefined,
          liveUrl: p.liveUrl ? String(p.liveUrl) : undefined,
          stars: typeof p.stars === "number" ? p.stars : undefined,
          year: String(p.year ?? "2026"),
          role: String(p.role ?? "Builder"),
          type: String(p.projectType ?? "Web App"),
          featured: Boolean(p.featured ?? true),
          metrics: Array.isArray(p.metrics) ? (p.metrics as { label: string; value: string }[]) : [],
          sections: Array.isArray(p.sections) ? (p.sections as { number: string; title: string; body: string }[]) : [],
        }))
      : PLACEHOLDER_PORTFOLIO_DATA.projects;

    const posts: BlogPost[] = Array.isArray(d.posts) && d.posts.length
      ? d.posts.map((b: Record<string, unknown>) => ({
          slug: String(b.slug ?? ""),
          title: String(b.title ?? "Untitled Post"),
          excerpt: String(b.excerpt ?? ""),
          publishedAt: String(b.publishedAt ?? "2026-01-01"),
          readTime: String(b.readTime ?? "5 min read"),
          tags: Array.isArray(b.tags) ? (b.tags as string[]) : ["Engineering"],
          featured: Boolean(b.featured ?? false),
          accentGradient: String(
            b.accentGradient ?? "from-blue-600/30 via-indigo-500/20 to-violet-600/30"
          ),
          content: Array.isArray(b.content) ? (b.content as string[]) : [String(b.excerpt ?? "")],
        }))
      : PLACEHOLDER_PORTFOLIO_DATA.posts;

    const experiences: ExperienceItem[] = Array.isArray(d.experiences) && d.experiences.length
      ? (d.experiences as ExperienceItem[])
      : PLACEHOLDER_PORTFOLIO_DATA.experiences;

    const techStack: TechItem[] = Array.isArray(d.techStack) && d.techStack.length
      ? (d.techStack as TechItem[])
      : PLACEHOLDER_PORTFOLIO_DATA.techStack;

    const uses: UseItem[] = Array.isArray(d.uses) && d.uses.length
      ? (d.uses as UseItem[])
      : PLACEHOLDER_PORTFOLIO_DATA.uses;

    const guestbook: GuestbookEntry[] = Array.isArray(d.guestbook) && d.guestbook.length
      ? (d.guestbook as GuestbookEntry[])
      : PLACEHOLDER_PORTFOLIO_DATA.guestbook;

    const bucketList: BucketListItem[] = Array.isArray(d.bucketList) && d.bucketList.length
      ? (d.bucketList as BucketListItem[])
      : PLACEHOLDER_PORTFOLIO_DATA.bucketList;

    return {
      provider: "sanity",
      siteConfig,
      projects,
      posts,
      experiences,
      techStack,
      uses,
      guestbook,
      bucketList,
    };
  } catch (err) {
    console.warn("[CMS:Sanity] Request failed — falling back to local data", err);
    return null;
  }
}
