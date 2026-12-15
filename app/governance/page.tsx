import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GovernanceDirectory from "@/components/Governance/GovernanceDirectory";
import { safeSanityFetch } from "@/sanity/lib/client";
import {
  GOVERNANCE_PAGE_QUERY,
  LEADERSHIP_QUERY,
  SITE_SETTINGS_QUERY,
  type GovernancePageData,
  type LeadershipMemberData,
  type SiteSettingsData,
} from "@/sanity/lib/queries";

export const metadata = {
  title: "Governance & Leadership",
};

export const revalidate = 60;

export default async function GovernancePage() {
  const [pageData, members, settingsData] = await Promise.all([
    safeSanityFetch<GovernancePageData>(GOVERNANCE_PAGE_QUERY, {}, ["governancePage"]),
    safeSanityFetch<LeadershipMemberData[]>(LEADERSHIP_QUERY, {}, ["leadershipMember"]),
    safeSanityFetch<SiteSettingsData>(SITE_SETTINGS_QUERY, {}, ["siteSettings"]),
  ]);

  return (
    <main className="min-h-screen bg-paper flex flex-col">
      <Navbar
        title={settingsData?.organizationName || settingsData?.title}
        logoUrl={settingsData?.logoUrl}
      />
      <div className="flex-1">
        <GovernanceDirectory pageData={pageData} members={members} />
      </div>
      <Footer settings={settingsData} />
    </main>
  );
}
