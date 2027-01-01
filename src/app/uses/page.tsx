import React from "react";
import { getPortfolioData } from "@/lib/cms";
import { ArchitecturalSection, Eyebrow, HatchDivider } from "@/components/frame";
import { UsesGrid } from "@/components/uses-grid";

export default async function UsesPage() {
  const { uses } = await getPortfolioData();

  return (
    <>
      <ArchitecturalSection noBorderTop className="py-14 sm:py-20 bg-editorial-paper">
        <Eyebrow label="TOOLKIT" dotColor="bg-orange-500" />
        <h1 className="mt-3 font-serif text-5xl sm:text-6xl tracking-tight text-ink">
          Stack & <span className="italic text-gradient-blue">Workflow</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-ink-secondary">
          Hardware, terminal utilities, and software I rely on every day. Managed dynamically from the CMS.
        </p>
      </ArchitecturalSection>

      <HatchDivider />

      <ArchitecturalSection className="py-14">
        <UsesGrid items={uses} />
      </ArchitecturalSection>
    </>
  );
}
