import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsShowcase from "@/components/Projects/ProjectsShowcase";
import { safeSanityFetch } from "@/sanity/lib/client";
import {
  PROJECTS_PAGE_QUERY,
  PROJECTS_QUERY,
  SITE_SETTINGS_QUERY,
  type ProjectItemData,
  type ProjectsPageData,
  type SiteSettingsData,
} from "@/sanity/lib/queries";

export const metadata = {
  title: "Our Projects",
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const [pageData, projectsData, settingsData] = await Promise.all([
    safeSanityFetch<ProjectsPageData>(PROJECTS_PAGE_QUERY, {}, ["projectsPage"]),
    safeSanityFetch<ProjectItemData[]>(PROJECTS_QUERY, {}, ["projectItem"]),
    safeSanityFetch<SiteSettingsData>(SITE_SETTINGS_QUERY, {}, ["siteSettings"]),
  ]);

  return (
    <main className="min-h-screen bg-paper flex flex-col">
      <Navbar
        title={settingsData?.organizationName || settingsData?.title}
        logoUrl={settingsData?.logoUrl}
      />
      <div className="flex-1">
        <ProjectsShowcase pageData={pageData} projects={projectsData} />
      </div>
      <Footer settings={settingsData} />
    </main>
  );
}
