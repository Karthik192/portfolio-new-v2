"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BlogPost } from "@/lib/cms/types";
import { cn } from "@/lib/utils";

export function BlogList({ posts }: { posts: BlogPost[] }) {
  const [selectedTag, setSelectedTag] = useState("All Posts");

  const allTags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return ["All Posts", ...Array.from(set)];
  }, [posts]);

  const filtered =
    selectedTag === "All Posts"
      ? posts
      : posts.filter((p) => p.tags.includes(selectedTag));

  const featured = filtered.find((p) => p.featured) ?? filtered[0];
  const rest = filtered.filter((p) => p.slug !== featured?.slug);

  if (posts.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-rule-strong bg-surface/60 p-12 text-center space-y-2">
        <div className="font-serif text-3xl text-ink">No articles published yet</div>
        <p className="text-sm text-ink-secondary">
          Engineering notes and essays will appear here once published.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Tag Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setSelectedTag(tag)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
              selectedTag === tag
                ? "bg-ink text-canvas"
                : "border border-rule bg-surface text-ink-secondary hover:text-ink"
            )}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Featured Card */}
      {featured && (
        <Link
          href={`/blog/${featured.slug}`}
          className="group grid grid-cols-1 gap-6 overflow-hidden rounded-3xl border border-rule bg-surface p-6 transition-colors hover:border-rule-strong md:grid-cols-12 md:items-center"
        >
          <div
            className={cn(
              "md:col-span-5 flex h-48 flex-col justify-between rounded-2xl border border-rule bg-gradient-to-br p-5",
              featured.accentGradient
            )}
          >
            <span className="w-fit rounded-full bg-black/30 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
              Featured
            </span>
            <span className="font-mono text-xs text-white/75">
              {featured.tags.join(" · ")}
            </span>
          </div>

          <div className="md:col-span-7 space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
              <span>{featured.publishedAt}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {featured.readTime}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink group-hover:text-blue-500 transition-colors">
              {featured.title}
            </h2>
            <p className="text-sm text-ink-secondary">{featured.excerpt}</p>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
              <span>Read article</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      )}

      {/* Latest Articles */}
      {rest.length > 0 && (
        <div className="space-y-4">
          <div className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
            Latest articles
          </div>
          <div className="divide-y divide-rule rounded-3xl border border-rule bg-surface">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 transition-colors hover:bg-elevated"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    <span>{post.publishedAt}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                    <span>·</span>
                    <span>{post.tags[0]}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-ink group-hover:text-blue-500 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary line-clamp-1">
                    {post.excerpt}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
