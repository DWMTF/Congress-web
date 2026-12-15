import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/Gallery/GalleryGrid";
import { safeSanityFetch } from "@/sanity/lib/client";
import {
  GALLERY_PAGE_QUERY,
  GALLERY_QUERY,
  SITE_SETTINGS_QUERY,
  type GalleryItemData,
  type GalleryPageData,
  type SiteSettingsData,
} from "@/sanity/lib/queries";

export const metadata = {
  title: "Gallery",
};

export const revalidate = 60;

export default async function GalleryPage() {
  const [pageData, galleryItems, settingsData] = await Promise.all([
    safeSanityFetch<GalleryPageData>(GALLERY_PAGE_QUERY, {}, ["galleryPage"]),
    safeSanityFetch<GalleryItemData[]>(GALLERY_QUERY, {}, ["galleryItem"]),
    safeSanityFetch<SiteSettingsData>(SITE_SETTINGS_QUERY, {}, ["siteSettings"]),
  ]);

  return (
    <main className="min-h-screen bg-paper flex flex-col">
      <Navbar
        title={settingsData?.organizationName || settingsData?.title}
        logoUrl={settingsData?.logoUrl}
      />
      <div className="flex-1">
        <GalleryGrid pageData={pageData} items={galleryItems} />
      </div>
      <Footer settings={settingsData} />
    </main>
  );
}
