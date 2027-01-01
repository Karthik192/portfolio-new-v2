import React from "react";
import Link from "next/link";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/social-icons";
import { getPortfolioData } from "@/lib/cms";
import { ArchitecturalSection, Eyebrow, HatchDivider } from "@/components/frame";
import { KarthikMonogram } from "@/components/monogram";

export default async function LinksPage() {
  const { siteConfig, projects, posts, uses, guestbook } = await getPortfolioData();

  return (
    <>
      <ArchitecturalSection noBorderTop className="py-14 sm:py-20 bg-editorial-paper">
        <div className="mx-auto max-w-xl text-center space-y-4">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-rule-strong bg-surface text-ink shadow-xl">
            <KarthikMonogram className="h-11 w-11" />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-ink">
            {siteConfig.name}
          </h1>
          <p className="text-sm text-ink-secondary">{siteConfig.tagline}</p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-rule-strong bg-surface px-4 py-2 text-xs font-medium text-ink hover:bg-subtle"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{siteConfig.email}</span>
            </a>
            {siteConfig.resumeUrl && (
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-medium text-canvas hover:opacity-90"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume PDF</span>
              </a>
            )}
          </div>
        </div>
      </ArchitecturalSection>

      <HatchDivider />

      <ArchitecturalSection className="py-14">
        <div className="mx-auto max-w-2xl space-y-10">
          <div>
            <Eyebrow label="ON THE SITE" dotColor="bg-blue-500" />
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Projects", count: projects.length, href: "/projects" },
                { label: "Posts", count: posts.length, href: "/blog" },
                { label: "Tools", count: uses.length, href: "/uses" },
                { label: "Guestbook", count: guestbook.length, href: "/guestbook" },
              ].map((card) => (
                <Link
                  key={card.label}
                  href={card.href}
                  className="rounded-2xl border border-rule bg-surface p-4 transition-colors hover:border-rule-strong"
                >
                  <div className="font-serif text-3xl text-ink">{card.count}</div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {card.label}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <Eyebrow label="CONNECT" dotColor="bg-emerald-500" />
            <div className="mt-4 space-y-2.5">
              {[
                { name: "GitHub", href: siteConfig.socialLinks.github, icon: GitHubIcon },
                { name: "LinkedIn", href: siteConfig.socialLinks.linkedin, icon: LinkedInIcon },
                ...(siteConfig.socialLinks.x
                  ? [{ name: "X (Twitter)", href: siteConfig.socialLinks.x, icon: XIcon }]
                  : []),
              ].map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-rule bg-surface px-5 py-4 text-sm font-medium text-ink transition-colors hover:border-rule-strong"
                >
                  <span className="inline-flex items-center gap-3">
                    <Icon className="h-4 w-4 text-ink-secondary" />
                    <span>{name}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </ArchitecturalSection>
    </>
  );
}
