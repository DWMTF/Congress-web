"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mountain,
  Music,
  Waves,
  Users,
  X,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconBadge } from "@/components/ui/IconBadge";
import BlueMindNeuralCanvas from "@/components/ui/BlueMindNeuralCanvas";
import WaveDivider from "@/components/ui/WaveDivider";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { urlForImage } from "@/sanity/lib/image";
import type { GalleryItemData, GalleryPageData } from "@/sanity/lib/queries";

type CategoryKey = "all" | "landscapes" | "ramayana" | "aquatic" | "community";

const CATEGORY_ICON_MAP: Record<Exclude<CategoryKey, "all">, LucideIcon> = {
  landscapes: Mountain,
  ramayana: Music,
  aquatic: Waves,
  community: Users,
};

interface GalleryGridProps {
  pageData?: GalleryPageData | null;
  items?: GalleryItemData[] | null;
}

export default function GalleryGrid({ pageData, items }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = (pageData?.categories || []).filter(
    (c) => c.key && c.label
  );
  const validItems = (items || []).filter((item) => item.title && item.image);

  const filteredItems =
    activeCategory === "all"
      ? validItems
      : validItems.filter((item) => item.category === activeCategory);

  const visibleCategories =
    activeCategory === "all"
      ? categories
      : categories.filter((c) => c.key === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  if (!pageData && validItems.length === 0) {
    return null;
  }

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;
  const activeLightboxUrl = activeLightboxItem?.image
    ? urlForImage(activeLightboxItem.image)?.url()
    : null;

  return (
    <div className="bg-paper">
      {/* Header */}
      {pageData?.heroTitle && (
        <header className="relative overflow-hidden bg-deep text-paper pt-20 pb-28 md:pt-28 md:pb-36 px-6">
          <div className="absolute inset-0 bg-gradient-to-br from-deep via-[#0a5472] to-teal/35 opacity-95" />
          <BlueMindNeuralCanvas density={40} className="z-10" />
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 max-w-4xl mx-auto text-center space-y-5"
          >
            {pageData.heroEyebrow && (
              <p className="eyebrow text-teal">{pageData.heroEyebrow}</p>
            )}
            <h1 className="font-display font-semibold text-display-lg text-paper text-balance">
              {pageData.heroTitle}
            </h1>
            {pageData.heroSubtitle && (
              <p className="text-paper/85 text-lg md:text-xl max-w-2xl mx-auto text-balance leading-relaxed">
                {pageData.heroSubtitle}
              </p>
            )}
          </motion.div>
          <WaveDivider />
        </header>
      )}

      <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 space-y-12">
        {/* Category Filter Tabs with sliding layoutId pill */}
        {categories.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {(
              [
                { key: "all" as CategoryKey, label: pageData?.allFilterLabel || "All" },
                ...categories.map((c) => ({ key: c.key as CategoryKey, label: c.label })),
              ]
            ).map((tab) => {
              const isActive = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveCategory(tab.key);
                    setLightboxIndex(null);
                  }}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-paper"
                      : "border border-deep/15 text-deep/75 hover:bg-deep/5 hover:text-deep"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="gallery-active-filter"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-deep shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Category Sections */}
        <motion.div layout className="space-y-16">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const categoryPhotos = validItems.filter(
                (item) => item.category === category.key
              );
              const Icon = CATEGORY_ICON_MAP[category.key] || Mountain;

              return (
                <motion.section
                  key={category._key || category.key}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-6"
                >
                  <div className="group flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-deep/10 pb-5">
                    <div className="flex items-start gap-4">
                      <IconBadge icon={Icon} />
                      <div>
                        <h2 className="font-display font-semibold text-2xl text-deep">
                          {category.label}
                        </h2>
                        {category.description && (
                          <p className="text-deep/65 text-sm md:text-base mt-1">
                            {category.description}
                          </p>
                        )}
                      </div>
                    </div>
                    {categoryPhotos.length > 0 && (
                      <span className="text-xs font-medium uppercase tracking-wider text-deep/45 shrink-0">
                        {categoryPhotos.length}{" "}
                        {categoryPhotos.length === 1 ? "Photo" : "Photos"}
                      </span>
                    )}
                  </div>

                  {categoryPhotos.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {categoryPhotos.map((item, idx) => {
                        const imgUrl = item.image
                          ? urlForImage(item.image)?.url()
                          : null;
                        const globalIndex = filteredItems.findIndex(
                          (f) => f._id === item._id
                        );

                        return (
                          <MotionReveal key={item._id} delay={idx * 0.05}>
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxIndex(globalIndex >= 0 ? globalIndex : 0)
                              }
                              className="group w-full text-left rounded-3xl overflow-hidden border border-deep/10 bg-white hover:border-teal/45 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal/10 transition-all duration-300 cursor-pointer"
                            >
                              <div className="relative aspect-[4/3] w-full bg-deep/5 overflow-hidden">
                                {imgUrl && (
                                  <Image
                                    src={imgUrl}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                  />
                                )}
                              </div>
                              <div className="p-5 space-y-1.5">
                                <h3 className="font-display font-semibold text-base text-deep group-hover:text-teal transition-colors">
                                  {item.title}
                                </h3>
                                {item.caption && (
                                  <p className="text-xs md:text-sm text-deep/65 line-clamp-2">
                                    {item.caption}
                                  </p>
                                )}
                                {item.location && (
                                  <p className="text-xs text-teal font-medium flex items-center gap-1 pt-1">
                                    <MapPin className="h-3 w-3" />
                                    <span>{item.location}</span>
                                  </p>
                                )}
                              </div>
                            </button>
                          </MotionReveal>
                        );
                      })}
                    </div>
                  ) : (
                    pageData?.emptyStateMessage && (
                      <GlassCard className="p-8 border border-dashed border-deep/20 flex items-center gap-4 text-deep/60">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-teal/10 text-teal shrink-0">
                          <ImageIcon className="h-5 w-5" />
                        </span>
                        <p className="text-sm">{pageData.emptyStateMessage}</p>
                      </GlassCard>
                    )
                  )}
                </motion.section>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && activeLightboxUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-deep/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-paper rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-deep/80 text-paper hover:bg-deep transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-deep/10">
                <Image
                  src={activeLightboxUrl}
                  alt={activeLightboxItem.title}
                  fill
                  className="object-contain bg-deep"
                  sizes="90vw"
                />
              </div>

              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-semibold text-xl text-deep">
                    {activeLightboxItem.title}
                  </h3>
                  {activeLightboxItem.caption && (
                    <p className="text-sm text-deep/70 mt-1">
                      {activeLightboxItem.caption}
                    </p>
                  )}
                </div>
                {filteredItems.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + filteredItems.length) %
                              filteredItems.length
                        )
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-deep/15 text-deep hover:bg-deep/5 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % filteredItems.length
                        )
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-deep/15 text-deep hover:bg-deep/5 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
