import PackagesSection from "@/components/Packages/PackagesSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
    <main className="min-h-screen bg-paper flex flex-col">
      <Navbar
        title={settings?.organizationName || settings?.title}
        logoUrl={settings?.logoUrl}
      />
      <div className="flex-1">
        <PackagesSection />
      </div>
      <Footer settings={settings} />
    </main>
  );
}
