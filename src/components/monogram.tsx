import React from "react";
import { cn } from "@/lib/utils";

/**
 * Custom editorial "k." monogram inspired by the user's reference mark.
 */
export function KarthikMonogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-6 w-6", className)}
      aria-label="k. monogram"
    >
      {/* Vertical stem with flared serif top and bottom */}
      <path d="M22 14 C27 16 32 16 37 14 C34 26 33 44 33 60 C33 78 34 94 37 104 C32 102 27 102 22 104 C25 94 26 78 26 60 C26 42 25 26 22 14 Z" />
      {/* Upper curved arm */}
      <path d="M32 58 C36 38 48 28 64 28 L64 56 C52 51 41 51 32 58 Z" />
      {/* Lower sweeping leg */}
      <path d="M32 61 C42 54 55 54 62 66 C66 74 67 90 73 104 L46 104 C41 93 38 76 32 61 Z" />
      {/* Signature period dot */}
      <circle cx="88" cy="88" r="16" />
    </svg>
  );
}
