import React from "react";
import { getPortfolioData } from "@/lib/cms";
import { ArchitecturalSection, Eyebrow, HatchDivider } from "@/components/frame";

export default async function AboutPage() {
  const { siteConfig, experiences } = await getPortfolioData();

  return (
    <>
      <ArchitecturalSection noBorderTop className="py-14 sm:py-20 bg-editorial-paper">
        <Eyebrow label="ABOUT ME" dotColor="bg-violet-500" />
        <h1 className="mt-3 font-serif text-5xl sm:text-6xl tracking-tight text-ink">
          More About <span className="italic text-gradient-blue">Me</span>
        </h1>

        <div className="mt-6 flex flex-wrap gap-2">
          {siteConfig.aboutInterests.map((interest) => (
            <span
              key={interest}
              className="rounded-full border border-rule-strong bg-surface px-4 py-1.5 font-mono text-xs text-ink"
            >
              {interest}
            </span>
          ))}
        </div>

        <div className="mt-8 max-w-3xl space-y-4 text-sm sm:text-base leading-relaxed text-ink-secondary">
          {siteConfig.aboutBio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </ArchitecturalSection>

      <HatchDivider />

      <ArchitecturalSection className="py-14 sm:py-20">
        <Eyebrow label="CAREER TIMELINE" dotColor="bg-emerald-500" />
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-ink">
          The <span className="italic text-gradient-blue">Experience</span>
        </h2>

        <div className="mt-10 space-y-8 border-l border-rule pl-6 sm:pl-10">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative rounded-3xl border border-rule bg-surface p-6 sm:p-8">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[47px] top-8 h-3 w-3 rounded-full border-2 border-canvas bg-blue-500"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-ink">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-medium text-blue-500">
                    {exp.company} · {exp.location}
                  </div>
                </div>
                <span className="rounded-full border border-rule bg-elevated px-3 py-1 font-mono text-[11px] text-ink-secondary">
                  {exp.period}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                {exp.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {exp.impact.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-xs sm:text-sm text-ink-secondary"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {exp.techStack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-rule bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-ink-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ArchitecturalSection>
    </>
  );
}
