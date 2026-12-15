import Navbar from "@/components/Navbar";
import ContactSection from "@/components/Contact/ContactSection";
import { safeSanityFetch } from "@/sanity/lib/client";
import {
  CONTACT_PAGE_QUERY,
  SITE_SETTINGS_QUERY,
  type ContactPageData,
  type SiteSettingsData,
} from "@/sanity/lib/queries";

export const metadata = {
  title: "Contact Us",
};

export const revalidate = 60;

export default async function ContactPage() {
  const [contactPage, settingsData] = await Promise.all([
    safeSanityFetch<ContactPageData>(CONTACT_PAGE_QUERY, {}, ["contactPage"]),
    safeSanityFetch<SiteSettingsData>(SITE_SETTINGS_QUERY, {}, ["siteSettings"]),
  ]);

  return (
    <main className="min-h-screen bg-paper flex flex-col">
      <Navbar
        title={settingsData?.organizationName || settingsData?.title}
        logoUrl={settingsData?.logoUrl}
      />
      <div className="flex-1">
        <ContactSection settings={settingsData} heading={contactPage || undefined} />
      </div>
    </main>
  );
}
