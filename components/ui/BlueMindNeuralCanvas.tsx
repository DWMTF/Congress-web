"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
}

interface BlueMindNeuralCanvasProps {
  className?: string;
  density?: number;
}

/**
 * Interactive "Blue Mind" synaptic & water-molecule particle field.
 * Nodes gently drift like calm water and illuminate glowing cyan-teal
 * neural filaments when approached by the cursor pointer.
 */
export default function BlueMindNeuralCanvas({
  className = "",
  density = 46,
}: BlueMindNeuralCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const nodes: NodePoint[] = [];

    const initNodes = () => {
      nodes.length = 0;
      const areaFactor = Math.max(0.65, Math.min(1.4, (width * height) / (1280 * 720)));
      const count = Math.round(density * areaFactor);

      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.38,
          vy: (Math.random() - 0.5) * 0.38,
          radius: 1.4 + Math.random() * 1.8,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    resize();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (inside) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationId);
      } else if (isVisible) {
        animationId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !document.hidden) {
          cancelAnimationFrame(animationId);
          animationId = requestAnimationFrame(draw);
        } else {
          cancelAnimationFrame(animationId);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    let tick = 0;

    function draw() {
      if (!ctx || !isVisible || document.hidden) return;
      tick += 0.015;

      ctx.clearRect(0, 0, width, height);

      // Cursor radial glow directly inside the neural canvas
      if (pointer.active) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          210
        );
        glow.addColorStop(0, "rgba(56, 189, 248, 0.22)");
        glow.addColorStop(0.45, "rgba(58, 175, 169, 0.11)");
        glow.addColorStop(1, "rgba(10, 77, 104, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      const maxLinkDist = 145;
      const pointerRadius = 210;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        // Gentle organic water-like drift
        node.x += node.vx + Math.sin(tick + node.phase) * 0.08;
        node.y += node.vy + Math.cos(tick + node.phase) * 0.08;

        if (node.x < -10) node.x = width + 10;
        if (node.x > width + 10) node.x = -10;
        if (node.y < -10) node.y = height + 10;
        if (node.y > height + 10) node.y = -10;

        let boost = 0;
        if (pointer.active) {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointerRadius && dist > 1) {
            boost = 1 - dist / pointerRadius;
            // Subtle magnetic synaptic pull toward pointer
            node.x += (dx / dist) * boost * 0.35;
            node.y += (dy / dist) * boost * 0.35;

            // Connect node directly to cursor synapse
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(125, 211, 252, ${boost * 0.42})`;
            ctx.lineWidth = 0.8 + boost * 0.9;
            ctx.stroke();
          }
        }

        // Draw node connections
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = other.x - node.x;
          const dy = other.y - node.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxLinkDist) {
            const alpha = (1 - dist / maxLinkDist) * (0.16 + boost * 0.34);
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle =
              boost > 0.2
                ? `rgba(125, 211, 252, ${alpha})`
                : `rgba(58, 175, 169, ${alpha})`;
            ctx.lineWidth = 0.75 + boost * 0.6;
            ctx.stroke();
          }
        }

        // Draw node dot
        const pulse = 0.55 + 0.45 * Math.sin(tick * 1.4 + node.phase);
        const r = node.radius + boost * 1.5;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle =
          boost > 0.15
            ? `rgba(186, 230, 253, ${0.55 + boost * 0.45})`
            : `rgba(58, 175, 169, ${0.32 + pulse * 0.25})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    }

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [density, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
