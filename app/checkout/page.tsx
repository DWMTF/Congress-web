import CheckoutSection from "@/components/Checkout/CheckoutSection";
import Navbar from "@/components/Navbar";
import { safeSanityFetch } from "@/sanity/lib/client";
import { SITE_SETTINGS_QUERY, type SiteSettingsData } from "@/sanity/lib/queries";

export const metadata = { title: "Checkout" };

export const revalidate = 60;

export default async function CheckoutPage() {
  const settings = await safeSanityFetch<SiteSettingsData>(
    SITE_SETTINGS_QUERY,
    {},
    ["siteSettings"]
  );

  return (
    <main className="min-h-screen bg-paper">
      <Navbar title={settings?.title} logoUrl={settings?.logoUrl} />
      <CheckoutSection />
    </main>
  );
}
