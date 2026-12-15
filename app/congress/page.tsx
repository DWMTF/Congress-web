import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/About/AboutSection";
import TimelineSection from "@/components/PreCongress/TimelineSection";
import ProgrammeSection from "@/components/Programme/ProgrammeSection";
import ContactSection from "@/components/Contact/ContactSection";
import { LinkButton } from "@/components/ui/Button";
import { safeSanityFetch } from "@/sanity/lib/client";
import {
  FACTS_QUERY,
  HERO_QUERY,
  HOME_PAGE_QUERY,
  SITE_SETTINGS_QUERY,
  SPEAKERS_QUERY,
  STAGES_QUERY,
  TIMELINE_QUERY,
  TRACKS_QUERY,
  type HeroData,
  type HomePageData,
  type NeuroscienceFactData,
  type ProgrammeTrackData,
  type SiteSettingsData,
  type SpeakerData,
  type StageData,
  type TimelineEventData,
} from "@/sanity/lib/queries";

export const metadata = {
  title: "Blue Mind International Congress 2027",
};

export const revalidate = 60;

export default async function CongressPage() {
  const [
    heroData,
    factsData,
    stagesData,
    timelineData,
    speakersData,
    tracksData,
    settingsData,
    pageData,
  ] = await Promise.all([
    safeSanityFetch<HeroData>(HERO_QUERY, {}, ["heroSection"]),
    safeSanityFetch<NeuroscienceFactData[]>(FACTS_QUERY, {}, ["neuroscienceFact"]),
    safeSanityFetch<StageData[]>(STAGES_QUERY, {}, ["stage"]),
    safeSanityFetch<TimelineEventData[]>(TIMELINE_QUERY, {}, ["timelineEvent"]),
    safeSanityFetch<SpeakerData[]>(SPEAKERS_QUERY, {}, ["speaker"]),
    safeSanityFetch<ProgrammeTrackData[]>(TRACKS_QUERY, {}, ["programmeTrack"]),
    safeSanityFetch<SiteSettingsData>(SITE_SETTINGS_QUERY, {}, ["siteSettings"]),
    safeSanityFetch<HomePageData>(HOME_PAGE_QUERY, {}, ["homePage"]),
  ]);

  const quickLinks = pageData?.congressQuickLinks || [];

  return (
    <main className="bg-paper">
      <Navbar
        title={settingsData?.organizationName || settingsData?.title}
        logoUrl={settingsData?.logoUrl}
      />
      <Hero data={heroData} />

      {(pageData?.congressBannerText || quickLinks.length > 0) && (
        <section className="border-b border-deep/10 bg-deep/[0.02] px-6 py-6">
          <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-4">
            {pageData?.congressBannerText && (
              <p className="text-sm font-medium text-deep/80">
                {pageData.congressBannerText}
              </p>
            )}
            {quickLinks.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-3">
                {quickLinks.map((item) => (
                  <LinkButton
                    key={item._key || item.href}
                    href={item.href}
                    variant={item.isPrimary ? "primary" : "ghost"}
                    className="px-5 py-2 text-xs"
                  >
                    {item.label}
                  </LinkButton>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <AboutSection facts={factsData} stages={stagesData} pageData={pageData} />
      <TimelineSection
        events={timelineData}
        heading={{
          eyebrow: pageData?.timelineEyebrow,
          title: pageData?.timelineTitle,
        }}
      />
      <ProgrammeSection
        speakers={speakersData}
        tracks={tracksData}
        heading={{
          eyebrow: pageData?.programmeEyebrow,
          title: pageData?.programmeTitle,
        }}
      />
      <ContactSection
        settings={settingsData}
        heading={{
          eyebrow: pageData?.contactEyebrow,
          title: pageData?.contactTitle,
          subtitle: pageData?.contactSubtitle,
        }}
      />
    </main>
  );
}
