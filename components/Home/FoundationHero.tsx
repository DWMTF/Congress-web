"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import type { FoundationHomeData } from "@/sanity/lib/queries";

interface FoundationHeroProps {
  data?: FoundationHomeData | null;
}

export default function FoundationHero({ data }: FoundationHeroProps) {
  const [videoFailed, setVideoFailed] = useState(false);

  if (!data || !data.heroHeadline) {
    return null;
  }

  const videoSrc = data.heroVideoFileUrl || data.heroVideoUrl;

  return (
    <header className="relative min-h-[88vh] w-full overflow-hidden bg-deep flex items-center">
      {/* Background media */}
      <div className="absolute inset-0">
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

        <div className="absolute inset-0 bg-gradient-to-t from-deep/95 via-deep/60 to-deep/35" />
      </div>

      {/* Hero content */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-20 max-w-5xl mx-auto px-6 py-24 md:py-32 text-center"
      >
        {data.heroEyebrow && (
          <p className="eyebrow text-teal mb-6">{data.heroEyebrow}</p>
        )}

        <h1 className="font-display font-semibold text-paper text-display-md md:text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.08] tracking-tight text-balance">
          {data.heroHeadline}
        </h1>

        {data.heroSubheadline && (
          <p className="mt-6 text-paper/90 text-lg md:text-xl max-w-3xl mx-auto text-balance leading-relaxed">
            {data.heroSubheadline}
          </p>
        )}

        {(data.primaryCtaLabel || data.secondaryCtaLabel) && (
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {data.primaryCtaLabel && data.primaryCtaHref && (
              <LinkButton
                href={data.primaryCtaHref}
                variant="secondary"
                className="min-w-[210px] gap-2"
              >
                <span>{data.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" />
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
          </div>
        )}
      </motion.div>
    </header>
  );
}
