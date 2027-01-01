import { fetchFromHygraph } from "./hygraph";
import { fetchFromSanity } from "./sanity";
import { fetchFromWordPress } from "./wordpress";
import { PLACEHOLDER_PORTFOLIO_DATA } from "./placeholders";
import { BlogPost, PortfolioData, Project } from "./types";

export * from "./types";

export async function getPortfolioData(): Promise<PortfolioData> {
  const provider = (process.env.CMS_PROVIDER ?? "sanity").toLowerCase();

  if (provider === "sanity") {
    const sanity = await fetchFromSanity();
    if (sanity) return sanity;
  } else if (provider === "hygraph") {
    const hygraph = await fetchFromHygraph();
    if (hygraph) return hygraph;
  } else if (provider === "wordpress") {
    const wp = await fetchFromWordPress();
    if (wp) return wp;
  }

  return PLACEHOLDER_PORTFOLIO_DATA;
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const data = await getPortfolioData();
  return data.projects.find((p) => p.slug === slug);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const data = await getPortfolioData();
  return data.posts.find((p) => p.slug === slug);
}
