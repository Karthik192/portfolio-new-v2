import React from "react";
import { getPortfolioData } from "@/lib/cms";
import { HeroSection } from "@/components/home/hero-section";
import { BentoGridSection } from "@/components/home/bento-grid-section";
import { CuratedWorkSection } from "@/components/home/curated-work-section";
import { AboutWritingsExplore } from "@/components/home/about-writings-explore";
import { HatchDivider } from "@/components/frame";

export default async function HomePage() {
  const data = await getPortfolioData();

  return (
    <>
      <HeroSection siteConfig={data.siteConfig} />
      <HatchDivider />
      <BentoGridSection
        siteConfig={data.siteConfig}
        techStack={data.techStack}
      />
      <HatchDivider />
      <CuratedWorkSection projects={data.projects} />
      <AboutWritingsExplore
        siteConfig={data.siteConfig}
        posts={data.posts}
        guestbook={data.guestbook}
      />
    </>
  );
}
