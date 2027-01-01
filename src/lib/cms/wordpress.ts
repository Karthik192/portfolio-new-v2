import { BlogPost, PortfolioData, Project } from "./types";
import { PLACEHOLDER_PORTFOLIO_DATA } from "./placeholders";

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

/**
 * Optional WordPress REST API v2 adapter.
 * Enable by setting CMS_PROVIDER=wordpress and WORDPRESS_API_URL=https://your-site.com/wp-json/wp/v2
 */
export async function fetchFromWordPress(): Promise<PortfolioData | null> {
  const baseUrl = process.env.WORDPRESS_API_URL?.replace(/\/$/, "");
  if (!baseUrl) return null;

  try {
    const [postsRes, projectsRes] = await Promise.all([
      fetch(`${baseUrl}/posts?per_page=10&_embed`, {
        next: { revalidate: 60, tags: ["cms", "wordpress"] },
      }),
      fetch(`${baseUrl}/projects?per_page=10&_embed`, {
        next: { revalidate: 60, tags: ["cms", "wordpress"] },
      }).catch(() => null),
    ]);

    const wpPosts = postsRes.ok ? await postsRes.json() : [];
    const wpProjects = projectsRes && projectsRes.ok ? await projectsRes.json() : [];

    const posts: BlogPost[] = Array.isArray(wpPosts) && wpPosts.length
      ? wpPosts.map((p: Record<string, unknown>, idx: number) => {
          const titleObj = p.title as { rendered?: string } | undefined;
          const excerptObj = p.excerpt as { rendered?: string } | undefined;
          const contentObj = p.content as { rendered?: string } | undefined;
          return {
            slug: String(p.slug ?? `post-${idx}`),
            title: stripHtml(titleObj?.rendered ?? "Untitled Post"),
            excerpt: stripHtml(excerptObj?.rendered ?? ""),
            publishedAt: String(p.date ?? "2026-01-01").slice(0, 10),
            readTime: "5 min read",
            tags: ["WordPress"],
            featured: idx === 0,
            accentGradient: "from-blue-600/30 via-indigo-500/20 to-violet-600/30",
            content: [stripHtml(contentObj?.rendered ?? "")],
          };
        })
      : PLACEHOLDER_PORTFOLIO_DATA.posts;

    const projects: Project[] = Array.isArray(wpProjects) && wpProjects.length
      ? wpProjects.map((p: Record<string, unknown>, idx: number) => {
          const titleObj = p.title as { rendered?: string } | undefined;
          const excerptObj = p.excerpt as { rendered?: string } | undefined;
          return {
            ...PLACEHOLDER_PORTFOLIO_DATA.projects[0],
            slug: String(p.slug ?? `project-${idx}`),
            title: stripHtml(titleObj?.rendered ?? "Untitled Project"),
            description: stripHtml(excerptObj?.rendered ?? ""),
            tagline: stripHtml(excerptObj?.rendered ?? ""),
          };
        })
      : PLACEHOLDER_PORTFOLIO_DATA.projects;

    return {
      ...PLACEHOLDER_PORTFOLIO_DATA,
      provider: "wordpress",
      posts,
      projects,
    };
  } catch (err) {
    console.warn("[CMS:WordPress] Request failed — falling back to placeholders", err);
    return null;
  }
}
