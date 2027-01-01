"use client";

import React, { useMemo } from "react";
import DottedMap from "dotted-map";
import { useTheme } from "@/components/theme-provider";

export type GlobeTarget = "LOCAL" | "US" | "UK";

const PINS: Record<
  GlobeTarget,
  { lat: number; lng: number; label: string; color: string; glow: string }
> = {
  LOCAL: {
    lat: 17.385,
    lng: 78.4867,
    label: "HYDERABAD",
    color: "#3b82f6",
    glow: "rgba(59,130,246,0.5)",
  },
  US: {
    lat: 40.7128,
    lng: -74.006,
    label: "NEW YORK",
    color: "#f59e0b",
    glow: "rgba(245,158,11,0.5)",
  },
  UK: {
    lat: 51.5074,
    lng: -0.1278,
    label: "LONDON",
    color: "#a78bfa",
    glow: "rgba(167,139,250,0.5)",
  },
};

export function InteractiveGlobe({ target }: { target: GlobeTarget }) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const { svgPoints, viewBox, pins } = useMemo(() => {
    const map = new DottedMap({ height: 68, grid: "diagonal" });
    const points = map.getPoints();

    let maxX = 0;
    let maxY = 0;
    for (const p of points) {
      if (p.x > maxX) maxX = p.x;
      if (p.y > maxY) maxY = p.y;
    }

    const mappedPins = (Object.keys(PINS) as GlobeTarget[]).map((key) => {
      const p = PINS[key];
      const pos = map.getPin({ lat: p.lat, lng: p.lng });
      return { key, x: pos?.x ?? 0, y: pos?.y ?? 0, ...p };
    });

    return {
      svgPoints: points,
      viewBox: `0 0 ${maxX + 2} ${maxY + 2}`,
      pins: mappedPins,
    };
  }, []);

  return (
    <>
      {/* Full-bleed edge-to-edge dotted world map positioned behind header and above controls */}
      <div
        className="pointer-events-none absolute bottom-[40px] right-[-8%] w-[116%]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, #000 18%, #000 88%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, #000 18%, #000 88%, transparent 100%)",
        }}
      >
        <svg
          viewBox={viewBox}
          className="h-[184px] w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-label="Dotted world map showing Hyderabad, London, and New York"
        >
          {svgPoints.map((pt, i) => (
            <circle
              key={i}
              cx={pt.x}
              cy={pt.y}
              r={0.38}
              fill={isDark ? "rgba(255,255,255,0.28)" : "rgba(17,17,20,0.22)"}
            />
          ))}

          {/* Amber glowing accent dot representing Australia / Asia overlap */}
          <circle cx={116} cy={46} r={1.8} fill="rgba(245,158,11,0.35)" />
          <circle cx={116} cy={46} r={0.95} fill="#fbbf24" />

          {pins.map((pin) => {
            const isActive = pin.key === target;
            return (
              <g key={pin.key}>
                {isActive && (
                  <>
                    <circle
                      cx={pin.x}
                      cy={pin.y}
                      r={2.8}
                      fill={pin.glow}
                      className="animate-ping"
                      style={{
                        transformOrigin: `${pin.x}px ${pin.y}px`,
                        animationDuration: "2.4s",
                      }}
                    />
                    <circle
                      cx={pin.x}
                      cy={pin.y}
                      r={2.1}
                      fill="none"
                      stroke={pin.color}
                      strokeOpacity="0.45"
                      strokeWidth="0.4"
                    />
                  </>
                )}
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={isActive ? 1.15 : 0.7}
                  fill={pin.color}
                  opacity={isActive ? 1 : 0.6}
                />
                {isActive && (
                  <text
                    x={pin.x + 2.2}
                    y={pin.y + 0.9}
                    fill={isDark ? "rgba(255,255,255,0.82)" : "#111114"}
                    fontSize="3.3"
                    fontFamily="var(--font-sans), sans-serif"
                    letterSpacing="0.35"
                    fontWeight="500"
                  >
                    {pin.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Top gradient scrim so card heading stays razor crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-surface via-surface/70 to-transparent dark:from-[#131316] dark:via-[#131316]/75 dark:to-transparent"
      />
    </>
  );
}
