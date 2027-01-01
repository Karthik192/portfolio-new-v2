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

const HYGRAPH_PORTFOLIO_QUERY = /* GraphQL */ `
  query PortfolioQuery {
    siteConfigs(first: 1) {
      name
      monogram
      role
      tagline
      headlinePrefix
      headlineHighlight
      locationBadge
      cityLabel
      timezoneOffsetMinutes
      timezoneShort
      email
      availabilityStatus
      availabilityText
      resumeUrl
      workstationSpec
      aboutBio
      aboutInterests
      howIWorkTitle
      howIWorkSubtitle
      whatYouGetItems
      ctaHeadline
      ctaSubtext
      githubUrl
      linkedinUrl
      xUrl
    }
    projects(orderBy: year_DESC) {
      slug
      title
      category
      tagline
      description
      highlights
      techStack
      gradient
      githubUrl
      liveUrl
      stars
      year
      role
      projectType
      featured
    }
    blogPosts(orderBy: publishedAt_DESC) {
      slug
      title
      excerpt
      publishedAt
      readTime
      tags
      featured
      accentGradient
      content
    }
    experiences(orderBy: current_DESC) {
      id
      company
      role
      period
      location
      current
      summary
      impact
      techStack
    }
    techItems {
      name
      category
    }
    useItems {
      id
      name
      category
      spec
      description
      url
    }
    guestbookEntries(orderBy: createdAt_DESC, first: 20) {
      id
      author
      handle
      message
      createdAt
    }
    bucketListItems {
      id
      title
      category
      done
      doneDate
    }
  }
`;

export async function fetchFromHygraph(): Promise<PortfolioData | null> {
  const endpoint = process.env.HYGRAPH_ENDPOINT;
  if (!endpoint) return null;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (process.env.HYGRAPH_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.HYGRAPH_TOKEN}`;
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({ query: HYGRAPH_PORTFOLIO_QUERY }),
      next: { revalidate: 60, tags: ["cms", "hygraph"] },
    });

    if (!res.ok) {
      console.warn(`[CMS:Hygraph] HTTP ${res.status} — falling back to placeholders`);
      return null;
    }

    const json = await res.json();
    if (json.errors || !json.data) {
      console.warn("[CMS:Hygraph] GraphQL errors — falling back to placeholders", json.errors);
      return null;
    }

    const d = json.data;
    const rawSite = d.siteConfigs?.[0];

    const siteConfig: SiteConfig = rawSite
      ? {
          ...PLACEHOLDER_PORTFOLIO_DATA.siteConfig,
          name: rawSite.name ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.name,
          monogram: rawSite.monogram ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.monogram,
          role: rawSite.role ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.role,
          tagline: rawSite.tagline ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.tagline,
          headlinePrefix: rawSite.headlinePrefix ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.headlinePrefix,
          headlineHighlight: rawSite.headlineHighlight ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.headlineHighlight,
          locationBadge: rawSite.locationBadge ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.locationBadge,
          cityLabel: rawSite.cityLabel ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.cityLabel,
          timezoneOffsetMinutes:
            typeof rawSite.timezoneOffsetMinutes === "number"
              ? rawSite.timezoneOffsetMinutes
              : PLACEHOLDER_PORTFOLIO_DATA.siteConfig.timezoneOffsetMinutes,
          timezoneShort: rawSite.timezoneShort ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.timezoneShort,
          email: rawSite.email ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.email,
          availabilityStatus: rawSite.availabilityStatus ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.availabilityStatus,
          availabilityText: rawSite.availabilityText ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.availabilityText,
          resumeUrl: rawSite.resumeUrl ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.resumeUrl,
          workstationSpec: rawSite.workstationSpec ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.workstationSpec,
          aboutBio: rawSite.aboutBio?.length ? rawSite.aboutBio : PLACEHOLDER_PORTFOLIO_DATA.siteConfig.aboutBio,
          aboutInterests: rawSite.aboutInterests?.length
            ? rawSite.aboutInterests
            : PLACEHOLDER_PORTFOLIO_DATA.siteConfig.aboutInterests,
          howIWorkTitle: rawSite.howIWorkTitle ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.howIWorkTitle,
          howIWorkSubtitle: rawSite.howIWorkSubtitle ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.howIWorkSubtitle,
          whatYouGetItems: rawSite.whatYouGetItems?.length
            ? rawSite.whatYouGetItems
            : PLACEHOLDER_PORTFOLIO_DATA.siteConfig.whatYouGetItems,
          ctaHeadline: rawSite.ctaHeadline ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.ctaHeadline,
          ctaSubtext: rawSite.ctaSubtext ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.ctaSubtext,
          socialLinks: {
            github: rawSite.githubUrl ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.socialLinks.github,
            linkedin: rawSite.linkedinUrl ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.socialLinks.linkedin,
            x: rawSite.xUrl ?? PLACEHOLDER_PORTFOLIO_DATA.siteConfig.socialLinks.x,
          },
        }
      : PLACEHOLDER_PORTFOLIO_DATA.siteConfig;

    const projects: Project[] = d.projects?.length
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
          metrics: [],
          sections: [],
        }))
      : PLACEHOLDER_PORTFOLIO_DATA.projects;

    const posts: BlogPost[] = d.blogPosts?.length
      ? d.blogPosts.map((b: Record<string, unknown>) => ({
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

    const experiences: ExperienceItem[] = d.experiences?.length
      ? (d.experiences as ExperienceItem[])
      : PLACEHOLDER_PORTFOLIO_DATA.experiences;

    const techStack: TechItem[] = d.techItems?.length
      ? (d.techItems as TechItem[])
      : PLACEHOLDER_PORTFOLIO_DATA.techStack;

    const uses: UseItem[] = d.useItems?.length
      ? (d.useItems as UseItem[])
      : PLACEHOLDER_PORTFOLIO_DATA.uses;

    const guestbook: GuestbookEntry[] = d.guestbookEntries?.length
      ? d.guestbookEntries.map((g: Record<string, unknown>, idx: number) => ({
          id: String(g.id ?? idx),
          author: String(g.author ?? "Visitor"),
          handle: String(g.handle ?? "@guest"),
          message: String(g.message ?? ""),
          createdAt: String(g.createdAt ?? "").slice(0, 10),
          accent:
            idx % 3 === 0
              ? "bg-amber-100 dark:bg-amber-950/60 border-amber-300/40"
              : idx % 3 === 1
                ? "bg-sky-100 dark:bg-sky-950/60 border-sky-300/40"
                : "bg-violet-100 dark:bg-violet-950/60 border-violet-300/40",
          rotation: idx % 2 === 0 ? -1.5 : 1.5,
        }))
      : PLACEHOLDER_PORTFOLIO_DATA.guestbook;

    const bucketList: BucketListItem[] = d.bucketListItems?.length
      ? (d.bucketListItems as BucketListItem[])
      : PLACEHOLDER_PORTFOLIO_DATA.bucketList;

    return {
      provider: "hygraph",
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
    console.warn("[CMS:Hygraph] Request failed — falling back to placeholders", err);
    return null;
  }
}
