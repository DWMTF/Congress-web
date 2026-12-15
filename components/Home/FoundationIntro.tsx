"use client";

import { Waves, Mountain, Leaf, HeartHandshake, type LucideIcon } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconBadge } from "@/components/ui/IconBadge";
import { MotionReveal, ScrollDrawWave } from "@/components/ui/MotionPrimitives";
import type { FoundationHomeData } from "@/sanity/lib/queries";

const ICON_MAP: Record<string, LucideIcon> = {
  waves: Waves,
  leaf: Leaf,
  mountain: Mountain,
  heartHandshake: HeartHandshake,
};

interface FoundationIntroProps {
  data?: FoundationHomeData | null;
}

export default function FoundationIntro({ data }: FoundationIntroProps) {
  const pillars = (data?.introPillars || []).filter((p) => p.title && p.description);

  if (!data?.introText && pillars.length === 0) {
    return null;
  }

  return (
    <section className="relative w-full bg-paper py-16 md:py-24 px-6 border-b border-deep/10 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {(data?.introEyebrow || data?.introText) && (
          <MotionReveal className="max-w-3xl mx-auto text-center">
            {data.introEyebrow && (
              <p className="eyebrow text-teal mb-4">{data.introEyebrow}</p>
            )}
            {data.introText && (
              <p className="text-xl md:text-2xl font-display font-medium text-deep leading-relaxed text-balance">
                {data.introText}
              </p>
            )}
          </MotionReveal>
        )}

        <ScrollDrawWave className="my-6 md:my-8" />

        {pillars.length > 0 && (
          <div className="mt-4 md:mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, i) => {
              const Icon = (pillar.iconType && ICON_MAP[pillar.iconType]) || Waves;

              return (
                <MotionReveal key={pillar._key || pillar.title} delay={i * 0.08}>
                  <GlassCard className="h-full p-7 border border-deep/10 hover:border-teal/35">
                    <IconBadge icon={Icon} className="mb-5" />
                    <h2 className="font-display font-semibold text-lg text-deep mb-2">
                      {pillar.title}
                    </h2>
                    <p className="text-sm text-deep/65 leading-relaxed">
                      {pillar.description}
                    </p>
                  </GlassCard>
                </MotionReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
