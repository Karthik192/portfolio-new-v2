import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArchitecturalSection } from "@/components/frame";

export default function NotFound() {
  return (
    <ArchitecturalSection noBorderTop className="py-24 sm:py-32 bg-dot-matrix">
      <div className="mx-auto max-w-lg text-center space-y-6">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-blue-500">
          Error 404
        </div>
        <h1 className="font-serif text-5xl sm:text-6xl tracking-tight text-ink">
          Page Not <span className="italic text-gradient-blue">Found</span>
        </h1>
        <p className="text-sm text-ink-secondary">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-medium text-white hover:bg-blue-500 transition-colors"
          >
            <span>Back home</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </ArchitecturalSection>
  );
}
