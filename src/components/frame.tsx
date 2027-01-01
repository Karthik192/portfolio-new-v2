import React from "react";
import { cn } from "@/lib/utils";

/**
 * Centered architectural frame with 1px vertical rules and optional corner crosshair ticks.
 */
export function ArchitecturalSection({
  children,
  className,
  id,
  noBorderTop = false,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  noBorderTop?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full",
        !noBorderTop && "border-t border-rule",
        className
      )}
    >
      <div className="relative mx-auto max-w-[1344px] border-x border-rule px-5 sm:px-8 lg:px-10">
        {/* Corner crosshair ticks */}
        {!noBorderTop && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[4px] -left-[4px] h-[7px] w-[7px] border border-rule-strong bg-canvas"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[4px] -right-[4px] h-[7px] w-[7px] border border-rule-strong bg-canvas"
            />
          </>
        )}
        {children}
      </div>
    </section>
  );
}

/**
 * Diagonal-striped spacer band between major sections.
 */
export function HatchDivider({ height = "h-8 sm:h-11" }: { height?: string }) {
  return (
    <div className="w-full border-t border-rule">
      <div
        className={cn(
          "relative mx-auto max-w-[1344px] border-x border-rule bg-hatch",
          height
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[4px] -left-[4px] h-[7px] w-[7px] border border-rule-strong bg-canvas"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[4px] -right-[4px] h-[7px] w-[7px] border border-rule-strong bg-canvas"
        />
      </div>
    </div>
  );
}

export function Eyebrow({
  label,
  dotColor = "bg-blue-500",
  className,
}: {
  label: string;
  dotColor?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted",
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-[1px]", dotColor)} />
      <span>{label}</span>
    </div>
  );
}
