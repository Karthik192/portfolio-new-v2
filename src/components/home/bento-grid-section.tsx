"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteConfig, TechCategory, TechItem } from "@/lib/cms/types";
import { ArchitecturalSection } from "@/components/frame";
import { useTheme } from "@/components/theme-provider";
import { playBadgeTick, playGlassClick, playHoverTick } from "@/lib/sounds";
import { cn } from "@/lib/utils";
import { DeliverablesStack, ProductionPipelineWidget } from "./isometric-widgets";
import { GlobeTarget, InteractiveGlobe } from "./interactive-globe";
import { TechLogo } from "./tech-logo";
import { WorkstationDock } from "./workstation-dock";

type FilterCat = "ALL" | TechCategory;

const ZONES: Record<
  GlobeTarget,
  { label: string; city: string; offsetMinutes: number; overlap: string }
> = {
  LOCAL: {
    label: "LOCAL",
    city: "HYDERABAD",
    offsetMinutes: 330,
    overlap: "SAME TIMEZONE",
  },
  US: {
    label: "US",
    city: "NEW YORK",
    offsetMinutes: -300,
    overlap: "NEW YORK",
  },
  UK: {
    label: "UK",
    city: "LONDON",
    offsetMinutes: 0,
    overlap: "LONDON",
  },
};

export function BentoGridSection({
  siteConfig,
  techStack,
}: {
  siteConfig: SiteConfig;
  techStack: TechItem[];
}) {
  const { soundMuted } = useTheme();
  const [filter, setFilter] = useState<FilterCat>("ALL");
  const [zone, setZone] = useState<GlobeTarget>("LOCAL");
  const [zoneTime, setZoneTime] = useState("—");
  const [wfHovered, setWfHovered] = useState(false);
  const [delivHovered, setDelivHovered] = useState(false);

  const filteredTech =
    filter === "ALL"
      ? techStack
      : techStack.filter((t) => t.category === filter);

  const quarter = Math.max(1, Math.ceil(filteredTech.length / 4));
  const rows = [
    { items: filteredTech, dir: "animate-marquee-left" },
    {
      items: [...filteredTech.slice(quarter), ...filteredTech.slice(0, quarter)],
      dir: "animate-marquee-right-slow",
    },
    {
      items: [...filteredTech.slice(quarter * 2), ...filteredTech.slice(0, quarter * 2)],
      dir: "animate-marquee-left-slow",
    },
    { items: [...filteredTech].reverse(), dir: "animate-marquee-right" },
  ];

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const offset =
        zone === "LOCAL"
          ? siteConfig.timezoneOffsetMinutes
          : ZONES[zone].offsetMinutes;
      const d = new Date(utc + offset * 60000);
      setZoneTime(
        d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      );
    };
    update();
    const t = setInterval(update, 30000);
    return () => clearInterval(t);
  }, [zone, siteConfig.timezoneOffsetMinutes]);

  const activeZone = ZONES[zone];

  return (
    <ArchitecturalSection className="p-0! sm:p-0!">
      <div className="bento-tray -mx-5 sm:-mx-8 lg:-mx-10 p-3">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-24">
          {/* ===== CARD 1: PRODUCTION & AI (13/24 cols, 288px tall) ===== */}
          <Link
            href="/about"
            onMouseEnter={() => {
              setWfHovered(true);
              playHoverTick(soundMuted);
            }}
            onMouseLeave={() => setWfHovered(false)}
            onClick={() => playGlassClick(soundMuted)}
            className="group/card bento-card lg:col-span-13 flex h-[288px] flex-col justify-between overflow-hidden"
          >
            <span aria-hidden="true" className="bento-card-specular" />

            <ProductionPipelineWidget hovered={wfHovered} />

            <div className="relative z-10 p-5">
              <p className="text-[10px] uppercase tracking-[0.1em] text-ink-muted transition-colors duration-300 group-hover/card:text-ink">
                AI & SYSTEMS
              </p>
              <p className="mt-1.5 font-sans text-[20px] leading-[1.375] font-medium tracking-[-0.025em] text-neutral-700 dark:text-neutral-300">
                Turning GenAI from prototype to production
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between px-5 pb-3.5">
              <span className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                INGEST → EMBED → REASON → HARDEN
              </span>
              <span className="bento-arrow-btn">
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-0.5" />
              </span>
            </div>
          </Link>

          {/* ===== CARD 2: CORE STACK (11/24 cols, 288px tall) ===== */}
          <div className="group/card bento-card lg:col-span-11 flex h-[288px] flex-col justify-between overflow-hidden">
            <span aria-hidden="true" className="bento-card-specular" />

            <div className="relative z-10 px-5 pt-5">
              <p className="text-[10px] uppercase tracking-[0.1em] text-ink-muted transition-colors duration-300 group-hover/card:text-ink">
                CORE STACK
              </p>
              <p className="mt-1.5 font-sans text-[20px] leading-[1.375] font-medium tracking-[-0.025em] text-neutral-700 dark:text-neutral-300">
                The stack behind everything I ship
              </p>
            </div>

            {/* 4-row edge-faded marquee with real simple-icons logos */}
            <div
              className="marquee-container relative z-10 space-y-2 overflow-hidden py-1"
              style={{
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
                maskImage:
                  "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
              }}
            >
              {rows.map((row, rIdx) => (
                <div key={rIdx} className={cn(row.dir, "gap-1.5")}>
                  {[...row.items, ...row.items].map((item, idx) => (
                    <span
                      key={`${item.name}-${rIdx}-${idx}`}
                      onMouseEnter={() => playBadgeTick(soundMuted)}
                      className="stack-chip cursor-default"
                    >
                      <TechLogo name={item.name} className="h-3 w-3 shrink-0" />
                      <span>{item.name}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-1.5 px-5 pb-4">
              {(["ALL", "FRONTEND", "BACKEND", "AI", "TOOLS"] as FilterCat[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFilter(cat);
                      playGlassClick(soundMuted);
                    }}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.1em] transition-colors",
                      filter === cat
                        ? "bg-white/15 text-ink dark:text-white shadow-[0_0_0_1px_rgba(255,255,255,0.14)]"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          {/* ===== CARD 3: DELIVERABLES (8/24 cols, 288px tall) ===== */}
          <Link
            href="/projects"
            onMouseEnter={() => {
              setDelivHovered(true);
              playHoverTick(soundMuted);
            }}
            onMouseLeave={() => setDelivHovered(false)}
            onClick={() => playGlassClick(soundMuted)}
            className="group/card bento-card lg:col-span-8 flex h-[288px] flex-col justify-between overflow-hidden"
          >
            <span aria-hidden="true" className="bento-card-specular" />

            <div className="relative z-10 px-5 pt-5">
              <p className="text-[10px] uppercase tracking-[0.1em] text-ink-muted transition-colors duration-300 group-hover/card:text-ink">
                DELIVERABLES
              </p>
              <p className="mt-1.5 font-sans text-[19px] leading-[1.3] font-medium tracking-[-0.025em] text-neutral-700 dark:text-neutral-300">
                Full-stack apps, applied AI, secure & deployed
              </p>
            </div>

            <DeliverablesStack hovered={delivHovered} />

            <div className="absolute bottom-3.5 right-5 z-20">
              <span className="bento-arrow-btn">
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-0.5" />
              </span>
            </div>
          </Link>

          {/* ===== CARD 4: TIMEZONE (8/24 cols, 288px tall) ===== */}
          <div className="group/card bento-card lg:col-span-8 flex h-[288px] flex-col justify-between overflow-hidden">
            <span aria-hidden="true" className="bento-card-specular" />

            <InteractiveGlobe target={zone} />

            <div className="relative z-10 px-5 pt-5">
              <p className="text-[10px] uppercase tracking-[0.1em] text-ink-muted transition-colors duration-300 group-hover/card:text-ink">
                REMOTE, WORLDWIDE
              </p>
              <p className="mt-1.5 font-sans text-[19px] leading-[1.3] font-medium tracking-[-0.025em] text-neutral-700 dark:text-neutral-300">
                Based in India, collaborating globally
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-2 px-5 pb-4">
              <div className="inline-flex rounded-full bg-black/[0.06] p-0.5 dark:bg-white/[0.04] shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
                {(["LOCAL", "US", "UK"] as GlobeTarget[]).map((z) => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => {
                      setZone(z);
                      playGlassClick(soundMuted);
                    }}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.1em] transition-colors",
                      zone === z
                        ? "bg-white/15 text-ink dark:text-white shadow-[0_0_0_1px_rgba(255,255,255,0.14)]"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {ZONES[z].label}
                  </button>
                ))}
              </div>
              <div className="text-right text-[10px] uppercase tracking-[0.1em] text-ink-secondary tabular-nums">
                {activeZone.overlap} · {zoneTime}
              </div>
            </div>
          </div>

          {/* ===== CARD 5: WORKSTATION / TOOLKIT DOCK (8/24 cols, 288px tall) ===== */}
          <Link
            href="/uses"
            onMouseEnter={() => playHoverTick(soundMuted)}
            onClick={() => playGlassClick(soundMuted)}
            className="group/card bento-card lg:col-span-8 flex h-[288px] flex-col justify-between overflow-hidden"
          >
            <span aria-hidden="true" className="bento-card-specular" />

            <div className="relative z-10 px-5 pt-5">
              <p className="text-[10px] uppercase tracking-[0.1em] text-ink-muted transition-colors duration-300 group-hover/card:text-ink">
                WORKSTATION
              </p>
              <p className="mt-1.5 font-sans text-[19px] leading-[1.3] font-medium tracking-[-0.025em] text-neutral-700 dark:text-neutral-300">
                Daily software & dev environment
              </p>
            </div>

            <WorkstationDock muted={soundMuted} />

            <div className="relative z-10 flex items-center justify-between px-5 pb-3.5">
              <span className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                {siteConfig.workstationSpec}
              </span>
              <span className="bento-arrow-btn">
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </ArchitecturalSection>
  );
}
