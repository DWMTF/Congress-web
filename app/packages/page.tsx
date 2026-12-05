import PackagesSection from "@/components/Packages/PackagesSection";
import Navbar from "@/components/Navbar";
import { safeSanityFetch } from "@/sanity/lib/client";
import { SITE_SETTINGS_QUERY, type SiteSettingsData } from "@/sanity/lib/queries";

export const metadata = { title: "Packages" };

export const revalidate = 60;

export default async function PackagesPage() {
  const settings = await safeSanityFetch<SiteSettingsData>(
    SITE_SETTINGS_QUERY,
    {},
    ["siteSettings"]
  );

  return (
    <main className="min-h-screen bg-paper">
      <Navbar title={settings?.title} logoUrl={settings?.logoUrl} />
      <PackagesSection />
    </main>
  );
}
