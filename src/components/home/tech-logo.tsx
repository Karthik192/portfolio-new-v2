"use client";

import React from "react";
import {
  siAngular,
  siAnthropic,
  siClaude,
  siCloudflare,
  siDavinciresolve,
  siDocker,
  siFastapi,
  siFramer,
  siGit,
  siGithub,
  siGithubactions,
  siGooglegemini,
  siHuggingface,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siRedis,
  siSanity,
  siSnyk,
  siSpringboot,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  siVercel,
} from "simple-icons";
import { Database, ShieldCheck, Sparkles, Workflow } from "lucide-react";

interface SimpleIconDef {
  path: string;
  hex: string;
}

const ICON_MAP: Record<string, SimpleIconDef> = {
  React: siReact,
  TypeScript: siTypescript,
  Angular: siAngular,
  "Tailwind CSS": siTailwindcss,
  "Next.js": siNextdotjs,
  "Framer Motion": siFramer,
  "Node.js": siNodedotjs,
  "Spring Boot": siSpringboot,
  "Prisma ORM": siPrisma,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  MySQL: siMysql,
  Redis: siRedis,
  FastAPI: siFastapi,
  Python: siPython,
  TensorFlow: siTensorflow,
  HuggingFace: siHuggingface,
  "Gemini API": siGooglegemini,
  "Claude Code": siClaude,
  Anthropic: siAnthropic,
  "DaVinci Resolve": siDavinciresolve,
  Docker: siDocker,
  Nginx: siNginx,
  Git: siGit,
  GitHub: siGithub,
  "GitHub Actions": siGithubactions,
  Snyk: siSnyk,
  "Sanity CMS": siSanity,
  Vercel: siVercel,
  Cloudflare: siCloudflare,
  Linux: siLinux,
};

// Dark/black brand hexes that need light tint in dark mode for crisp legibility
const DARK_HEXES = new Set([
  "000000",
  "0D0E12",
  "101010",
  "111827",
  "0F172A",
  "233A51",
  "2D3748",
  "181717",
  "20232A",
  "1A202C",
]);

export function TechLogo({
  name,
  className = "h-3 w-3 shrink-0",
}: {
  name: string;
  className?: string;
}) {
  if (name === "After Effects") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#00005B" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fill="#9999FF"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="-0.5"
        >
          Ae
        </text>
      </svg>
    );
  }
  if (name === "Premiere Pro") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#00005B" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fill="#EA77FF"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="-0.5"
        >
          Pr
        </text>
      </svg>
    );
  }

  if (name === "DaVinci Resolve") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect width="24" height="24" rx="5.2" fill="#18202C" />
        <rect
          x="0.7"
          y="0.7"
          width="22.6"
          height="22.6"
          rx="4.6"
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="0.9"
        />
        {/* Exact official DaVinci Resolve blades from simple-icons */}
        {/* Top blade (Blue) */}
        <path
          fill="#38BDF8"
          d="M11.961 4.353c-1.976.089-3.204 1.658-3.214 3.29.019 1.443 1.635 3.481 2.884 4.53.12.099.154.109.33.18.062.025.198-.047.327-.135.36-.245.993-.947 1.648-1.738a7.67 7.67 0 0 0 1.031-1.683c.409-.89.261-1.599.235-1.888a3.983 3.983 0 0 0-.99-1.692 3.36 3.36 0 0 0-2.251-.864z"
        />
        {/* Bottom-right blade (Red / Coral) */}
        <path
          fill="#FB7185"
          d="M16.133 12.275a10.185 10.185 0 0 0-3.244.61c-.15.058-.26.1-.374.17-.057.036-.11.135-.105.292.017.433.29 1.278.624 2.27.384 1.135 1.066 2.27 1.844 2.74a3.23 3.23 0 0 0 2.53.342c.832-.243 1.595-.868 1.962-1.546.986-1.818.19-3.548-1.121-4.417-.447-.296-1.133-.445-1.89-.46-.074 0-.15-.002-.226-.001z"
        />
        {/* Bottom-left blade (Green) */}
        <path
          fill="#4ADE80"
          d="M7.701 12.313a6.201 6.201 0 0 0-.752.047c-.596.078-.932.273-1.29.51a3.177 3.177 0 0 0-1.365 1.979c-.075.552-.086 1.053.033 1.507.433 1.389 1.326 2.222 2.847 2.452.636.028 1.37-.063 1.99-.45 1.269-.782 2.08-3.17 2.412-4.742.053-.176.035-.357-.013-.42-.005-.067-.044-.113-.19-.183-.398-.192-1.32-.417-2.375-.6a7.68 7.68 0 0 0-1.297-.1z"
        />
      </svg>
    );
  }

  const icon = ICON_MAP[name];
  if (icon) {
    const isDarkBrand = DARK_HEXES.has(icon.hex.toUpperCase());
    return (
      <svg
        viewBox="0 0 24 24"
        fill={isDarkBrand ? "currentColor" : `#${icon.hex}`}
        className={className}
        aria-hidden="true"
      >
        <path d={icon.path} />
      </svg>
    );
  }

  // Fallback crisp icons for brands without a simple-icons entry
  const lower = name.toLowerCase();
  if (lower.includes("playwright")) {
    return <Workflow className={`${className} text-emerald-400`} />;
  }
  if (lower.includes("semgrep")) {
    return <ShieldCheck className={`${className} text-teal-400`} />;
  }
  if (lower.includes("sql")) {
    return <Database className={`${className} text-sky-400`} />;
  }
  if (lower.includes("rag") || lower.includes("faiss") || lower.includes("llm")) {
    return <Sparkles className={`${className} text-violet-400`} />;
  }
  return <Sparkles className={`${className} text-blue-400`} />;
}
