import React from "react";
import { getPortfolioData } from "@/lib/cms";
import { ArchitecturalSection, Eyebrow, HatchDivider } from "@/components/frame";
import { ContactForm } from "@/components/contact-form";

export default async function ContactPage() {
  const { siteConfig } = await getPortfolioData();

  return (
    <>
      <ArchitecturalSection noBorderTop className="py-14 sm:py-20 bg-editorial-paper">
        <Eyebrow label="GET IN TOUCH" dotColor="bg-rose-500" />
        <h1 className="mt-3 font-serif text-5xl sm:text-6xl tracking-tight text-ink">
          Tell me what you&apos;re <span className="italic text-gradient-blue">building</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-ink-secondary">
          Open to freelance product engagements, technical advisory, and senior full-stack / AI engineering roles.
        </p>
      </ArchitecturalSection>

      <HatchDivider />

      <ArchitecturalSection className="py-14">
        <ContactForm siteConfig={siteConfig} />
      </ArchitecturalSection>
    </>
  );
}
