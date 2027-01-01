"use client";

import React, { useEffect, useRef, useState } from "react";
import { TechLogo } from "./tech-logo";
import { playDockTick } from "@/lib/sounds";
import { cn } from "@/lib/utils";

const DOCK_APPS = [
  { name: "After Effects", tech: "After Effects" },
  { name: "Premiere Pro", tech: "Premiere Pro" },
  { name: "DaVinci Resolve", tech: "DaVinci Resolve" },
  { name: "Claude Code", tech: "Claude Code" },
  { name: "React", tech: "React" },
  { name: "Docker", tech: "Docker" },
  { name: "Gemini", tech: "Gemini API" },
  { name: "Git", tech: "Git" },
];

const BASE_SIZE = 44;
const MAX_GROW = 20; // Peak 64px
const MAG_RADIUS = 120; // px influence radius

/**
 * Silky 120fps macOS-style cosine-wave magnification dock.
 * Runs via requestAnimationFrame with exponential smoothing directly on DOM refs (zero per-frame React re-renders).
 */
export function WorkstationDock({ muted }: { muted: boolean }) {
  const trayRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pointerXRef = useRef<number | null>(null);
  const sizesRef = useRef<number[]>(DOCK_APPS.map(() => BASE_SIZE));
  const lastActiveRef = useRef<number>(0);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const px = pointerXRef.current;

      for (let i = 0; i < DOCK_APPS.length; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        let target = BASE_SIZE;
        if (px !== null) {
          const rect = el.getBoundingClientRect();
          const center = rect.left + rect.width / 2;
          const dist = Math.abs(px - center);
          if (dist < MAG_RADIUS) {
            const wave = (Math.cos((dist / MAG_RADIUS) * Math.PI) + 1) / 2;
            target = BASE_SIZE + wave * MAX_GROW;
          }
        }

        // Smooth exponential lerp for silky macOS taskbar physics
        const prev = sizesRef.current[i];
        const next = prev + (target - prev) * 0.19;
        sizesRef.current[i] = Math.abs(next - target) < 0.08 ? target : next;

        const pxSize = `${sizesRef.current[i].toFixed(2)}px`;
        el.style.width = pxSize;
        el.style.height = pxSize;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerXRef.current = e.clientX;
    if (!isHovering) setIsHovering(true);

    // Find closest icon for tooltip + subtle sound cue
    let closestIdx = 0;
    let minDist = Infinity;
    for (let i = 0; i < DOCK_APPS.length; i++) {
      const el = itemRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const d = Math.abs(e.clientX - (rect.left + rect.width / 2));
      if (d < minDist) {
        minDist = d;
        closestIdx = i;
      }
    }

    if (closestIdx !== lastActiveRef.current) {
      lastActiveRef.current = closestIdx;
      setActiveIdx(closestIdx);
      playDockTick(muted);
    }
  };

  const handlePointerLeave = () => {
    pointerXRef.current = null;
    setIsHovering(false);
    lastActiveRef.current = 0;
    setActiveIdx(0);
  };

  return (
    <div
      className="relative z-10 mt-0 pt-14 ml-5 flex items-end"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, #000 0%, #000 84%, transparent 100%)",
        maskImage:
          "linear-gradient(to right, #000 0%, #000 84%, transparent 100%)",
      }}
    >
      <div
        ref={trayRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="glass-pill flex h-[62px] w-[580px] items-end gap-3 rounded-2xl px-3 pb-2"
      >
        {DOCK_APPS.map((app, idx) => {
          const isActive = activeIdx === idx;
          return (
            <div
              key={app.name}
              className="relative flex flex-col items-center shrink-0"
            >
              {/* Floating glass tooltip pill */}
              <div
                className={cn(
                  "pointer-events-none absolute bottom-full mb-3 flex flex-col items-center transition-all duration-200 ease-out",
                  isActive
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-1 scale-95"
                )}
              >
                <span className="whitespace-nowrap rounded-full bg-[#1e1e21f5] px-3 py-1 text-[11px] font-medium text-white/95 shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_8px_18px_rgba(0,0,0,0.5)]">
                  {app.name}
                </span>
                <span className="-mt-1 h-2 w-2 rotate-45 bg-[#1e1e21f5]" />
              </div>

              {/* Original brand icon floating cleanly with no background box */}
              <div
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                style={{ width: BASE_SIZE, height: BASE_SIZE }}
                className="flex shrink-0 items-center justify-center drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] will-change-[width,height]"
              >
                <TechLogo name={app.tech} className="h-[80%] w-[80%]" />
              </div>

              <span
                aria-hidden="true"
                className={cn(
                  "absolute -bottom-[5px] h-[3px] w-[3px] rounded-full transition-opacity duration-200",
                  isActive && (isHovering || idx === 0)
                    ? "bg-white/80 opacity-100"
                    : "bg-white/35 opacity-55"
                )}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
