"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, Laptop, Moon, Sun } from "lucide-react";
import { CmsProvider, SiteConfig } from "@/lib/cms/types";
import { ArchitecturalSection } from "./frame";
import { ThemeMode, useTheme } from "./theme-provider";
import { cn } from "@/lib/utils";

export function Footer({
  siteConfig,
  provider,
}: {
  siteConfig: SiteConfig;
  provider: CmsProvider;
}) {
  const { theme, setTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("—");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const target = new Date(
        utcMs + siteConfig.timezoneOffsetMinutes * 60000
      );
      setLocalTime(
        target.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, [siteConfig.timezoneOffsetMinutes]);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer className="w-full">
      <ArchitecturalSection className="pt-14 pb-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-12">
          {/* Link Columns */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              Work
            </div>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <Link href="/projects" className="hover:text-ink transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-ink transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ink transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/uses" className="hover:text-ink transition-colors">
                  Uses
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              Site
            </div>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <Link href="/guestbook" className="hover:text-ink transition-colors">
                  Guestbook
                </Link>
              </li>
              <li>
                <Link href="/bucket-list" className="hover:text-ink transition-colors">
                  Bucket List
                </Link>
              </li>
              <li>
                <Link href="/links" className="hover:text-ink transition-colors">
                  Links
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ink transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              Social
            </div>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <a
                  href={siteConfig.socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ink transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ink transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              {siteConfig.socialLinks.x && (
                <li>
                  <a
                    href={siteConfig.socialLinks.x}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-ink transition-colors"
                  >
                    X (Twitter)
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Right Metadata Block */}
          <div className="col-span-2 md:col-span-6 flex flex-col md:items-end justify-between gap-6">
            <div className="space-y-4 md:text-right">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  Local Time
                </div>
                <div className="mt-1 text-sm font-medium text-ink">
                  {localTime} {siteConfig.timezoneShort} · {siteConfig.cityLabel}
                </div>
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  Email
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="mt-1 inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-3.5 py-1.5 text-sm text-ink transition-colors hover:border-rule-strong"
                >
                  <span>{siteConfig.email}</span>
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-ink-muted" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Utility Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-rule pt-6 text-xs text-ink-muted">
          <div className="flex flex-wrap items-center gap-3">
            <span>© {new Date().getFullYear()} {siteConfig.name}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-surface px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              CMS: {provider}
            </span>
          </div>

          {/* 3-way Theme Switcher */}
          <div className="inline-flex items-center rounded-full border border-rule bg-surface p-1">
            {(
              [
                { id: "light", label: "Light", icon: Sun },
                { id: "system", label: "System", icon: Laptop },
                { id: "dark", label: "Dark", icon: Moon },
              ] as { id: ThemeMode; label: string; icon: React.ElementType }[]
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTheme(id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                  theme === id
                    ? "bg-subtle text-ink"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                <Icon className="h-3 w-3" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div className="mt-10 overflow-hidden select-none text-center pb-2">
          <div className="font-serif text-[clamp(3.2rem,11vw,8.5rem)] leading-[1.04] tracking-tight text-ink/[0.07]">
            {siteConfig.name}
          </div>
        </div>
      </ArchitecturalSection>
    </footer>
  );
}
