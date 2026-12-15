"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Compass, Waves } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { IconBadge } from "@/components/ui/IconBadge";
import { urlForImage } from "@/sanity/lib/image";
import type { FoundationHomeData } from "@/sanity/lib/queries";

interface ActivitiesHighlightProps {
  data?: FoundationHomeData | null;
}

export default function ActivitiesHighlight({ data }: ActivitiesHighlightProps) {
  if (
    !data ||
    (!data.featuredTitle && !data.ramayanaHighlightTitle && !data.aquaticHighlightTitle)
  ) {
    return null;
  }

  const featuredImgUrl = data.featuredImage
    ? urlForImage(data.featuredImage)?.url()
    : null;

  return (
    <section className="relative w-full bg-paper py-16 md:py-24 px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        {(data.activitiesEyebrow || data.activitiesTitle) && (
          <SectionHeading
            eyebrow={data.activitiesEyebrow || ""}
            title={data.activitiesTitle || ""}
            subtitle={data.activitiesSubtitle}
            align="center"
            className="mx-auto"
          />
        )}

        {/* Featured Highlight Card */}
        {data.featuredTitle && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="overflow-hidden border border-deep/15 bg-gradient-to-br from-deep/[0.03] via-white to-teal/[0.06]">
              <div className="grid lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    {data.featuredBadge && (
                      <div className="inline-flex items-center gap-2 rounded-full bg-teal/15 px-3.5 py-1.5 text-xs font-semibold text-deep uppercase tracking-wider">
                        <Calendar className="h-3.5 w-3.5 text-teal" />
                        <span>{data.featuredBadge}</span>
                      </div>
                    )}

                    {data.featuredSectionLabel && (
                      <p className="eyebrow text-teal">{data.featuredSectionLabel}</p>
                    )}

                    <h3 className="font-display font-semibold text-display-md text-deep text-balance">
                      {data.featuredTitle}
                    </h3>

                    {data.featuredDescription && (
                      <p className="text-deep/75 text-base md:text-lg leading-relaxed">
                        {data.featuredDescription}
                      </p>
                    )}
                  </div>

                  {(data.featuredPrimaryCtaLabel || data.featuredSecondaryCtaLabel) && (
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      {data.featuredPrimaryCtaLabel && data.featuredPrimaryCtaHref && (
                        <LinkButton
                          href={data.featuredPrimaryCtaHref}
                          variant="primary"
                          className="gap-2"
                        >
                          <span>{data.featuredPrimaryCtaLabel}</span>
                          <ArrowRight className="h-4 w-4" />
                        </LinkButton>
                      )}
                      {data.featuredSecondaryCtaLabel && data.featuredSecondaryCtaHref && (
                        <LinkButton href={data.featuredSecondaryCtaHref} variant="ghost">
                          {data.featuredSecondaryCtaLabel}
                        </LinkButton>
                      )}
                    </div>
                  )}
                </div>

                {featuredImgUrl && (
                  <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-deep/10">
                    <Image
                      src={featuredImgUrl}
                      alt={data.featuredTitle}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-deep/10 to-transparent" />
                    {(data.featuredLocationTag || data.featuredCaption) && (
                      <div className="absolute bottom-5 left-5 right-5 glass rounded-2xl px-4 py-3 text-paper">
                        {data.featuredLocationTag && (
                          <p className="text-xs uppercase tracking-widest text-teal font-semibold">
                            {data.featuredLocationTag}
                          </p>
                        )}
                        {data.featuredCaption && (
                          <p className="text-sm font-medium mt-0.5">{data.featuredCaption}</p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Secondary Activity Cards */}
        {(data.ramayanaHighlightTitle || data.aquaticHighlightTitle) && (
          <div className="grid md:grid-cols-2 gap-6">
            {data.ramayanaHighlightTitle && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: 0.05 }}
              >
                <GlassCard className="h-full p-8 md:p-10 flex flex-col justify-between border-deep/10 hover:border-teal/35 transition-colors">
                  <div className="space-y-4">
                    <IconBadge icon={Compass} />
                    <h3 className="font-display font-semibold text-2xl text-deep">
                      {data.ramayanaHighlightTitle}
                    </h3>
                    {data.ramayanaHighlightDescription && (
                      <p className="text-deep/70 leading-relaxed">
                        {data.ramayanaHighlightDescription}
                      </p>
                    )}
                  </div>
                  {data.ramayanaCtaLabel && data.ramayanaCtaHref && (
                    <Link
                      href={data.ramayanaCtaHref}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-deep transition-colors"
                    >
                      <span>{data.ramayanaCtaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </GlassCard>
              </motion.div>
            )}

            {data.aquaticHighlightTitle && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: 0.12 }}
              >
                <GlassCard className="h-full p-8 md:p-10 flex flex-col justify-between border-deep/10 hover:border-teal/35 transition-colors">
                  <div className="space-y-4">
                    <IconBadge icon={Waves} />
                    <h3 className="font-display font-semibold text-2xl text-deep">
                      {data.aquaticHighlightTitle}
                    </h3>
                    {data.aquaticHighlightDescription && (
                      <p className="text-deep/70 leading-relaxed">
                        {data.aquaticHighlightDescription}
                      </p>
                    )}
                  </div>
                  {data.aquaticCtaLabel && data.aquaticCtaHref && (
                    <Link
                      href={data.aquaticCtaHref}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-deep transition-colors"
                    >
                      <span>{data.aquaticCtaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </GlassCard>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
