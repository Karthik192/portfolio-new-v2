import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { getPostBySlug } from "@/lib/cms";
import { ArchitecturalSection } from "@/components/frame";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <ArchitecturalSection noBorderTop className="py-14 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to all posts</span>
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
          <span>{post.publishedAt}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
          {post.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-rule bg-surface px-2.5 py-0.5 text-[10px]"
            >
              {t}
            </span>
          ))}
        </div>

        <h1 className="mt-4 font-serif text-4xl sm:text-5xl leading-[1.08] tracking-tight text-ink">
          {post.title}
        </h1>

        <p className="mt-4 text-base sm:text-lg text-ink-secondary">
          {post.excerpt}
        </p>

        <div className="mt-10 space-y-6 border-t border-rule pt-8 text-base leading-relaxed text-ink-secondary">
          {post.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </ArchitecturalSection>
  );
}
