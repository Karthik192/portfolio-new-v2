import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { GitHubIcon } from "@/components/social-icons";
import { getPortfolioData } from "@/lib/cms";
import { ArchitecturalSection, Eyebrow, HatchDivider } from "@/components/frame";
import { cn } from "@/lib/utils";

export default async function ProjectsPage() {
  const { projects, siteConfig } = await getPortfolioData();

  return (
    <>
      <ArchitecturalSection noBorderTop className="py-14 sm:py-20 bg-editorial-paper">
        <Eyebrow label="PROJECTS" dotColor="bg-blue-500" />
        <h1 className="mt-3 font-serif text-5xl sm:text-6xl tracking-tight text-ink">
          Selected <span className="italic text-gradient-blue">Work</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-ink-secondary">
          A collection of production apps, open-source libraries, and AI experiments—each built with attention to architecture, performance, and craft.
        </p>
      </ArchitecturalSection>

      <HatchDivider />

      <ArchitecturalSection className="py-14">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-rule bg-surface p-6 transition-all hover:border-rule-strong hover:-translate-y-0.5"
            >
              <div>
                <div
                  className={cn(
                    "mb-6 flex h-44 flex-col justify-between rounded-2xl bg-gradient-to-br p-5 text-white",
                    project.gradient
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur-sm">
                      {project.category} · {project.year}
                    </span>
                    {project.stars !== undefined && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2.5 py-1 font-mono text-[11px]">
                        <Star className="h-3 w-3 fill-amber-300 text-amber-300" />
                        {project.stars}
                      </span>
                    )}
                  </div>
                  <div className="font-serif text-3xl">{project.title}</div>
                </div>

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-rule bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-rule pt-4 text-xs font-medium text-ink">
                <span>Read case study</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}

          {/* More on GitHub Card */}
          <a
            href={siteConfig.socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col items-center justify-center rounded-3xl border border-dashed border-rule-strong bg-elevated/50 p-10 text-center transition-colors hover:bg-surface"
          >
            <GitHubIcon className="h-8 w-8 text-ink-secondary group-hover:text-ink" />
            <div className="mt-3 font-serif text-2xl text-ink">
              More on GitHub
            </div>
            <p className="mt-1 text-xs text-ink-secondary">
              Explore experiments, dotfiles, and open-source contributions
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-blue-500">
              Open profile <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </ArchitecturalSection>
    </>
  );
}
