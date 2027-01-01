"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PortfolioData } from "@/lib/cms/types";
import { Navbar } from "./navbar";
import { CommandPalette } from "./command-palette";
import { Footer } from "./footer";

export function SiteShell({
  data,
  children,
}: {
  data: PortfolioData;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isStudio = pathname.startsWith("/studio");
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    if (isStudio) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isStudio]);

  if (isStudio) {
    return <div className="min-h-screen w-full">{children}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar
        siteConfig={data.siteConfig}
        onOpenCommand={() => setCommandOpen(true)}
      />
      <main className="flex-1 pt-16">{children}</main>
      <Footer siteConfig={data.siteConfig} provider={data.provider} />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        data={data}
      />
    </div>
  );
}
