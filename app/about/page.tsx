import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutFoundationView from "@/components/AboutFoundation/AboutFoundationView";
import { safeSanityFetch } from "@/sanity/lib/client";
import {
  ABOUT_PAGE_QUERY,
  SITE_SETTINGS_QUERY,
  type AboutPageData,
  type SiteSettingsData,
} from "@/sanity/lib/queries";

export const metadata = {
  title: "About Us",
  description:
    "Learn about the Deraniyagala Water Mountain Tourism Foundation, our legal mandate, Blue Minds & Eco-Holism philosophy, vision, and five core objectives.",
};

export const revalidate = 60;

export default async function AboutPage() {
  const [aboutData, settingsData] = await Promise.all([
    safeSanityFetch<AboutPageData>(ABOUT_PAGE_QUERY, {}, ["aboutPage"]),
    safeSanityFetch<SiteSettingsData>(SITE_SETTINGS_QUERY, {}, ["siteSettings"]),
  ]);

  return (
    <main className="min-h-screen bg-paper flex flex-col">
      <Navbar
        title={settingsData?.organizationName || settingsData?.title}
        logoUrl={settingsData?.logoUrl}
      />
      <div className="flex-1">
        <AboutFoundationView data={aboutData} />
      </div>
      <Footer settings={settingsData} />
    </main>
  );
}
