"use client";

import { useRef } from "react";
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

export function MotionAppProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Blur-to-crisp scroll reveal with gentle upward glide.
 */
export function MotionReveal({
  children,
  className,
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-driven SVG wave & neural thread that draws itself smoothly
 * as the reader moves through a section.
 */
export function ScrollDrawWave({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 35%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
  });

  const pathLength = useTransform(smoothProgress, [0, 1], [0.05, 1]);
  const glowOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.25, 0.9, 0.5]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none mx-auto max-w-4xl py-4", className)}
    >
      <svg viewBox="0 0 800 64" className="h-10 w-full overflow-visible">
        <defs>
          <linearGradient id="blueMindWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0A4D68" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#3AAFA9" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Ghost track */}
        <path
          d="M 10 32 C 120 6, 220 58, 340 32 S 560 6, 680 32 S 750 44, 790 32"
          fill="none"
          stroke="rgba(10, 77, 104, 0.08)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Animated drawn river-synapse line */}
        <motion.path
          d="M 10 32 C 120 6, 220 58, 340 32 S 560 6, 680 32 S 750 44, 790 32"
          fill="none"
          stroke="url(#blueMindWaveGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ pathLength, opacity: glowOpacity }}
        />

        {/* Center neural water pulse */}
        <motion.circle
          cx="400"
          cy="32"
          r="4.5"
          fill="#3AAFA9"
          style={{ opacity: glowOpacity }}
        />
      </svg>
    </div>
  );
}
