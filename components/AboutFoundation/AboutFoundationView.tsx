"use client";

import { motion } from "framer-motion";
import {
  Leaf,
  Microscope,
  HeartPulse,
  Compass,
  Users,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconBadge } from "@/components/ui/IconBadge";
import { LinkButton } from "@/components/ui/Button";
import BlueMindNeuralCanvas from "@/components/ui/BlueMindNeuralCanvas";
import WaveDivider from "@/components/ui/WaveDivider";
import { MotionReveal, ScrollDrawWave } from "@/components/ui/MotionPrimitives";
import type { AboutPageData } from "@/sanity/lib/queries";

const OBJECTIVE_ICON_MAP: Record<string, LucideIcon> = {
  leaf: Leaf,
  microscope: Microscope,
  heartPulse: HeartPulse,
  compass: Compass,
  users: Users,
};

const FALLBACK_OBJECTIVE_ICONS = [Leaf, Microscope, HeartPulse, Compass, Users];

interface AboutFoundationViewProps {
  data?: AboutPageData | null;
}

export default function AboutFoundationView({ data }: AboutFoundationViewProps) {
  if (!data) {
    return null;
  }

  const objectives = (data.missionObjectives || []).filter(
    (obj) => obj.title && obj.description
  );

  return (
    <div className="bg-paper">
      {/* Page Header */}
      {data.heroTitle && (
        <header className="relative overflow-hidden bg-deep text-paper pt-20 pb-28 md:pt-28 md:pb-36 px-6">
          <div className="absolute inset-0 bg-gradient-to-br from-deep via-[#0a5472] to-teal/35 opacity-95" />
          <BlueMindNeuralCanvas density={40} className="z-10" />
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 max-w-4xl mx-auto text-center space-y-5"
          >
            {data.heroEyebrow && (
              <p className="eyebrow text-teal">{data.heroEyebrow}</p>
            )}
            <h1 className="font-display font-semibold text-display-lg text-paper text-balance">
              {data.heroTitle}
            </h1>
            {data.heroSubtitle && (
              <p className="text-paper/85 text-lg md:text-xl max-w-2xl mx-auto text-balance leading-relaxed">
                {data.heroSubtitle}
              </p>
            )}
          </motion.div>
          <WaveDivider />
        </header>
      )}

      {/* Who We Are & Core Philosophy */}
      {(data.whoWeAreBody || data.philosophyBody) && (
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
            {data.whoWeAreBody && (
              <MotionReveal>
                <GlassCard className="h-full p-8 md:p-10 space-y-5 border border-deep/10">
                  <div className="flex items-center gap-3">
                    <IconBadge icon={ShieldCheck} />
                    {data.whoWeAreEyebrow && (
                      <p className="eyebrow text-teal">{data.whoWeAreEyebrow}</p>
                    )}
                  </div>
                  {data.whoWeAreTitle && (
                    <h2 className="font-display font-semibold text-2xl md:text-3xl text-deep">
                      {data.whoWeAreTitle}
                    </h2>
                  )}
                  <p className="text-deep/75 text-base md:text-lg leading-relaxed">
                    {data.whoWeAreBody}
                  </p>
                </GlassCard>
              </MotionReveal>
            )}

            {data.philosophyBody && (
              <MotionReveal delay={0.1}>
                <GlassCard className="h-full p-8 md:p-10 space-y-5 border border-deep/10 bg-gradient-to-br from-teal/[0.06] to-deep/[0.02]">
                  <div className="flex items-center gap-3">
                    <IconBadge icon={Sparkles} />
                    {data.philosophyEyebrow && (
                      <p className="eyebrow text-teal">{data.philosophyEyebrow}</p>
                    )}
                  </div>
                  {data.philosophyTitle && (
                    <h2 className="font-display font-semibold text-2xl md:text-3xl text-deep">
                      {data.philosophyTitle}
                    </h2>
                  )}
                  <p className="text-deep/75 text-base md:text-lg leading-relaxed">
                    {data.philosophyBody}
                  </p>
                </GlassCard>
              </MotionReveal>
            )}
          </div>
        </section>
      )}

      {/* Our Vision */}
      {data.visionBody && (
        <section className="py-6 md:py-10 px-6">
          <ScrollDrawWave className="mb-4" />
          <MotionReveal className="max-w-5xl mx-auto">
            <GlassCard
              tone="deep"
              className="p-8 md:p-14 text-center text-paper shadow-xl shadow-deep/15"
            >
              <BlueMindNeuralCanvas density={24} className="opacity-65" />
              <div className="relative z-10 space-y-4">
                {data.visionTitle && (
                  <p className="eyebrow text-teal">{data.visionTitle}</p>
                )}
                <blockquote className="font-display font-medium text-2xl md:text-3xl text-paper leading-snug text-balance max-w-4xl mx-auto">
                  &ldquo;{data.visionBody}&rdquo;
                </blockquote>
              </div>
            </GlassCard>
          </MotionReveal>
        </section>
      )}

      {/* Our Mission (Core Objectives) */}
      {(objectives.length > 0 || data.missionTitle) && (
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-6xl mx-auto space-y-12">
            {(data.missionEyebrow || data.missionTitle) && (
              <MotionReveal>
                <SectionHeading
                  eyebrow={data.missionEyebrow || ""}
                  title={data.missionTitle || ""}
                  subtitle={data.missionSubtitle}
                  align="center"
                  className="mx-auto"
                />
              </MotionReveal>
            )}

            {objectives.length > 0 && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {objectives.map((obj, idx) => {
                  const Icon =
                    (obj.iconType && OBJECTIVE_ICON_MAP[obj.iconType]) ||
                    FALLBACK_OBJECTIVE_ICONS[idx % FALLBACK_OBJECTIVE_ICONS.length];
                  const numberLabel = obj.number || String(idx + 1).padStart(2, "0");

                  return (
                    <MotionReveal
                      key={obj._key || `${obj.title}-${idx}`}
                      delay={idx * 0.06}
                    >
                      <GlassCard className="h-full p-8 flex flex-col justify-between border border-deep/10 hover:border-teal/40">
                        <div>
                          <div className="flex items-center justify-between mb-6">
                            <IconBadge icon={Icon} />
                            <span className="font-display text-3xl font-semibold text-deep/15 transition-colors duration-300 group-hover:text-teal/45">
                              {numberLabel}
                            </span>
                          </div>
                          <h3 className="font-display font-semibold text-xl text-deep mb-3">
                            {obj.title}
                          </h3>
                          <p className="text-deep/70 text-sm md:text-base leading-relaxed">
                            {obj.description}
                          </p>
                        </div>
                      </GlassCard>
                    </MotionReveal>
                  );
                })}
              </div>
            )}

            {(data.primaryCtaLabel || data.secondaryCtaLabel) && (
              <MotionReveal delay={0.1} className="pt-6 flex flex-wrap items-center justify-center gap-4">
                {data.primaryCtaLabel && data.primaryCtaHref && (
                  <LinkButton href={data.primaryCtaHref} variant="primary">
                    {data.primaryCtaLabel}
                  </LinkButton>
                )}
                {data.secondaryCtaLabel && data.secondaryCtaHref && (
                  <LinkButton href={data.secondaryCtaHref} variant="ghost">
                    {data.secondaryCtaLabel}
                  </LinkButton>
                )}
              </MotionReveal>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
