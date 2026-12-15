"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import BlueMindNeuralCanvas from "@/components/ui/BlueMindNeuralCanvas";
import WaveDivider from "@/components/ui/WaveDivider";
import type { FoundationHomeData } from "@/sanity/lib/queries";

interface FoundationHeroProps {
  data?: FoundationHomeData | null;
}

export default function FoundationHero({ data }: FoundationHeroProps) {
  const [videoFailed, setVideoFailed] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  if (!data || !data.heroHeadline) {
    return null;
  }

  const videoSrc = data.heroVideoFileUrl || data.heroVideoUrl;

  return (
    <header
      ref={heroRef}
      className="relative min-h-[90vh] w-full overflow-hidden bg-deep flex items-center"
    >
      {/* Parallax Background media */}
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className="absolute inset-0 will-change-transform"
      >
        {videoSrc && !videoFailed && (
          <video
            key={videoSrc}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onError={() => setVideoFailed(true)}
          >
            <source src={videoSrc} />
          </video>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/65 to-deep/40" />
      </motion.div>

      {/* Cursor-reactive Blue Mind synaptic & water canvas */}
      <BlueMindNeuralCanvas density={52} className="z-10 opacity-90" />

      {/* Hero content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 max-w-5xl mx-auto px-6 pt-24 pb-32 md:pt-32 md:pb-40 text-center"
      >
        {data.heroEyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow text-teal mb-6"
          >
            {data.heroEyebrow}
          </motion.p>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-semibold text-paper text-display-md md:text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.08] tracking-tight text-balance"
        >
          {data.heroHeadline}
        </motion.h1>

        {data.heroSubheadline && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-paper/90 text-lg md:text-xl max-w-3xl mx-auto text-balance leading-relaxed"
          >
            {data.heroSubheadline}
          </motion.p>
        )}

        {(data.primaryCtaLabel || data.secondaryCtaLabel) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            {data.primaryCtaLabel && data.primaryCtaHref && (
              <LinkButton
                href={data.primaryCtaHref}
                variant="secondary"
                className="group min-w-[210px] gap-2"
              >
                <span>{data.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </LinkButton>
            )}

            {data.secondaryCtaLabel && data.secondaryCtaHref && (
              <LinkButton
                href={data.secondaryCtaHref}
                variant="glass"
                className="min-w-[210px]"
              >
                {data.secondaryCtaLabel}
              </LinkButton>
            )}
          </motion.div>
        )}
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="pointer-events-none absolute bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-paper/75"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-paper/25 bg-paper/10 backdrop-blur-sm"
        >
          <ChevronDown className="h-4 w-4 text-teal" />
        </motion.span>
      </motion.div>

      <WaveDivider />
    </header>
  );
}
