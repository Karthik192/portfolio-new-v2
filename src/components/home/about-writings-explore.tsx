"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  PenLine,
  RotateCw,
  Wand2,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/social-icons";
import {
  BlogPost,
  GuestbookEntry,
  SiteConfig,
} from "@/lib/cms/types";
import { ArchitecturalSection, Eyebrow, HatchDivider } from "@/components/frame";
import { KarthikMonogram } from "@/components/monogram";
import { cn } from "@/lib/utils";

export function AboutWritingsExplore({
  siteConfig,
  posts,
  guestbook,
}: {
  siteConfig: SiteConfig;
  posts: BlogPost[];
  guestbook: GuestbookEntry[];
}) {
  const [badgeFlipped, setBadgeFlipped] = useState(false);
  const [wandSpark, setWandSpark] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  return (
    <>
      <HatchDivider />

      {/* BACKGROUND */}
      <ArchitecturalSection className="py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <Eyebrow label="BACKGROUND" dotColor="bg-violet-500" />
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] tracking-tight text-ink">
              {siteConfig.role} building{" "}
              <span className="italic text-gradient-blue">product &amp; AI</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-ink-secondary">
              {siteConfig.aboutBio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={siteConfig.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-surface text-ink-secondary hover:border-rule-strong hover:text-ink transition-colors"
                aria-label="GitHub"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-surface text-ink-secondary hover:border-rule-strong hover:text-ink transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              {siteConfig.socialLinks.x && (
                <a
                  href={siteConfig.socialLinks.x}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-surface text-ink-secondary hover:border-rule-strong hover:text-ink transition-colors"
                  aria-label="X"
                >
                  <XIcon className="h-4 w-4" />
                </a>
              )}

              <Link
                href="/about"
                className="ml-2 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-blue-500 transition-colors"
              >
                <span>Work experience</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Upgraded Physical VIP Builder Lanyard Pass */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-start overflow-hidden rounded-3xl border border-rule bg-surface bg-dot-matrix px-6 pt-0 pb-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            {/* Ambient subtle corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_58%,rgba(59,130,246,0.12),transparent_70%)]"
            />

            {/* Top controls row */}
            <div className="relative z-20 flex w-full items-center justify-between pt-5 text-xs text-ink-muted">
              <button
                type="button"
                onClick={() => {
                  setWandSpark(true);
                  setBadgeFlipped((f) => !f);
                  setTimeout(() => setWandSpark(false), 600);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-elevated/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-secondary backdrop-blur-sm transition-colors hover:border-rule-strong hover:text-ink"
              >
                <Wand2
                  className={cn(
                    "h-3.5 w-3.5 transition-transform",
                    wandSpark && "-rotate-45 text-blue-500"
                  )}
                />
                <span>flip pass</span>
              </button>
              <span className="font-mono text-[10px] uppercase tracking-wider">
                tap to inspect
              </span>
            </div>

            {/* Woven Fabric Lanyard Strap descending seamlessly */}
            <div className="relative z-10 -mt-5 flex flex-col items-center pointer-events-none select-none">
              <div className="relative flex h-20 w-10 flex-col items-center justify-center gap-2 overflow-hidden border-x border-white/10 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-800 shadow-[0_6px_16px_rgba(0,0,0,0.45)]">
                {/* Stitched seams */}
                <span className="pointer-events-none absolute inset-y-0 left-1 w-px border-l border-dashed border-white/15" />
                <span className="pointer-events-none absolute inset-y-0 right-1 w-px border-r border-dashed border-white/15" />
                <span className="font-mono text-[7px] uppercase tracking-[0.28em] text-white/45 -rotate-90 whitespace-nowrap">
                  KARTHIK · k.
                </span>
              </div>

              {/* Brushed Metal Swivel Clasp */}
              <div className="h-2.5 w-11 rounded-sm border border-zinc-400/40 bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-700 shadow-md" />
              <div className="h-3.5 w-5 rounded-b-full border-x-2 border-b-2 border-zinc-400/75 bg-transparent shadow-sm" />
              <div className="-mt-1 h-4 w-3 rounded-full border border-zinc-300/60 bg-gradient-to-b from-zinc-200 to-zinc-600 shadow-md" />
            </div>

            {/* 3D Interactive Tilt + Flip Pass */}
            <div
              className="relative z-10 -mt-2 perspective-1000"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                setTilt({ x, y });
              }}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            >
              <button
                type="button"
                onClick={() => setBadgeFlipped((f) => !f)}
                style={{
                  transform: `rotateX(${(-tilt.y * 8).toFixed(2)}deg) rotateY(${(tilt.x * 10).toFixed(2)}deg)`,
                }}
                className="group relative h-[304px] w-[224px] cursor-pointer transition-transform duration-200 ease-out focus:outline-none"
                aria-label="Flip builder ID pass"
              >
                <div
                  className={cn(
                    "preserve-3d relative h-full w-full transition-transform duration-700 ease-out",
                    badgeFlipped && "rotate-y-180"
                  )}
                >
                  {/* ===== FRONT FACE (Matte Obsidian VIP Pass) ===== */}
                  <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[20px] border border-white/15 bg-gradient-to-b from-[#1a1a22] via-[#101014] to-[#0b0b0e] p-5 text-left text-white shadow-[0_28px_60px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.22)]">
                    {/* Holographic diagonal light sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,transparent_22%,rgba(110,158,255,0.12)_45%,rgba(167,139,250,0.1)_52%,transparent_72%)] transition-opacity duration-500 opacity-75 group-hover:opacity-100"
                    />

                    {/* Subtle dot grain */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(255,255,255,0.18)_0.7px,transparent_0.7px)] bg-[length:12px_12px]"
                    />

                    {/* Punched oblong lanyard slot */}
                    <div className="relative z-10 flex w-full justify-center -mt-1.5 mb-2">
                      <div className="h-2.5 w-11 rounded-full border border-white/15 bg-canvas shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)]" />
                    </div>

                    {/* Header row */}
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-sm">
                        <KarthikMonogram className="h-6 w-6 text-white" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[8.5px] uppercase tracking-widest text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Active
                      </span>
                    </div>

                    {/* Center Identity */}
                    <div className="relative z-10 my-auto pt-4 space-y-1">
                      <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-blue-400">
                        Builder Pass · 2027
                      </div>
                      <div className="font-serif text-[36px] leading-[1.04] tracking-tight text-white">
                        {siteConfig.name}
                      </div>
                      <div className="text-xs font-medium text-white/70">
                        {siteConfig.role}
                      </div>
                      <div className="pt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">
                        GMR Group · {siteConfig.cityLabel}
                      </div>
                    </div>

                    {/* Bottom barcode + serial */}
                    <div className="relative z-10 border-t border-white/10 pt-3 flex items-end justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex h-4 items-stretch gap-[2px] opacity-65">
                          {[2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 2, 3, 1, 2].map((w, i) => (
                            <span
                              key={i}
                              style={{ width: `${w}px` }}
                              className="bg-white/80 rounded-[0.5px]"
                            />
                          ))}
                        </div>
                        <div className="font-mono text-[8px] tracking-[0.18em] text-white/40">
                          HYD · 0192 · K
                        </div>
                      </div>
                      <RotateCw className="h-3.5 w-3.5 text-white/45 transition-transform duration-300 group-hover:rotate-90 group-hover:text-white/80" />
                    </div>
                  </div>

                  {/* ===== BACK FACE (Frosted Pearl Pass) ===== */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[20px] border border-black/10 bg-gradient-to-b from-white via-zinc-50 to-zinc-100 p-5 text-left text-zinc-900 shadow-[0_28px_60px_-16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,1)]">
                    {/* Punched oblong slot */}
                    <div className="flex w-full justify-center -mt-1.5 mb-2">
                      <div className="h-2.5 w-11 rounded-full border border-black/15 bg-zinc-900/90 shadow-inner" />
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg">
                        <KarthikMonogram className="h-7 w-7" />
                      </div>
                      <span className="font-mono text-[8.5px] uppercase tracking-widest text-zinc-400">
                        tap to hide
                      </span>
                    </div>

                    <div className="min-w-0 my-auto space-y-2.5 pt-3">
                      <div>
                        <div className="font-serif text-3xl leading-none text-zinc-900">
                          {siteConfig.name}
                        </div>
                        <div className="mt-1 text-xs text-zinc-600">
                          {siteConfig.role}
                        </div>
                      </div>

                      <div className="space-y-1.5 border-t border-black/10 pt-3">
                        <div className="font-mono text-[8.5px] uppercase tracking-widest text-zinc-400">
                          Direct Contact
                        </div>
                        <div className="break-all font-mono text-[9.5px] leading-snug text-blue-600 font-medium">
                          {siteConfig.email}
                        </div>
                        <div className="font-mono text-[9px] text-zinc-500">
                          github.com/Karthik192
                        </div>
                        <div className="font-mono text-[9px] text-zinc-500">
                          linkedin.com/in/karthik192
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-black/10 pt-2.5 font-mono text-[8px] uppercase tracking-widest text-zinc-400">
                      <span>{siteConfig.cityLabel} · IST</span>
                      <span>VERIFIED</span>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </ArchitecturalSection>

      <HatchDivider />

      {/* ENGINEERING JOURNAL */}
      <ArchitecturalSection className="py-14 sm:py-20">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Eyebrow label="NOTES & ESSAYS" dotColor="bg-orange-500" />
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl leading-[1.08] tracking-tight text-ink">
              Engineering{" "}
              <span className="italic text-gradient-magenta">journal</span>
            </h2>
          </div>
          {posts.length > 0 && (
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary hover:text-ink transition-colors"
            >
              <span>Read all posts</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {posts.slice(0, 2).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-rule bg-surface p-5 sm:p-6 transition-colors hover:border-rule-strong"
              >
                <div>
                  <div
                    className={cn(
                      "relative mb-5 flex h-44 flex-col justify-between overflow-hidden rounded-2xl border border-rule bg-gradient-to-br p-5",
                      post.accentGradient
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-white/20 bg-black/30 px-2.5 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
                        {post.tags[0] ?? "Engineering"}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/30 px-2.5 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-ink/70 dark:text-white/75">
                      {`// ${post.slug}.mdx`}
                    </div>
                  </div>

                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    {post.publishedAt} · {post.readTime}
                  </div>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl leading-snug text-ink group-hover:text-blue-500 transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-secondary line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-end">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule-strong bg-elevated text-ink transition-transform group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-3xl border border-dashed border-rule-strong bg-surface/60 p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-rule bg-elevated text-ink-muted">
                <PenLine className="h-5 w-5" />
              </div>
              <div>
                <div className="font-serif text-2xl text-ink">
                  Essays coming soon
                </div>
                <p className="text-sm text-ink-secondary">
                  Notes on full-stack architecture, enterprise security, and applied AI will be published here.
                </p>
              </div>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-rule-strong bg-elevated px-4 py-2 text-xs font-medium text-ink hover:bg-subtle transition-colors"
            >
              <span>Visit journal</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </ArchitecturalSection>

      <HatchDivider />

      {/* MORE TO EXPLORE */}
      <ArchitecturalSection className="py-14 sm:py-20">
        <div className="mb-10">
          <Eyebrow label="DIRECTORY" dotColor="bg-emerald-500" />
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl leading-[1.08] tracking-tight text-ink">
            More to{" "}
            <span className="italic text-gradient-magenta">explore</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Link
            href="/uses"
            className="group flex flex-col justify-between rounded-3xl border border-rule bg-surface p-6 transition-colors hover:border-rule-strong"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                USES
              </div>
              <h3 className="mt-1 font-serif text-2xl text-ink">Toolkit</h3>
              <p className="mt-1 text-xs text-ink-secondary">
                Languages, dev tools &amp; setup
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-rule pt-4">
              <span className="font-mono text-[10px] text-ink-muted">
                {siteConfig.workstationSpec}
              </span>
              <ArrowRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" />
            </div>
          </Link>

          <Link
            href="/about"
            className="group flex flex-col justify-between rounded-3xl border border-rule bg-surface p-6 transition-colors hover:border-rule-strong"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                ABOUT
              </div>
              <h3 className="mt-1 font-serif text-2xl text-ink">Experience</h3>
              <p className="mt-1 text-xs text-ink-secondary">
                Roles, research &amp; education
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-rule pt-4">
              <span className="font-mono text-[10px] text-ink-muted">
                TIMELINE &amp; BIO
              </span>
              <ArrowRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" />
            </div>
          </Link>

          <Link
            href="/guestbook"
            className="group flex flex-col justify-between rounded-3xl border border-rule bg-surface p-6 transition-colors hover:border-rule-strong"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                GUESTBOOK
              </div>
              <h3 className="mt-1 font-serif text-2xl text-ink">Guestbook</h3>
              <p className="mt-1 text-xs text-ink-secondary">
                Sign the wall, leave a note
              </p>
            </div>

            {guestbook.length > 0 ? (
              <div className="my-4 flex gap-2 overflow-hidden">
                {guestbook.slice(0, 2).map((g) => (
                  <div
                    key={g.id}
                    className={cn(
                      "flex-1 rounded-xl border p-2.5 text-[10px] text-zinc-800 dark:text-zinc-100",
                      g.accent
                    )}
                  >
                    <div className="font-medium truncate">{g.author}</div>
                    <div className="opacity-75 line-clamp-2">{g.message}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="my-4 rounded-xl border border-dashed border-rule bg-elevated/60 p-3 text-[11px] text-ink-muted">
                Be the first to pin a note on the wall.
              </div>
            )}

            <div className="flex items-center justify-between border-t border-rule pt-4">
              <span className="font-mono text-[10px] text-ink-muted">
                {guestbook.length > 0
                  ? `${guestbook.length} NOTES PINNED`
                  : "OPEN WALL"}
              </span>
              <ArrowRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" />
            </div>
          </Link>
        </div>
      </ArchitecturalSection>

      <HatchDivider />

      {/* BOTTOM DOT-MATRIX CTA */}
      <ArchitecturalSection className="py-16 sm:py-24 bg-dot-matrix">
        <div className="relative mx-auto max-w-2xl text-center space-y-6">
          <div className="mx-auto relative inline-flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-rule-strong bg-surface text-ink shadow-xl">
              <KarthikMonogram className="h-9 w-9" />
            </div>
            <span className="ml-3 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-emerald-500">
              {siteConfig.availabilityStatus}
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-tight text-ink">
            {siteConfig.ctaHeadline}
          </h2>

          <p className="mx-auto max-w-lg text-sm sm:text-base text-ink-secondary">
            {siteConfig.ctaSubtext}
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
            >
              <span>Get in touch</span>
            </Link>
            <Link
              href="/contact"
              aria-label="Contact"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-rule-strong bg-surface text-ink transition-transform hover:scale-105"
            >
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </ArchitecturalSection>
    </>
  );
}
