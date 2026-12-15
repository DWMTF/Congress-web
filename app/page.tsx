import Navbar from "@/components/Navbar";
import FoundationHero from "@/components/Home/FoundationHero";
import FoundationIntro from "@/components/Home/FoundationIntro";
import ActivitiesHighlight from "@/components/Home/ActivitiesHighlight";
import ContactSection from "@/components/Contact/ContactSection";
import { safeSanityFetch } from "@/sanity/lib/client";
import {
  CONTACT_PAGE_QUERY,
  FOUNDATION_HOME_QUERY,
  SITE_SETTINGS_QUERY,
  type ContactPageData,
  type FoundationHomeData,
  type SiteSettingsData,
} from "@/sanity/lib/queries";

export const revalidate = 60;

export default async function Home() {
  const [foundationHome, settingsData, contactPage] = await Promise.all([
    safeSanityFetch<FoundationHomeData>(FOUNDATION_HOME_QUERY, {}, ["foundationHome"]),
    safeSanityFetch<SiteSettingsData>(SITE_SETTINGS_QUERY, {}, ["siteSettings"]),
    safeSanityFetch<ContactPageData>(CONTACT_PAGE_QUERY, {}, ["contactPage"]),
  ]);

  return (
    <main className="bg-paper">
      <Navbar
        title={settingsData?.organizationName || settingsData?.title}
        logoUrl={settingsData?.logoUrl}
      />
      <FoundationHero data={foundationHome} />
      <FoundationIntro data={foundationHome} />
      <ActivitiesHighlight data={foundationHome} />
      <ContactSection settings={settingsData} heading={contactPage || undefined} />
    </main>
  );
}
