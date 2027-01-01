"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Compass,
  Flag,
  Link2,
  MessageSquare,
  Search,
  Volume2,
  VolumeX,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SiteConfig } from "@/lib/cms/types";
import { KarthikMonogram } from "./monogram";
import { useTheme } from "./theme-provider";
import { playGlassClick, playHoverTick, playIslandExpand } from "@/lib/sounds";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/projects" },
  { label: "Blog", href: "/blog" },
];

const MORE_ITEMS = [
  {
    label: "Guestbook",
    href: "/guestbook",
    desc: "Notes from visitors",
    icon: MessageSquare,
    badgeGradient: "from-emerald-500 to-teal-600",
    previewGradient: "from-emerald-500/25 via-teal-500/15 to-cyan-500/20",
    previewCaption: "Sign the wall & say hello",
  },
  {
    label: "Roadmap",
    href: "/bucket-list",
    desc: "Milestones & goals",
    icon: Flag,
    badgeGradient: "from-blue-500 to-indigo-600",
    previewGradient: "from-blue-500/25 via-indigo-500/15 to-violet-500/20",
    previewCaption: "Tracking builds, research & goals",
  },
  {
    label: "Uses",
    href: "/uses",
    desc: "Stack, tools & workflow",
    icon: Wrench,
    badgeGradient: "from-orange-500 to-amber-600",
    previewGradient: "from-orange-500/25 via-amber-500/15 to-rose-500/20",
    previewCaption: "Dev tools, AI stack & infra",
  },
  {
    label: "Links",
    href: "/links",
    desc: "All profiles & resume",
    icon: Link2,
    badgeGradient: "from-violet-500 to-fuchsia-600",
    previewGradient: "from-violet-500/25 via-fuchsia-500/15 to-pink-500/20",
    previewCaption: "GitHub, LinkedIn & resume hub",
  },
  {
    label: "Explore",
    href: "/projects",
    desc: "Selected case studies",
    icon: Compass,
    badgeGradient: "from-sky-500 to-blue-600",
    previewGradient: "from-sky-500/25 via-blue-500/15 to-indigo-500/20",
    previewCaption: "Full-stack & GenAI deployments",
  },
];

const SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 30,
  mass: 0.78,
};

export function Navbar({
  siteConfig,
  onOpenCommand,
}: {
  siteConfig: SiteConfig;
  onOpenCommand: () => void;
}) {
  const pathname = usePathname();
  const { soundMuted, setSoundMuted } = useTheme();
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const [hoveredMoreIdx, setHoveredMoreIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  };

  const handleMoreEnter = () => {
    clearTimers();
    openTimerRef.current = setTimeout(() => {
      if (!moreOpen) {
        setMoreOpen(true);
        playIslandExpand(true, soundMuted);
      }
    }, 120);
  };

  const handleNavLeave = () => {
    clearTimers();
    setHoveredNav(null);
    closeTimerRef.current = setTimeout(() => {
      if (moreOpen) {
        setMoreOpen(false);
        playIslandExpand(false, soundMuted);
      }
    }, 140);
  };

  useEffect(() => {
    setMoreOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const activePreview = MORE_ITEMS[hoveredMoreIdx] ?? MORE_ITEMS[0];
  const ActiveIcon = activePreview.icon;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full pointer-events-none pt-3 sm:pt-4">
      <div className="relative mx-auto flex max-w-[1344px] items-start justify-between px-4 sm:px-8">
        {/* Top-left subtle monogram mark */}
        <Link
          href="/"
          aria-label="Home"
          onMouseEnter={() => playHoverTick(soundMuted)}
          onClick={() => playGlassClick(soundMuted)}
          className="pointer-events-auto mt-1 flex h-9 w-9 items-center justify-center rounded-full text-ink/70 transition-colors hover:text-ink"
        >
          <KarthikMonogram className="h-5 w-5" />
        </Link>

        {/* Desktop: Center Morphing Glass Pill (expands smoothly on More hover) */}
        <div
          className="pointer-events-auto relative hidden md:flex items-start justify-center"
          onMouseLeave={handleNavLeave}
        >
          <motion.nav
            initial={false}
            animate={{ width: moreOpen ? 600 : 478 }}
            transition={SPRING}
            aria-label="Primary"
            className={cn(
              "glass-pill overflow-hidden rounded-[22px]",
              moreOpen && "glass-pill-expanded"
            )}
          >
            {/* Top Row (44px) — centered so links stay locked in place while pill expands */}
            <div className="flex h-[44px] items-center justify-center px-1">
              <ul className="flex items-center">
                {NAV_LINKS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  const isHighlighted =
                    hoveredNav === item.href || (!hoveredNav && isActive);

                  return (
                    <li key={item.href} className="relative">
                      <Link
                        href={item.href}
                        onMouseEnter={() => {
                          clearTimers();
                          setHoveredNav(item.href);
                          if (moreOpen) {
                            setMoreOpen(false);
                            playIslandExpand(false, soundMuted);
                          }
                          playHoverTick(soundMuted);
                        }}
                        onClick={() => playGlassClick(soundMuted)}
                        className={cn(
                          "relative z-10 flex h-[36px] items-center px-4 text-[13.5px] font-medium transition-colors whitespace-nowrap",
                          isActive || hoveredNav === item.href
                            ? "text-ink"
                            : "text-ink-secondary hover:text-ink"
                        )}
                      >
                        {isHighlighted && (
                          <motion.span
                            layoutId="nav-active-pill"
                            transition={SPRING}
                            className="glass-active-pill absolute inset-0 -z-10 rounded-full"
                          />
                        )}
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}

                {/* More (expands pill on hover) */}
                <li className="relative">
                  <button
                    type="button"
                    onMouseEnter={() => {
                      setHoveredNav("more");
                      handleMoreEnter();
                      playHoverTick(soundMuted);
                    }}
                    onClick={() => {
                      clearTimers();
                      const next = !moreOpen;
                      setMoreOpen(next);
                      playIslandExpand(next, soundMuted);
                    }}
                    className={cn(
                      "relative z-10 flex h-[36px] items-center gap-1 px-4 text-[13.5px] font-medium transition-colors whitespace-nowrap",
                      moreOpen || hoveredNav === "more"
                        ? "text-ink"
                        : "text-ink-secondary hover:text-ink"
                    )}
                  >
                    {(hoveredNav === "more" || moreOpen) && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={SPRING}
                        className="glass-active-pill absolute inset-0 -z-10 rounded-full"
                      />
                    )}
                    <span>More</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        moreOpen && "rotate-180"
                      )}
                    />
                  </button>
                </li>
              </ul>

              {/* Luminous Glass CTA Pill */}
              <Link
                href="/contact"
                onMouseEnter={() => {
                  clearTimers();
                  setHoveredNav(null);
                  playHoverTick(soundMuted);
                }}
                onClick={() => playGlassClick(soundMuted)}
                className="glass-cta-pill ml-1.5 flex h-[36px] items-center rounded-full px-4 text-[13.5px] font-medium tracking-[-0.025em] whitespace-nowrap transition-transform active:scale-95"
              >
                Get in touch
              </Link>
            </div>

            {/* Hover-Expanded 2-Column Panel pivoting from More */}
            <AnimatePresence initial={false}>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0, scale: 0.98 }}
                  animate={{ opacity: 1, height: "auto", scale: 1 }}
                  exit={{ opacity: 0, height: 0, scale: 0.98 }}
                  transition={SPRING}
                  style={{ transformOrigin: "62% 0%" }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-rule/70 p-2.5">
                    <div className="grid grid-cols-[minmax(0,1fr)_17rem] gap-3">
                      {/* Left 5-item list */}
                      <div className="space-y-0.5">
                        {MORE_ITEMS.map((item, idx) => {
                          const Icon = item.icon;
                          const active = hoveredMoreIdx === idx;
                          return (
                            <Link
                              key={item.label}
                              href={item.href}
                              onMouseEnter={() => {
                                setHoveredMoreIdx(idx);
                                playHoverTick(soundMuted);
                              }}
                              onClick={() => {
                                playGlassClick(soundMuted);
                                setMoreOpen(false);
                              }}
                              className={cn(
                                "relative flex h-[44px] items-center gap-3 rounded-[10px] px-2.5 transition-colors duration-150",
                                active && "bg-black/[0.06] dark:bg-white/[0.09]"
                              )}
                            >
                              <span
                                className={cn(
                                  "relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-sm",
                                  item.badgeGradient
                                )}
                              >
                                <Icon className="h-3.5 w-3.5" />
                              </span>
                              <div className="relative z-10 min-w-0 leading-tight">
                                <div className="text-[13.5px] font-medium text-ink">
                                  {item.label}
                                </div>
                                <div className="truncate text-[11px] text-ink-muted">
                                  {item.desc}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      {/* Right dynamic preview card */}
                      <div
                        className={cn(
                          "flex flex-col justify-between rounded-xl border border-rule bg-gradient-to-br p-4 transition-colors duration-300",
                          activePreview.previewGradient
                        )}
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/15 text-ink dark:bg-white/15 dark:text-white backdrop-blur-sm">
                          <ActiveIcon className="h-5 w-5" />
                        </div>
                        <div className="space-y-1">
                          <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                            {siteConfig.name}
                          </div>
                          <div className="font-serif text-2xl leading-none text-ink">
                            {activePreview.label}
                          </div>
                          <p className="text-xs text-ink-secondary">
                            {activePreview.previewCaption}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Search Bar inside expanded panel */}
                    <button
                      type="button"
                      onClick={() => {
                        playGlassClick(soundMuted);
                        setMoreOpen(false);
                        onOpenCommand();
                      }}
                      className="mt-2.5 flex h-[36px] w-full items-center justify-between rounded-xl border-t border-rule px-3 text-[12.5px] text-ink-secondary transition-colors hover:bg-black/5 hover:text-ink dark:hover:bg-white/5"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Search className="h-3.5 w-3.5" />
                        <span>Search posts, projects and pages</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-ink-muted">
                        <kbd className="rounded border border-rule-strong px-1.5 py-0.5">
                          Ctrl
                        </kbd>
                        <kbd className="rounded border border-rule-strong px-1.5 py-0.5">
                          K
                        </kbd>
                      </span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.nav>

          {/* Standalone Search Glass Circle (wrapped so .glass-pill position:relative doesn't override absolute) */}
          <div className="absolute left-full top-1 ml-3.5">
            <button
              type="button"
              onMouseEnter={() => playHoverTick(soundMuted)}
              onClick={() => {
                playGlassClick(soundMuted);
                onOpenCommand();
              }}
              aria-label="Open command palette (Ctrl+K)"
              className={cn(
                "glass-pill flex h-9 w-9 items-center justify-center rounded-full text-ink/80 transition-all duration-200 hover:scale-105 hover:text-ink",
                moreOpen ? "pointer-events-none opacity-0 scale-75" : "opacity-100 scale-100"
              )}
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile Compact Glass Pill */}
        <div className="pointer-events-auto relative flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const next = !mobileMenuOpen;
              setMobileMenuOpen(next);
              playIslandExpand(next, soundMuted);
            }}
            className="glass-pill flex h-[44px] items-center justify-between gap-4 rounded-full px-4 text-sm font-medium text-ink"
          >
            <span>{siteConfig.name}</span>
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform",
                mobileMenuOpen && "rotate-180"
              )}
            />
          </button>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={SPRING}
                className="glass-pill glass-pill-expanded absolute right-0 top-[54px] w-56 rounded-2xl p-2"
              >
                {[...NAV_LINKS, ...MORE_ITEMS.slice(0, 4), { label: "Contact", href: "/contact" }].map(
                  (link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => {
                        playGlassClick(soundMuted);
                        setMobileMenuOpen(false);
                      }}
                      className="block rounded-xl px-3 py-2 text-sm text-ink-secondary hover:bg-black/5 hover:text-ink dark:hover:bg-white/10"
                    >
                      {link.label}
                    </Link>
                  )
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right subtle sound toggle */}
        <button
          type="button"
          onClick={() => {
            const next = !soundMuted;
            setSoundMuted(next);
            if (!next) playGlassClick(false);
          }}
          aria-label={soundMuted ? "Unmute UI sounds" : "Mute UI sounds"}
          className="pointer-events-auto mt-1 hidden sm:flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:text-ink"
        >
          {soundMuted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4 text-blue-500" />
          )}
        </button>
      </div>
    </header>
  );
}
