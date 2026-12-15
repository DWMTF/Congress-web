"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Shield, Briefcase, GraduationCap, User } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconBadge } from "@/components/ui/IconBadge";
import { urlForImage } from "@/sanity/lib/image";
import type { GovernancePageData, LeadershipMemberData } from "@/sanity/lib/queries";

interface GovernanceDirectoryProps {
  pageData?: GovernancePageData | null;
  members?: LeadershipMemberData[] | null;
}

export default function GovernanceDirectory({
  pageData,
  members,
}: GovernanceDirectoryProps) {
  const validMembers = (members || []).filter((m) => m.name && m.role);

  if (!pageData && validMembers.length === 0) {
    return null;
  }

  const executives = validMembers.filter((m) => m.tier === "executive");
  const management = validMembers.filter((m) => m.tier === "management");
  const advisory = validMembers.filter((m) => m.tier === "advisory");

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
          </motion.div>
        </header>
      )}

      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 space-y-20">
        {/* 1. Board of Directors (Executive Committee) */}
        {(executives.length > 0 || pageData?.executiveTitle) && (
          <section className="space-y-8">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-3">
                <IconBadge icon={Shield} />
                {pageData?.executiveEyebrow && (
                  <p className="eyebrow text-teal">{pageData.executiveEyebrow}</p>
                )}
              </div>
              {pageData?.executiveTitle && (
                <h2 className="font-display font-semibold text-display-md text-deep">
                  {pageData.executiveTitle}
                </h2>
              )}
              {pageData?.executiveDescription && (
                <p className="text-deep/70 text-base md:text-lg leading-relaxed">
                  {pageData.executiveDescription}
                </p>
              )}
            </div>

            {executives.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {executives.map((member, idx) => {
                  const photoUrl = member.photo
                    ? urlForImage(member.photo)?.url()
                    : null;

                  return (
                    <motion.div
                      key={member._id}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: idx * 0.06 }}
                    >
                      <GlassCard className="h-full p-7 border-deep/10 flex flex-col gap-5">
                        <div className="flex items-center gap-4">
                          <div className="relative h-16 w-16 rounded-2xl overflow-hidden bg-deep/5 border border-deep/10 flex items-center justify-center shrink-0">
                            {photoUrl ? (
                              <Image
                                src={photoUrl}
                                alt={member.name}
                                fill
                                className="object-cover"
                                sizes="64px"
                              />
                            ) : (
                              <User className="h-7 w-7 text-deep/30" />
                            )}
                          </div>
                          <div>
                            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-teal mb-1">
                              {member.role}
                            </span>
                            <h3 className="font-display font-semibold text-lg text-deep">
                              {member.name}
                            </h3>
                          </div>
                        </div>

                        {member.affiliation && (
                          <p className="text-sm text-deep/65 leading-relaxed">
                            {member.affiliation}
                          </p>
                        )}
                      </GlassCard>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* 2. Management Committee */}
        {(management.length > 0 || pageData?.managementTitle) && (
          <section className="space-y-8 border-t border-deep/10 pt-16">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-3">
                <IconBadge icon={Briefcase} />
                {pageData?.managementEyebrow && (
                  <p className="eyebrow text-teal">{pageData.managementEyebrow}</p>
                )}
              </div>
              {pageData?.managementTitle && (
                <h2 className="font-display font-semibold text-display-md text-deep">
                  {pageData.managementTitle}
                </h2>
              )}
              {pageData?.managementDescription && (
                <p className="text-deep/70 text-base md:text-lg leading-relaxed">
                  {pageData.managementDescription}
                </p>
              )}
            </div>

            {management.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {management.map((member) => {
                  const photoUrl = member.photo
                    ? urlForImage(member.photo)?.url()
                    : null;

                  return (
                    <GlassCard key={member._id} className="p-7 border-deep/10 space-y-3">
                      {photoUrl && (
                        <div className="relative h-14 w-14 rounded-2xl overflow-hidden bg-deep/5">
                          <Image
                            src={photoUrl}
                            alt={member.name}
                            fill
                            className="object-cover"
                            sizes="56px"
                          />
                        </div>
                      )}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                          {member.role}
                        </p>
                        <h3 className="font-display font-semibold text-lg text-deep mt-1">
                          {member.name}
                        </h3>
                      </div>
                      {member.affiliation && (
                        <p className="text-sm text-deep/65 leading-relaxed">
                          {member.affiliation}
                        </p>
                      )}
                    </GlassCard>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* 3. Advisory Board */}
        {(advisory.length > 0 || pageData?.advisoryTitle) && (
          <section className="space-y-8 border-t border-deep/10 pt-16">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-3">
                <IconBadge icon={GraduationCap} />
                {pageData?.advisoryEyebrow && (
                  <p className="eyebrow text-teal">{pageData.advisoryEyebrow}</p>
                )}
              </div>
              {pageData?.advisoryTitle && (
                <h2 className="font-display font-semibold text-display-md text-deep">
                  {pageData.advisoryTitle}
                </h2>
              )}
              {pageData?.advisoryDescription && (
                <p className="text-deep/70 text-base md:text-lg leading-relaxed">
                  {pageData.advisoryDescription}
                </p>
              )}
            </div>

            {advisory.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-6">
                {advisory.map((member) => {
                  const photoUrl = member.photo
                    ? urlForImage(member.photo)?.url()
                    : null;

                  return (
                    <GlassCard
                      key={member._id}
                      className="p-7 border-deep/10 bg-gradient-to-br from-teal/[0.04] to-transparent space-y-2.5"
                    >
                      <div className="flex items-center gap-4">
                        {photoUrl && (
                          <div className="relative h-14 w-14 rounded-2xl overflow-hidden bg-deep/5 shrink-0">
                            <Image
                              src={photoUrl}
                              alt={member.name}
                              fill
                              className="object-cover"
                              sizes="56px"
                            />
                          </div>
                        )}
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                            {member.role}
                          </p>
                          <h3 className="font-display font-semibold text-xl text-deep">
                            {member.name}
                          </h3>
                        </div>
                      </div>
                      {member.affiliation && (
                        <p className="text-sm md:text-base text-deep/70 leading-relaxed">
                          {member.affiliation}
                        </p>
                      )}
                    </GlassCard>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
