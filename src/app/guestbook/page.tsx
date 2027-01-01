import React from "react";
import { getPortfolioData } from "@/lib/cms";
import { ArchitecturalSection, Eyebrow, HatchDivider } from "@/components/frame";
import { GuestbookWall } from "@/components/guestbook-wall";

export default async function GuestbookPage() {
  const { guestbook } = await getPortfolioData();

  return (
    <>
      <ArchitecturalSection noBorderTop className="py-14 sm:py-20 bg-editorial-paper">
        <Eyebrow label="GUESTBOOK" dotColor="bg-emerald-500" />
        <h1 className="mt-3 font-serif text-5xl sm:text-6xl tracking-tight text-ink">
          Notes From <span className="italic text-gradient-magenta">Visitors</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-ink-secondary">
          Sign the wall, drop a quick hello, or share what you are building.
        </p>
      </ArchitecturalSection>

      <HatchDivider />

      <ArchitecturalSection className="py-14">
        <GuestbookWall initialEntries={guestbook} />
      </ArchitecturalSection>
    </>
  );
}
