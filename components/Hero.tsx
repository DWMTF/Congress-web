"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LinkButton } from "@/components/ui/Button";
import Countdown from "@/components/ui/Countdown";
import BlueMindNeuralCanvas from "@/components/ui/BlueMindNeuralCanvas";
import WaveDivider from "@/components/ui/WaveDivider";
import type { HeroData } from "@/sanity/lib/queries";

interface HeroProps {
  data?: HeroData | null;
}

export default function Hero({ data }: HeroProps) {
  const [videoFailed, setVideoFailed] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  if (!data || !data.title) {
    return null;
  }

  const videoSrc = data.videoFileUrl || data.videoUrl;
  const countdownDate = data.countdownDate ? new Date(data.countdownDate) : null;

  return (
    <header
      ref={heroRef}
      className="relative h-screen min-h-[640px] w-full overflow-hidden bg-deep"
    >
      {/* Parallax Background media */}
      <motion.div
        style={{ y: mediaY }}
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

        <div className="absolute inset-0 bg-gradient-to-t from-deep/95 via-deep/50 to-deep/25" />
      </motion.div>

      <BlueMindNeuralCanvas density={48} className="z-10 opacity-85" />

      {/* Hero content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 flex h-full flex-col items-center justify-center text-center px-6 pb-12"
      >
        {data.eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-teal mb-5"
          >
            {data.eyebrow}
          </motion.p>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="font-sans font-semibold text-paper text-display-md text-balance"
        >
          {data.title}
        </motion.h1>

        {data.subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-5 text-paper/90 text-lg md:text-xl max-w-xl text-balance"
          >
            {data.subtitle}
          </motion.p>
        )}

        {countdownDate && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
          >
            <Countdown target={countdownDate} className="mt-10" />
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          {data.registerButtonText && (
            <LinkButton
              href="/register"
              variant="secondary"
              className="min-w-[180px]"
            >
              {data.registerButtonText}
            </LinkButton>
          )}

          {data.sponsorButtonText && (
            <LinkButton
              href="/sponsorship"
              variant="glass"
              className="min-w-[180px]"
            >
              {data.sponsorButtonText}
            </LinkButton>
          )}
        </motion.div>
      </motion.div>

      <WaveDivider />
    </header>
  );
}
