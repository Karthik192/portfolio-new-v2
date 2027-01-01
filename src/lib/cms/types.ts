export type CmsProvider = "sanity" | "hygraph" | "wordpress" | "placeholder";

export interface SocialLinks {
  github: string;
  linkedin: string;
  x?: string;
  website?: string;
}

export interface HeroStatusCard {
  eyebrow: string;
  dotColor: "green" | "orange" | "blue" | "red";
  title: string;
  subtitle: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  monogram: string;
  role: string;
  tagline: string;
  headlinePrefix: string;
  headlineHighlight: string;
  locationBadge: string;
  cityLabel: string;
  timezoneOffsetMinutes: number;
  timezoneShort: string;
  email: string;
  availabilityStatus: string;
  availabilityText: string;
  resumeUrl: string;
  workstationSpec: string;
  aboutBio: string[];
  aboutInterests: string[];
  howIWorkTitle: string;
  howIWorkSubtitle: string;
  whatYouGetItems: string[];
  ctaHeadline: string;
  ctaSubtext: string;
  socialLinks: SocialLinks;
  heroStrip: HeroStatusCard[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectSection {
  number: string;
  title: string;
  body: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  techStack: string[];
  gradient: string;
  githubUrl?: string;
  liveUrl?: string;
  stars?: number;
  year: string;
  role: string;
  type: string;
  featured: boolean;
  metrics: ProjectMetric[];
  sections: ProjectSection[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  featured: boolean;
  accentGradient: string;
  content: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current: boolean;
  summary: string;
  impact: string[];
  techStack: string[];
}

export type TechCategory = "FRONTEND" | "BACKEND" | "AI" | "TOOLS";

export interface TechItem {
  name: string;
  category: TechCategory;
}

export type UseCategory = "Hardware" | "Dev" | "CLI" | "Apps";

export interface UseItem {
  id: string;
  name: string;
  category: UseCategory;
  spec: string;
  description: string;
  url?: string;
}

export interface GuestbookEntry {
  id: string;
  author: string;
  handle: string;
  message: string;
  createdAt: string;
  accent: string;
  rotation: number;
}

export interface BucketListItem {
  id: string;
  title: string;
  category: string;
  done: boolean;
  doneDate?: string;
}

export interface PortfolioData {
  provider: CmsProvider;
  siteConfig: SiteConfig;
  projects: Project[];
  posts: BlogPost[];
  experiences: ExperienceItem[];
  techStack: TechItem[];
  uses: UseItem[];
  guestbook: GuestbookEntry[];
  bucketList: BucketListItem[];
}
