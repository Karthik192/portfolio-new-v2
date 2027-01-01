"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteConfig } from "@/lib/cms/types";
import { ArchitecturalSection } from "@/components/frame";
import { cn } from "@/lib/utils";

const DOT_COLORS = {
  green: "bg-emerald-500",
  orange: "bg-orange-500",
  blue: "bg-blue-500",
  red: "bg-rose-500",
};

const POLAROIDS = [
  {
    label: "Build",
    src: "/images/polaroid-desk.jpg",
    alt: "Minimalist mechanical keyboard desk aesthetic at dusk",
    rotate: "-rotate-6",
  },
  {
    label: "Design",
    src: "/images/polaroid-arch.jpg",
    alt: "Brutalist concrete architecture with twilight shadows",
    rotate: "-rotate-2",
  },
  {
    label: "Systems",
    src: "/images/polaroid-city.jpg",
    alt: "Rainy night city skyline with blue and amber bokeh",
    rotate: "rotate-2",
  },
  {
    label: "Craft",
    src: "/images/polaroid-studio.jpg",
    alt: "Minimalist studio table with sketchbook, headphones, and film camera",
    rotate: "rotate-6",
  },
];

export function HeroSection({ siteConfig }: { siteConfig: SiteConfig }) {
  return (
    <ArchitecturalSection noBorderTop className="pt-8 sm:pt-12">
      {/* Main Hero Grid — generous gap keeps headline and polaroids clearly separated */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-8 pb-12">
        {/* Left: Editorial Headline */}
        <div className="lg:col-span-5 xl:col-span-5 space-y-5 lg:pr-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>{siteConfig.locationBadge}</span>
          </div>

          <h1 className="font-serif text-[clamp(2.5rem,4.4vw,4.15rem)] leading-[1.08] tracking-tight text-ink">
            {siteConfig.headlinePrefix}{" "}
            <span className="italic text-gradient-blue">
              {siteConfig.headlineHighlight}
            </span>
          </h1>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-ink-secondary">
            {siteConfig.tagline}
          </p>
        </div>

        {/* Center: Fanned Editorial Pinterest-Style Polaroids */}
        <div className="lg:col-span-4 xl:col-span-4 flex items-center justify-center py-4 px-2">
          <div className="relative flex items-center justify-center">
            {POLAROIDS.map((card, i) => (
              <div
                key={card.label}
                style={{ zIndex: i + 1 }}
                className={cn(
                  "group -ml-7 first:ml-0 w-[108px] sm:w-[122px] rounded-lg border border-black/10 bg-[#f8f8f6] p-1.5 pb-4 shadow-[0_18px_36px_-10px_rgba(0,0,0,0.55)] transition-all duration-300 ease-out hover:-translate-y-4 hover:rotate-0 hover:z-30 dark:border-white/15",
                  card.rotate
                )}
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-[4px] bg-zinc-900">
                  <img
                    src={card.src}
                    alt={card.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-1.5 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">
                  {card.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Identity & Availability */}
        <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-center gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>{siteConfig.availabilityStatus}</span>
          </div>

          <div className="lg:text-right">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              {siteConfig.role}
            </div>
            <div className="mt-1 font-serif text-4xl sm:text-5xl leading-[1.06] tracking-tight text-ink">
              {siteConfig.name}
            </div>
          </div>
        </div>
      </div>

      {/* Hero Bottom 4-Column Bento Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-rule -mx-5 sm:-mx-8 lg:-mx-10">
        {siteConfig.heroStrip.map((item) => (
          <Link
            key={item.eyebrow}
            href={item.href}
            className="group flex flex-col justify-between gap-3 border-b lg:border-b-0 sm:odd:border-r lg:border-r border-rule p-5 sm:p-6 transition-colors hover:bg-surface"
          >
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-[1px]",
                    DOT_COLORS[item.dotColor]
                  )}
                />
                <span>{item.eyebrow}</span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" />
            </div>
            <div>
              <div className="text-sm font-medium text-ink">{item.title}</div>
              <div className="text-xs text-ink-secondary">{item.subtitle}</div>
            </div>
          </Link>
        ))}

        {/* 4th Column: Contact CTA */}
        <div className="flex flex-col justify-between gap-3 p-5 sm:p-6">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-[1px] bg-rose-500" />
            <span>CONTACT</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-ink px-4 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
            >
              Get in touch
            </Link>
            <Link
              href="/contact"
              aria-label="Go to contact page"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-rule-strong bg-surface text-ink transition-transform hover:scale-105"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </ArchitecturalSection>
  );
}
