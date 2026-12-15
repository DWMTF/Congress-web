"use client";

import { motion } from "framer-motion";
import { Waves, Mountain, Leaf, HeartHandshake, type LucideIcon } from "lucide-react";
import { IconBadge } from "@/components/ui/IconBadge";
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
    <section className="relative w-full bg-paper py-16 md:py-24 px-6 border-b border-deep/10">
      <div className="max-w-6xl mx-auto">
        {(data?.introEyebrow || data?.introText) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="max-w-3xl mx-auto text-center"
          >
            {data.introEyebrow && (
              <p className="eyebrow text-teal mb-4">{data.introEyebrow}</p>
            )}
            {data.introText && (
              <p className="text-xl md:text-2xl font-display font-medium text-deep leading-relaxed text-balance">
                {data.introText}
              </p>
            )}
          </motion.div>
        )}

        {pillars.length > 0 && (
          <div className="mt-12 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, i) => {
              const Icon = (pillar.iconType && ICON_MAP[pillar.iconType]) || Waves;

              return (
                <motion.div
                  key={pillar._key || pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="rounded-3xl border border-deep/10 bg-white p-7 hover:border-teal/30 transition-colors"
                >
                  <IconBadge icon={Icon} className="mb-5" />
                  <h2 className="font-display font-semibold text-lg text-deep mb-2">
                    {pillar.title}
                  </h2>
                  <p className="text-sm text-deep/65 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
