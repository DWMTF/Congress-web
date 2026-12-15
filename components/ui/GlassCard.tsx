"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({
  className,
  children,
  onLight = true,
  tone,
  interactive = true,
}: {
  className?: string;
  children: React.ReactNode;
  /** true = subtle deep-tint glass for use on white; false = frosted glass for use on imagery/dark. */
  onLight?: boolean;
  /** Explicit surface tone: "light", "glass" (translucent over dark), or "deep" (rich ocean gradient). */
  tone?: "light" | "glass" | "deep";
  /** Enables cursor-tracking Blue Mind border spotlight and subtle hover lift. */
  interactive?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const resolvedTone = tone ?? (onLight ? "light" : "glass");
  const isLightSurface = resolvedTone === "light";

  const surfaceClass =
    resolvedTone === "deep"
      ? "glass-deep"
      : resolvedTone === "glass"
        ? "glass"
        : "glass-on-white";

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() =>
        interactive && setSpot((prev) => ({ ...prev, active: false }))
      }
      className={cn(
        surfaceClass,
        "group relative overflow-hidden rounded-[2rem] transition-all duration-300",
        interactive &&
          "hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal/[0.08]",
        className
      )}
    >
      {/* Crisp pointer-tracked gradient border glow (clean on both light and dark surfaces) */}
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[2rem] transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            padding: "1.5px",
            background: isLightSurface
              ? `radial-gradient(240px circle at ${spot.x}px ${spot.y}px, rgba(58, 175, 169, 0.65), rgba(10, 77, 104, 0.25) 55%, transparent 80%)`
              : `radial-gradient(260px circle at ${spot.x}px ${spot.y}px, rgba(125, 211, 252, 0.75), rgba(58, 175, 169, 0.35) 55%, transparent 80%)`,
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
      )}

      {/* Subtle inner glass sheen */}
      {interactive && !isLightSurface && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(300px circle at ${spot.x}px ${spot.y}px, rgba(125, 211, 252, 0.16), rgba(58, 175, 169, 0.08) 45%, transparent 72%)`,
          }}
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
