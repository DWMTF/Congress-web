"use client";

import { cn } from "@/lib/utils";

interface WaveDividerProps {
  className?: string;
  fillClassName?: string;
}

/**
 * Layered animated river-wave & mountain-contour divider separating
 * deep-ocean headers from paper content sections.
 */
export default function WaveDivider({
  className,
  fillClassName = "fill-paper",
}: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -bottom-px left-0 right-0 z-20 overflow-hidden leading-none",
        className
      )}
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="relative block h-12 w-[108%] -ml-[4%] sm:h-16 md:h-20"
      >
        <path
          d="M0,48 C240,95 480,10 720,56 C960,102 1200,24 1440,58 L1440,110 L0,110 Z"
          className="animate-wave-slower fill-teal/20"
        />
        <path
          d="M0,66 C300,22 540,98 840,52 C1100,12 1280,76 1440,52 L1440,110 L0,110 Z"
          className="animate-wave-slow fill-paper/40"
        />
        <path
          d="M0,78 C280,44 560,104 860,68 C1120,38 1300,88 1440,70 L1440,110 L0,110 Z"
          className={fillClassName}
        />
      </svg>
    </div>
  );
}
