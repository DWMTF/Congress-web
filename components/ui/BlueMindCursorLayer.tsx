"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

/**
 * Global GPU-accelerated "Blue Mind" cursor layer.
 * Instead of washing out light backgrounds with a hazy color blob,
 * the cursor softly reveals crisp topographic water contours and neural nodes
 * inside a radial spotlight mask, plus clean water-ripple rings on click.
 */
export default function BlueMindCursorLayer() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);

  const springX = useSpring(rawX, { stiffness: 180, damping: 26, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 180, damping: 26, mass: 0.45 });

  const spotlightMask = useMotionTemplate`radial-gradient(240px circle at ${springX}px ${springY}px, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.45) 45%, transparent 78%)`;

  const isExcludedRoute =
    pathname.startsWith("/studio") || pathname.startsWith("/admin");

  useEffect(() => {
    if (prefersReduced || isExcludedRoute) {
      return;
    }

    const mq = window.matchMedia("(pointer: fine)");
    const syncPointerCapability = () => setEnabled(mq.matches);
    syncPointerCapability();
    mq.addEventListener("change", syncPointerCapability);
    return () => mq.removeEventListener("change", syncPointerCapability);
  }, [prefersReduced, isExcludedRoute]);

  useEffect(() => {
    if (!enabled || prefersReduced || isExcludedRoute) return;

    let rippleCounter = 0;

    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    const handleDown = (e: PointerEvent) => {
      const id = ++rippleCounter;
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 850);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("pointerdown", handleDown, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("pointerdown", handleDown);
    };
  }, [enabled, prefersReduced, isExcludedRoute, rawX, rawY]);

  if (!enabled || prefersReduced || isExcludedRoute) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* Crisp topographic water contours & synaptic dots revealed only around cursor */}
      <motion.div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: visible ? 1 : 0,
          maskImage: spotlightMask,
          WebkitMaskImage: spotlightMask,
        }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="blue-mind-contours"
              width="160"
              height="160"
              patternUnits="userSpaceOnUse"
            >
              {/* Flowing contour & wave filaments */}
              <path
                d="M0 40 Q 40 16, 80 40 T 160 40"
                fill="none"
                stroke="#3AAFA9"
                strokeWidth="1"
                strokeOpacity="0.22"
              />
              <path
                d="M0 95 Q 40 71, 80 95 T 160 95"
                fill="none"
                stroke="#0A4D68"
                strokeWidth="0.9"
                strokeOpacity="0.14"
              />
              <path
                d="M0 142 Q 40 118, 80 142 T 160 142"
                fill="none"
                stroke="#3AAFA9"
                strokeWidth="0.85"
                strokeOpacity="0.16"
              />
              {/* Subtle synaptic nodes */}
              <circle cx="40" cy="28" r="1.5" fill="#3AAFA9" fillOpacity="0.32" />
              <circle cx="120" cy="52" r="1.3" fill="#0A4D68" fillOpacity="0.22" />
              <circle cx="80" cy="95" r="1.6" fill="#3AAFA9" fillOpacity="0.28" />
              <circle cx="24" cy="132" r="1.2" fill="#0A4D68" fillOpacity="0.2" />
              <circle cx="136" cy="128" r="1.5" fill="#3AAFA9" fillOpacity="0.25" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#blue-mind-contours)" />
        </svg>
      </motion.div>

      {/* Crisp click water ripples */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ scale: 0.25, opacity: 0.5 }}
            animate={{ scale: 2.4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0.7, 0.3, 1] }}
            style={{
              left: r.x - 32,
              top: r.y - 32,
              width: 64,
              height: 64,
            }}
            className="absolute rounded-full border border-teal/45"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
