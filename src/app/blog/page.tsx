import React from "react";
import { getPortfolioData } from "@/lib/cms";
import { ArchitecturalSection, Eyebrow, HatchDivider } from "@/components/frame";
import { BlogList } from "@/components/blog-list";

export default async function BlogPage() {
  const { posts } = await getPortfolioData();

  return (
    <>
      <ArchitecturalSection noBorderTop className="py-14 sm:py-20 bg-editorial-paper">
        <Eyebrow label="WRITINGS" dotColor="bg-orange-500" />
        <h1 className="mt-3 font-serif text-5xl sm:text-6xl tracking-tight text-ink">
          Field Notes & <span className="italic text-gradient-magenta">Essays</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-ink-secondary">
          Notes on system design, frontend craft, headless CMS pipelines, and shipping reliable AI products.
        </p>
      </ArchitecturalSection>

      <HatchDivider />

      <ArchitecturalSection className="py-14">
        <BlogList posts={posts} />
      </ArchitecturalSection>
    </>
  );
}
