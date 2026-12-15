"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Compass,
  Music,
  Waves,
  HeartHandshake,
  Trees,
  BookOpen,
  type LucideIcon,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconBadge } from "@/components/ui/IconBadge";
import { LinkButton } from "@/components/ui/Button";
import { urlForImage } from "@/sanity/lib/image";
import type { ProjectItemData, ProjectsPageData } from "@/sanity/lib/queries";

const PROJECT_ICON_MAP: Record<string, LucideIcon> = {
  calendar: Calendar,
  compass: Compass,
  music: Music,
  waves: Waves,
  heartHandshake: HeartHandshake,
  trees: Trees,
  bookOpen: BookOpen,
};

interface ProjectsShowcaseProps {
  pageData?: ProjectsPageData | null;
  projects?: ProjectItemData[] | null;
}

export default function ProjectsShowcase({
  pageData,
  projects,
}: ProjectsShowcaseProps) {
  const items = (projects || []).filter((p) => p.title && p.description);

  if (!pageData && items.length === 0) {
    return null;
  }

  const flagshipItems = items.filter((p) => p.category === "flagship");
  const heritageItems = items.filter((p) => p.category === "heritage");
  const ecologyItems = items.filter((p) => p.category === "ecology");

  return (
    <div className="bg-paper">
      {/* Header */}
      {pageData?.heroTitle && (
        <header className="relative overflow-hidden bg-deep text-paper py-20 md:py-28 px-6">
          <div className="absolute inset-0 bg-gradient-to-br from-deep via-deep to-teal/30 opacity-90" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="relative z-10 max-w-4xl mx-auto text-center space-y-5"
          >
            {pageData.heroEyebrow && (
              <p className="eyebrow text-teal">{pageData.heroEyebrow}</p>
            )}
            <h1 className="font-display font-semibold text-display-lg text-paper text-balance">
              {pageData.heroTitle}
            </h1>
            {pageData.heroSubtitle && (
              <p className="text-paper/80 text-lg md:text-xl max-w-2xl mx-auto text-balance leading-relaxed">
                {pageData.heroSubtitle}
              </p>
            )}
            {(pageData.flagshipNavLabel ||
              pageData.heritageNavLabel ||
              pageData.ecologyNavLabel) && (
              <div className="pt-4 flex flex-wrap items-center justify-center gap-3 text-xs md:text-sm">
                {pageData.flagshipNavLabel && flagshipItems.length > 0 && (
                  <a
                    href="#flagship-event"
                    className="rounded-full glass px-4 py-2 text-paper hover:bg-white/20 transition-colors"
                  >
                    {pageData.flagshipNavLabel}
                  </a>
                )}
                {pageData.heritageNavLabel && heritageItems.length > 0 && (
                  <a
                    href="#heritage-tourism"
                    className="rounded-full glass px-4 py-2 text-paper hover:bg-white/20 transition-colors"
                  >
                    {pageData.heritageNavLabel}
                  </a>
                )}
                {pageData.ecologyNavLabel && ecologyItems.length > 0 && (
                  <a
                    href="#ecology-wellness"
                    className="rounded-full glass px-4 py-2 text-paper hover:bg-white/20 transition-colors"
                  >
                    {pageData.ecologyNavLabel}
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </header>
      )}

      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 space-y-20 md:space-y-24">
        {/* A. Flagship Global Event */}
        {flagshipItems.length > 0 && (
          <section id="flagship-event" className="scroll-mt-24 space-y-8">
            {(pageData?.flagshipEyebrow || pageData?.flagshipTitle) && (
              <div className="space-y-2">
                {pageData.flagshipEyebrow && (
                  <p className="eyebrow text-teal">{pageData.flagshipEyebrow}</p>
                )}
                {pageData.flagshipTitle && (
                  <h2 className="font-display font-semibold text-display-md text-deep">
                    {pageData.flagshipTitle}
                  </h2>
                )}
              </div>
            )}

            <div className="space-y-6">
              {flagshipItems.map((project) => {
                const imageUrl = project.image
                  ? urlForImage(project.image)?.url()
                  : null;
                const secondaryLinks = project.secondaryLinks || [];

                return (
                  <GlassCard
                    key={project._id}
                    className="overflow-hidden border border-deep/15 bg-gradient-to-br from-deep/[0.03] via-white to-teal/[0.06]"
                  >
                    <div className="grid lg:grid-cols-12 items-stretch">
                      <div
                        className={`${
                          imageUrl ? "lg:col-span-7" : "lg:col-span-12"
                        } p-8 md:p-12 flex flex-col justify-between space-y-6`}
                      >
                        <div className="space-y-4">
                          {project.badge && (
                            <span className="inline-flex items-center gap-2 rounded-full bg-teal/15 px-3.5 py-1.5 text-xs font-semibold text-deep uppercase tracking-wider">
                              <Calendar className="h-3.5 w-3.5 text-teal" />
                              <span>{project.badge}</span>
                            </span>
                          )}
                          <h3 className="font-display font-semibold text-2xl md:text-3xl text-deep">
                            {project.title}
                          </h3>
                          <p className="text-deep/75 text-base md:text-lg leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        {(project.ctaLabel || secondaryLinks.length > 0) && (
                          <div className="flex flex-wrap items-center gap-3 pt-2">
                            {project.ctaLabel && project.ctaHref && (
                              <LinkButton
                                href={project.ctaHref}
                                variant="primary"
                                className="gap-2"
                              >
                                <span>{project.ctaLabel}</span>
                                <ArrowRight className="h-4 w-4" />
                              </LinkButton>
                            )}
                            {secondaryLinks.map((link) => (
                              <LinkButton
                                key={link._key || link.href}
                                href={link.href}
                                variant="ghost"
                              >
                                {link.label}
                              </LinkButton>
                            ))}
                          </div>
                        )}
                      </div>

                      {imageUrl && (
                        <div className="lg:col-span-5 relative min-h-[260px] bg-deep/10">
                          <Image
                            src={imageUrl}
                            alt={project.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 42vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-deep/55 to-transparent" />
                        </div>
                      )}
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </section>
        )}

        {/* B. Cultural & Heritage Tourism */}
        {heritageItems.length > 0 && (
          <section id="heritage-tourism" className="scroll-mt-24 space-y-8">
            {(pageData?.heritageEyebrow || pageData?.heritageTitle) && (
              <div className="space-y-2">
                {pageData.heritageEyebrow && (
                  <p className="eyebrow text-teal">{pageData.heritageEyebrow}</p>
                )}
                {pageData.heritageTitle && (
                  <h2 className="font-display font-semibold text-display-md text-deep">
                    {pageData.heritageTitle}
                  </h2>
                )}
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              {heritageItems.map((project, idx) => {
                const Icon =
                  (project.iconType && PROJECT_ICON_MAP[project.iconType]) ||
                  Compass;
                const imageUrl = project.image
                  ? urlForImage(project.image)?.url()
                  : null;

                return (
                  <motion.div
                    key={project._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                  >
                    <GlassCard className="h-full overflow-hidden border-deep/10 flex flex-col justify-between">
                      {imageUrl && (
                        <div className="relative h-52 w-full bg-deep/5">
                          <Image
                            src={imageUrl}
                            alt={project.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </div>
                      )}
                      <div className="p-8 md:p-10 space-y-4">
                        <div className="flex items-center justify-between gap-4">
                          <IconBadge icon={Icon} />
                          {project.badge && (
                            <span className="text-xs font-semibold uppercase tracking-wider text-teal">
                              {project.badge}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display font-semibold text-2xl text-deep">
                          {project.title}
                        </h3>
                        <p className="text-deep/70 leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </section>
        )}

        {/* C. Ecology, Wellness & Community Empowerment */}
        {ecologyItems.length > 0 && (
          <section id="ecology-wellness" className="scroll-mt-24 space-y-8">
            {(pageData?.ecologyEyebrow || pageData?.ecologyTitle) && (
              <div className="space-y-2">
                {pageData.ecologyEyebrow && (
                  <p className="eyebrow text-teal">{pageData.ecologyEyebrow}</p>
                )}
                {pageData.ecologyTitle && (
                  <h2 className="font-display font-semibold text-display-md text-deep">
                    {pageData.ecologyTitle}
                  </h2>
                )}
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              {ecologyItems.map((project, idx) => {
                const Icon =
                  (project.iconType && PROJECT_ICON_MAP[project.iconType]) ||
                  Waves;
                const imageUrl = project.image
                  ? urlForImage(project.image)?.url()
                  : null;

                return (
                  <motion.div
                    key={project._id}
                    id={idx === 0 ? "aquatic-wellness" : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: idx * 0.06 }}
                  >
                    <GlassCard className="h-full overflow-hidden border-deep/10 flex flex-col justify-between hover:border-teal/35 transition-colors">
                      {imageUrl && (
                        <div className="relative h-48 w-full bg-deep/5">
                          <Image
                            src={imageUrl}
                            alt={project.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </div>
                      )}
                      <div className="p-8 space-y-4">
                        <div className="flex items-center justify-between gap-4">
                          <IconBadge icon={Icon} />
                          {project.badge && (
                            <span className="text-xs font-semibold uppercase tracking-wider text-teal">
                              {project.badge}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display font-semibold text-xl md:text-2xl text-deep">
                          {project.title}
                        </h3>
                        <p className="text-deep/70 leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
