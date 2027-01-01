import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Sparkles, Star } from "lucide-react";
import { GitHubIcon } from "@/components/social-icons";
import { getProjectBySlug } from "@/lib/cms";
import { ArchitecturalSection, HatchDivider } from "@/components/frame";
import { cn } from "@/lib/utils";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <ArchitecturalSection noBorderTop className="py-12 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-ink-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Projects / {project.title}</span>
          </Link>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-canvas hover:opacity-90"
              >
                <span>Visit</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong bg-surface px-4 py-1.5 text-xs font-medium text-ink hover:bg-subtle"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                {project.stars !== undefined && (
                  <span className="inline-flex items-center gap-0.5 text-amber-400">
                    <Star className="h-3 w-3 fill-current" />
                    {project.stars}
                  </span>
                )}
              </a>
            )}
          </div>
        </div>

        <h1 className="mt-8 font-serif text-5xl sm:text-6xl tracking-tight text-ink">
          {project.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base sm:text-lg text-ink-secondary">
          {project.tagline}
        </p>

        {/* Metadata Grid */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-y border-rule py-6 sm:grid-cols-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Type
            </div>
            <div className="mt-1 text-sm font-medium text-ink">{project.type}</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Built
            </div>
            <div className="mt-1 text-sm font-medium text-ink">{project.year}</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Role
            </div>
            <div className="mt-1 text-sm font-medium text-ink">{project.role}</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Tech Stack
            </div>
            <div className="mt-1 text-sm font-medium text-ink">
              {project.techStack.slice(0, 3).join(", ")}
            </div>
          </div>
        </div>

        {/* Hero Gradient Showcase */}
        <div
          className={cn(
            "mt-10 flex min-h-[240px] flex-col justify-between rounded-3xl bg-gradient-to-br p-8 text-white shadow-xl",
            project.gradient
          )}
        >
          <span className="font-mono text-[11px] uppercase tracking-widest text-white/75">
            {project.category}
          </span>
          <p className="max-w-xl text-base sm:text-lg text-white/95">
            {project.description}
          </p>
        </div>
      </ArchitecturalSection>

      <HatchDivider />

      <ArchitecturalSection className="py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Metrics 2x2 */}
          <div className="lg:col-span-5 space-y-6">
            {project.metrics.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-rule bg-surface p-5"
                  >
                    <div className="font-serif text-3xl text-ink">{m.value}</div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-2xl border border-rule bg-surface p-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Key Highlights
              </div>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Numbered Case Study Sections */}
          <div className="lg:col-span-7 space-y-10">
            {project.sections.length > 0 ? (
              project.sections.map((sec) => (
                <div key={sec.number} className="space-y-2 border-b border-rule pb-8 last:border-b-0">
                  <div className="font-mono text-xs text-blue-500">{sec.number}</div>
                  <h2 className="font-serif text-3xl text-ink">{sec.title}</h2>
                  <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
                    {sec.body}
                  </p>
                </div>
              ))
            ) : (
              <div className="space-y-3">
                <div className="font-mono text-xs text-blue-500">01</div>
                <h2 className="font-serif text-3xl text-ink">Overview</h2>
                <p className="text-base leading-relaxed text-ink-secondary">
                  {project.description}
                </p>
              </div>
            )}
          </div>
        </div>
      </ArchitecturalSection>
    </>
  );
}
