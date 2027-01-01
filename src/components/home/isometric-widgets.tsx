"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const PIPELINE_NODES = [
  { code: "01", title: "Ingest", sub: "NewsAPI · Docs" },
  { code: "02", title: "Embed", sub: "FAISS · BERT" },
  { code: "03", title: "Reason", sub: "Claude · Gemini" },
  { code: "04", title: "Harden", sub: "SAST · VAPT" },
];

const HIGHLIGHTS = [
  { value: "IEEE", label: "ICSSIT 2023 Paper" },
  { value: "~3 hrs/wk", label: "Saved via Playwright" },
  { value: "#1486", label: "CodeVita Global" },
];

/**
 * Clean, machined AI & Enterprise Delivery Pipeline card widget.
 */
export function ProductionPipelineWidget({ hovered }: { hovered: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[94px] flex flex-col justify-between px-5 pb-14">
      {/* Subtle ambient blue glow */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute right-6 top-0 h-32 w-72 rounded-full bg-blue-500/15 blur-3xl transition-opacity duration-500",
          hovered ? "opacity-100" : "opacity-55"
        )}
      />

      {/* Sleek recessed 4-stage pipeline console */}
      <div className="relative rounded-2xl border border-black/10 bg-black/[0.03] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] dark:border-white/[0.08] dark:bg-[#0d0d11]/85 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_28px_-14px_rgba(0,0,0,0.8)]">
        <div className="mb-2.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500/90 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-muted">
              Enterprise Delivery Pipeline
            </span>
          </div>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-blue-500 dark:text-blue-400">
            {hovered ? "RUNNING" : "READY"}
          </span>
        </div>

        <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-2">
          {/* Connecting pulse rail behind nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute left-8 right-8 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-blue-500/20 via-blue-400/55 to-emerald-400/35"
          />

          {PIPELINE_NODES.map((node, idx) => (
            <div
              key={node.code}
              className={cn(
                "relative z-10 rounded-xl border px-3 py-2 transition-all duration-300",
                hovered
                  ? "border-blue-400/40 bg-surface dark:bg-[#171821] shadow-[0_0_18px_-8px_rgba(59,130,246,0.65)]"
                  : "border-black/10 bg-white/80 dark:border-white/[0.08] dark:bg-[#131318]"
              )}
              style={{
                transitionDelay: `${idx * 45}ms`,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-blue-500 dark:text-blue-400">
                  {node.code}
                </span>
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-colors duration-300",
                    hovered ? "bg-blue-400" : "bg-ink-muted/35"
                  )}
                />
              </div>
              <div className="mt-1 text-xs font-medium text-ink">
                {node.title}
              </div>
              <div className="truncate font-mono text-[9.5px] text-ink-muted">
                {node.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compact Resume Highlight Metrics */}
      <div className="mt-2.5 flex flex-wrap items-center gap-6 px-1">
        {HIGHLIGHTS.map((m) => (
          <div key={m.label} className="flex items-baseline gap-2">
            <span className="font-sans text-sm font-semibold tracking-tight text-ink tabular-nums">
              {m.value}
            </span>
            <span className="text-[10px] uppercase tracking-[0.08em] text-ink-muted">
              {m.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const CALLOUTS = [
  { label: "DOCKER & SSL", y: 205, side: "right" as const, layerIdx: 4 },
  { label: "SECURITY & TESTS", y: 280, side: "right" as const, layerIdx: 3 },
  { label: "APPLIED AI & APIS", y: 342, side: "left" as const, layerIdx: 2 },
  { label: "TYPED END TO END", y: 416, side: "left" as const, layerIdx: 1 },
  { label: "FULL-STACK CORE", y: 486, side: "right" as const, layerIdx: 0 },
];

const LAYER_CONFIG = [
  // Bottom -> Top (0..4)
  { restY: 54, openY: 112, restScale: 1.0, openScale: 0.72, glow: false, label: "01" },
  { restY: 36, openY: 56, restScale: 1.0, openScale: 0.72, glow: false, label: "02" },
  { restY: 16, openY: -8, restScale: 1.0, openScale: 0.78, glow: true, label: "03" },
  { restY: -2, openY: -62, restScale: 1.0, openScale: 0.9, glow: false, label: "04" },
  { restY: -18, openY: -116, restScale: 1.0, openScale: 0.9, glow: true, label: "05" },
];

const SPRING = { type: "spring" as const, stiffness: 130, damping: 20 };

/**
 * Exact mimic of the sculpted stacked isometric chip at rest:
 * - Collapsed at rest: chunky rounded dark graphite chip with glowing blue seam ring and `k.` monogram.
 * - Opens/separates vertically on card hover to reveal all 5 layers + horizontal leader lines & callouts!
 */
export function DeliverablesStack({ hovered }: { hovered: boolean }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  return (
    <div
      className="relative flex-1 w-full overflow-hidden"
      style={{ perspective: "1200px" }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const tx = (e.clientX - rect.left) / rect.width - 0.5;
        const ty = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ x: tx, y: ty });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      {/* Ambient blue radial glow under the chip */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-500 bg-[radial-gradient(ellipse_55%_45%_at_50%_62%,rgba(59,130,246,0.28),transparent_72%)]",
          hovered ? "opacity-100" : "opacity-55"
        )}
      />

      <motion.div
        animate={{
          rotateX: hovered ? 4 - tilt.y * 5 : 0,
          rotateY: hovered ? tilt.x * 5 : 0,
          scale: hovered ? 0.92 : 1.08,
        }}
        transition={SPRING}
        className="relative h-full w-full"
        style={{ transformOrigin: "50% 60%" }}
      >
        <svg
          viewBox="80 120 840 500"
          className="h-full w-full overflow-visible"
          aria-label="Interactive exploded architecture stack"
        >
          <defs>
            <linearGradient id="waferTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#26262e" />
              <stop offset="100%" stopColor="#141418" />
            </linearGradient>
            <linearGradient id="waferSide" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0f0f13" />
              <stop offset="50%" stopColor="#1e1e26" />
              <stop offset="100%" stopColor="#0a0a0d" />
            </linearGradient>
            <linearGradient id="blueSeam" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="50%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <filter id="chipGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="10" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Diagonal subtle construction lines on the card floor */}
          <g stroke="rgba(255,255,255,0.06)" strokeWidth="1.2">
            <line x1="190" y1="535" x2="810" y2="270" />
            <line x1="210" y1="275" x2="790" y2="520" />
          </g>

          {/* 5 stacked rounded isometric layers */}
          {LAYER_CONFIG.map((cfg, idx) => {
            const isTop = idx === 4;
            const isBlueSeam = idx === 2;
            const ty = hovered ? cfg.openY : cfg.restY;
            const sc = hovered ? cfg.openScale : cfg.restScale;

            return (
              <motion.g
                key={idx}
                initial={false}
                animate={{
                  y: ty,
                  scale: sc,
                }}
                transition={{
                  ...SPRING,
                  delay: Math.abs(idx - 2) * 0.035,
                }}
                style={{ transformOrigin: "500px 380px" }}
              >
                {/* Wafer side lip (rounded chamfer) */}
                <path
                  d="M322 396 L468 470 Q500 486 532 470 L678 396 L678 424 L532 498 Q500 514 468 498 L322 424 Z"
                  fill="url(#waferSide)"
                  stroke={isBlueSeam ? "#3b82f6" : "rgba(255,255,255,0.12)"}
                  strokeWidth={isBlueSeam ? 2.5 : 1.2}
                />

                {/* Glowing electric blue seam ring on middle layer */}
                {isBlueSeam && (
                  <path
                    d="M322 406 L468 480 Q500 496 532 480 L678 406"
                    fill="none"
                    stroke="url(#blueSeam)"
                    strokeWidth="5"
                    filter="url(#chipGlow)"
                    opacity={hovered ? 1 : 0.92}
                  />
                )}

                {/* Wafer top rounded diamond */}
                <path
                  d="M468 308 Q500 292 532 308 L678 382 Q702 394 678 406 L532 480 Q500 496 468 480 L322 406 Q298 394 322 382 Z"
                  fill="url(#waferTop)"
                  stroke={
                    isTop && hovered
                      ? "rgba(96,165,250,0.8)"
                      : isBlueSeam
                        ? "rgba(96,165,250,0.6)"
                        : "rgba(255,255,255,0.14)"
                  }
                  strokeWidth="1.5"
                />

                {/* Inner recessed bezel trace on top cap */}
                {isTop && (
                  <>
                    <path
                      d="M476 326 Q500 314 524 326 L636 383 Q654 392 636 401 L524 458 Q500 470 476 458 L364 401 Q346 392 364 383 Z"
                      fill="none"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M482 346 Q500 337 518 346 L594 384 Q608 391 594 398 L518 436 Q500 445 482 436 L406 398 Q392 391 406 384 Z"
                      fill="#101014"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1.4"
                    />

                    {/* Custom `k.` monogram physically mapped onto the isometric top face */}
                    <g
                      transform="translate(500, 392) scale(1, 0.56) rotate(-45) translate(-60, -60)"
                      fill={hovered ? "#60a5fa" : "#8ab4ff"}
                      filter="url(#chipGlow)"
                    >
                      <path d="M22 14 C27 16 32 16 37 14 C34 26 33 44 33 60 C33 78 34 94 37 104 C32 102 27 102 22 104 C25 94 26 78 26 60 C26 42 25 26 22 14 Z" />
                      <path d="M32 58 C36 38 48 28 64 28 L64 56 C52 51 41 51 32 58 Z" />
                      <path d="M32 61 C42 54 55 54 62 66 C66 74 67 90 73 104 L46 104 C41 93 38 76 32 61 Z" />
                      <circle cx="88" cy="88" r="16" />
                    </g>
                  </>
                )}
              </motion.g>
            );
          })}

          {/* Horizontal hairline leader lines (fade in smoothly when hovered/expanded) */}
          {CALLOUTS.map((c) => {
            const isLeft = c.side === "left";
            const xStart = isLeft ? 345 : 655;
            const xEnd = isLeft ? 235 : 765;
            return (
              <motion.g
                key={c.label}
                initial={false}
                animate={{ opacity: hovered ? 1 : 0 }}
                transition={{ duration: 0.28, delay: hovered ? 0.12 : 0 }}
              >
                <line
                  x1={xStart}
                  y1={c.y}
                  x2={xEnd}
                  y2={c.y}
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.5"
                />
                <circle
                  cx={xStart}
                  cy={c.y}
                  r="4"
                  fill="#60a5fa"
                />
                <text
                  x={isLeft ? xEnd - 14 : xEnd + 14}
                  y={c.y + 5}
                  textAnchor={isLeft ? "end" : "start"}
                  fill="rgba(255,255,255,0.85)"
                  fontSize="19"
                  fontFamily="var(--font-sans), sans-serif"
                  fontWeight="500"
                  letterSpacing="0.8"
                >
                  {c.label}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </motion.div>
    </div>
  );
}
