"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  FileText,
  FolderGit2,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { PortfolioData } from "@/lib/cms/types";
import { useTheme } from "./theme-provider";
import { cn } from "@/lib/utils";

type Tab = "All" | "Posts" | "Projects" | "Pages";

const PAGES = [
  { title: "Home", href: "/", subtitle: "Overview & interactive bento" },
  { title: "About", href: "/about", subtitle: "Story, interests & experience" },
  { title: "Projects", href: "/projects", subtitle: "Case studies & open source" },
  { title: "Blog", href: "/blog", subtitle: "Engineering notes & essays" },
  { title: "Uses", href: "/uses", subtitle: "Hardware, CLI & software stack" },
  { title: "Guestbook", href: "/guestbook", subtitle: "Leave a note on the wall" },
  { title: "Bucket List", href: "/bucket-list", subtitle: "Milestones & goals" },
  { title: "Links", href: "/links", subtitle: "Socials & resume" },
  { title: "Contact", href: "/contact", subtitle: "Start a conversation" },
];

export function CommandPalette({
  open,
  onClose,
  data,
}: {
  open: boolean;
  onClose: () => void;
  data: PortfolioData;
}) {
  const router = useRouter();
  const { resolvedTheme, toggleTheme, soundMuted, setSoundMuted } = useTheme();
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<Tab>("All");

  useEffect(() => {
    if (!open) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const q = query.trim().toLowerCase();

  const filteredProjects = useMemo(
    () =>
      data.projects.filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.techStack.some((t) => t.toLowerCase().includes(q))
      ),
    [data.projects, q]
  );

  const filteredPosts = useMemo(
    () =>
      data.posts.filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      ),
    [data.posts, q]
  );

  const filteredPages = useMemo(
    () =>
      PAGES.filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q)
      ),
    [q]
  );

  if (!open) return null;

  const navigate = (href: string) => {
    onClose();
    setQuery("");
    router.push(href);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-hidden overscroll-none bg-black/60 px-4 pt-16 sm:pt-24 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-rule-strong bg-surface shadow-2xl">
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-rule px-4 py-3.5">
          <Search className="h-4 w-4 text-ink-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, articles, pages..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-ink-muted hover:bg-subtle hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 border-b border-rule px-4 py-2">
          {(["All", "Posts", "Projects", "Pages"] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                tab === t
                  ? "bg-ink text-canvas"
                  : "text-ink-secondary hover:bg-subtle hover:text-ink"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[380px] overflow-y-auto overscroll-contain p-3 space-y-4">
          {(tab === "All" || tab === "Projects") && filteredProjects.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Projects
              </div>
              <div className="space-y-1">
                {filteredProjects.map((project) => (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={() => navigate(`/projects/${project.slug}`)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-subtle"
                  >
                    <div className="flex items-center gap-3">
                      <FolderGit2 className="h-4 w-4 text-blue-500" />
                      <div>
                        <div className="text-sm font-medium text-ink">
                          {project.title}
                        </div>
                        <div className="text-xs text-ink-muted line-clamp-1">
                          {project.tagline}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-ink-muted" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {(tab === "All" || tab === "Posts") && filteredPosts.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Writings
              </div>
              <div className="space-y-1">
                {filteredPosts.map((post) => (
                  <button
                    key={post.slug}
                    type="button"
                    onClick={() => navigate(`/blog/${post.slug}`)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-subtle"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-violet-500" />
                      <div>
                        <div className="text-sm font-medium text-ink">
                          {post.title}
                        </div>
                        <div className="text-xs text-ink-muted">
                          {post.publishedAt} · {post.readTime}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-ink-muted" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {(tab === "All" || tab === "Pages") && filteredPages.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Pages
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {filteredPages.map((page) => (
                  <button
                    key={page.href}
                    type="button"
                    onClick={() => navigate(page.href)}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-left transition-colors hover:bg-subtle"
                  >
                    <div>
                      <div className="text-sm font-medium text-ink">
                        {page.title}
                      </div>
                      <div className="text-[11px] text-ink-muted">
                        {page.subtitle}
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-ink-muted" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Utility Footer */}
        <div className="flex items-center justify-between border-t border-rule bg-elevated px-4 py-2.5 text-xs text-ink-secondary">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 hover:bg-subtle hover:text-ink"
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
              <span>Toggle theme</span>
            </button>
            <button
              type="button"
              onClick={() => setSoundMuted(!soundMuted)}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 hover:bg-subtle hover:text-ink"
            >
              {soundMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
              <span>{soundMuted ? "Unmute sounds" : "Mute sounds"}</span>
            </button>
          </div>
          <span className="font-mono text-[10px] text-ink-muted">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
