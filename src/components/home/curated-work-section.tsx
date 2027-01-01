"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { Project } from "@/lib/cms/types";
import { ArchitecturalSection, Eyebrow } from "@/components/frame";
import { cn } from "@/lib/utils";

export function CuratedWorkSection({ projects }: { projects: Project[] }) {
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const items = featured.length > 0 ? featured : projects.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(idx);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [items.length]);

  const active = items[activeIndex] ?? items[0];

  return (
    <ArchitecturalSection className="py-14 sm:py-20">
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <Eyebrow label="PROJECTS" dotColor="bg-blue-500" />
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl tracking-tight text-ink">
            Selected <span className="italic text-gradient-blue">Work</span>
          </h2>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary hover:text-ink transition-colors"
        >
          <span>See all projects</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Showcase Cards */}
        <div className="lg:col-span-7 space-y-6">
          {items.map((project, idx) => (
            <div
              key={project.slug}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "group relative cursor-pointer overflow-hidden rounded-3xl border border-rule bg-gradient-to-br p-6 sm:p-8 text-white transition-all duration-300",
                project.gradient,
                activeIndex === idx
                  ? "ring-2 ring-blue-400/60 shadow-2xl"
                  : "opacity-85 hover:opacity-100"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur-sm">
                  {project.category} · {project.year}
                </span>
                {project.stars !== undefined && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2.5 py-1 font-mono text-[11px] backdrop-blur-sm">
                    <Star className="h-3 w-3 fill-amber-300 text-amber-300" />
                    {project.stars}
                  </span>
                )}
              </div>

              <div className="mt-6">
                <h3 className="font-serif text-3xl sm:text-4xl tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-1.5 max-w-md text-sm text-white/85">
                  {project.tagline}
                </p>
              </div>

              {/* Stylized Browser / App Preview Mockup */}
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/20 bg-black/30 p-4 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-1">
                <div className="mb-3 flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="ml-2 font-mono text-[10px] text-white/50">
                    /{project.slug}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(project.metrics.length > 0
                    ? project.metrics
                    : [
                        { label: "Stack", value: project.techStack[0] ?? "TS" },
                        { label: "Role", value: project.role },
                      ]
                  ).map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-white/10 bg-white/5 p-2.5"
                    >
                      <div className="font-mono text-[9px] uppercase tracking-wider text-white/60">
                        {m.label}
                      </div>
                      <div className="mt-0.5 font-serif text-lg text-white">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Sticky Column */}
        {active && (
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl border border-rule bg-surface p-6 sm:p-8">
            {/* Step Indicator */}
            <div className="mb-6 flex items-center gap-2">
              {items.map((p, idx) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select ${p.title}`}
                  className={cn(
                    "h-1 rounded-full transition-all",
                    idx === activeIndex
                      ? "w-8 bg-blue-500"
                      : "w-3 bg-rule-strong hover:bg-ink-muted"
                  )}
                />
              ))}
              <span className="ml-auto font-mono text-[11px] text-ink-muted">
                0{activeIndex + 1} / 0{items.length}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="rounded-full border border-rule bg-elevated px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                {active.category}
              </span>
              {active.stars !== undefined && (
                <span className="inline-flex items-center gap-1 rounded-full border border-rule bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {active.stars}
                </span>
              )}
            </div>

            <h3 className="mt-3 font-serif text-3xl sm:text-4xl text-ink">
              {active.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {active.description}
            </p>

            {/* Tech Stack */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {active.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-rule bg-elevated px-2.5 py-1 font-mono text-[10px] text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Highlights */}
            <ul className="mt-6 space-y-2.5 border-t border-rule pt-5">
              {active.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary"
                >
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-500" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex items-center gap-3">
              <Link
                href={`/projects/${active.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
              >
                <span>Read case study</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              {active.liveUrl && (
                <a
                  href={active.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong px-4 py-2.5 text-xs font-medium text-ink hover:bg-subtle transition-colors"
                >
                  <span>Live preview</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </ArchitecturalSection>
  );
}
