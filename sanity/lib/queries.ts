import type { Image } from "sanity";

export interface HeroData {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  countdownDate?: string;
  videoFileUrl?: string;
  videoUrl?: string;
  registerButtonText?: string;
  sponsorButtonText?: string;
}

export interface SpeakerData {
  _id: string;
  name: string;
  title: string;
  bio: string;
  image?: Image;
  order?: number;
}

export interface ProgrammeTrackData {
  _id: string;
  number: string;
  title: string;
  description: string;
  iconType?: string;
  order?: number;
}

export interface TimelineEventData {
  _id: string;
  yearOrMonth: string;
  title: string;
  description: string;
  image?: Image;
  order?: number;
}

export interface PressAssetData {
  _id: string;
  title: string;
  description: string;
  fileUrl?: string;
  externalUrl?: string;
  customSize?: string;
  iconType?: string;
  order?: number;
}

export interface SponsorshipTierData {
  _id: string;
  name: string;
  badge?: string;
  price: string;
  description?: string;
  highlight?: boolean;
  iconType?: string;
  features?: string[];
  order?: number;
}

export interface SponsorshipPillarData {
  _id: string;
  title: string;
  subtitle: string;
  description: string;
  iconType?: string;
  order?: number;
}

export interface StageData {
  _id: string;
  label: string;
  title: string;
  year: string;
  description: string;
  image?: Image;
  order?: number;
}

export interface NeuroscienceFactData {
  _id: string;
  title: string;
  text: string;
  iconType?: string;
  order?: number;
}

export interface SiteSettingsData {
  title?: string;
  logo?: Image;
  logoUrl?: string;
  favicon?: Image;
  faviconUrl?: string;
  organizationName?: string;
  registrationNumber?: string;
  footerSubtitle?: string;
  footerCopyright?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  twitterUrl?: string;
  linkedinUrl?: string;
  contactEmail?: string;
  contactPhone?: string;
  contactAddress?: string;
  mapLocationQuery?: string;
  newsletterEyebrow?: string;
  newsletterDescription?: string;
  newsletterSuccessMessage?: string;
  partnershipsOfficeTitle?: string;
  partnershipsOfficeSubtitle?: string;
  partnershipsEmail?: string;
  partnershipsPhone?: string;
  partnershipsHours?: string;
  prospectusFileUrl?: string;
  prospectusExternalUrl?: string;
  prospectusButtonLabel?: string;
  mediaContactName?: string;
  mediaContactEmail?: string;
  mediaContactPhone?: string;
  mediaContactResponseTime?: string;
}

export interface CongressQuickLink {
  _key?: string;
  label: string;
  href: string;
  isPrimary?: boolean;
}

export interface HomePageData {
  congressBannerText?: string;
  congressQuickLinks?: CongressQuickLink[];
  neuroscienceEyebrow?: string;
  neuroscienceTitle?: string;
  neuroscienceSubtitle?: string;
  stagesEyebrow?: string;
  stagesTitle?: string;
  timelineEyebrow?: string;
  timelineTitle?: string;
  programmeEyebrow?: string;
  programmeTitle?: string;
  contactEyebrow?: string;
  contactTitle?: string;
  contactSubtitle?: string;
}

export interface PressPageData {
  heroEyebrow?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  videoFileUrl?: string;
  videoUrl?: string;
}

export interface SponsorshipPageData {
  heroEyebrow?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  videoFileUrl?: string;
  videoUrl?: string;
  partnerButtonText?: string;
  tiersButtonText?: string;
  whatIsCongressEyebrow?: string;
  whatIsCongressTitle?: string;
  whatIsCongressSubtitle?: string;
  manifestoQuote?: string;
  manifestoAttribution?: string;
  tiersEyebrow?: string;
  tiersTitle?: string;
  tiersSubtitle?: string;
  inquiryEyebrow?: string;
  inquiryTitle?: string;
  inquirySubtitle?: string;
  inquiryFormTitle?: string;
  inquiryFormSubtitle?: string;
  inquirySuccessTitle?: string;
  inquirySuccessMessage?: string;
}

export interface FoundationIntroPillar {
  _key?: string;
  iconType?: "waves" | "leaf" | "mountain" | "heartHandshake";
  title: string;
  description: string;
}

export interface FoundationHomeData {
  heroEyebrow?: string;
  heroHeadline?: string;
  heroSubheadline?: string;
  heroVideoFileUrl?: string;
  heroVideoUrl?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  introEyebrow?: string;
  introText?: string;
  introPillars?: FoundationIntroPillar[];
  activitiesEyebrow?: string;
  activitiesTitle?: string;
  activitiesSubtitle?: string;
  featuredBadge?: string;
  featuredSectionLabel?: string;
  featuredTitle?: string;
  featuredDescription?: string;
  featuredImage?: Image;
  featuredLocationTag?: string;
  featuredCaption?: string;
  featuredPrimaryCtaLabel?: string;
  featuredPrimaryCtaHref?: string;
  featuredSecondaryCtaLabel?: string;
  featuredSecondaryCtaHref?: string;
  ramayanaHighlightTitle?: string;
  ramayanaHighlightDescription?: string;
  ramayanaCtaLabel?: string;
  ramayanaCtaHref?: string;
  aquaticHighlightTitle?: string;
  aquaticHighlightDescription?: string;
  aquaticCtaLabel?: string;
  aquaticCtaHref?: string;
}

export interface MissionObjective {
  _key?: string;
  number?: string;
  iconType?: "leaf" | "microscope" | "heartPulse" | "compass" | "users";
  title: string;
  description: string;
}

export interface AboutPageData {
  heroEyebrow?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  whoWeAreEyebrow?: string;
  whoWeAreTitle?: string;
  whoWeAreBody?: string;
  philosophyEyebrow?: string;
  philosophyTitle?: string;
  philosophyBody?: string;
  visionTitle?: string;
  visionBody?: string;
  missionEyebrow?: string;
  missionTitle?: string;
  missionSubtitle?: string;
  missionObjectives?: MissionObjective[];
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export interface ProjectsPageData {
  heroEyebrow?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  flagshipNavLabel?: string;
  heritageNavLabel?: string;
  ecologyNavLabel?: string;
  flagshipEyebrow?: string;
  flagshipTitle?: string;
  heritageEyebrow?: string;
  heritageTitle?: string;
  ecologyEyebrow?: string;
  ecologyTitle?: string;
}

export interface ProjectSecondaryLink {
  _key?: string;
  label: string;
  href: string;
}

export interface ProjectItemData {
  _id: string;
  category: "flagship" | "heritage" | "ecology";
  title: string;
  badge?: string;
  iconType?:
    | "calendar"
    | "compass"
    | "music"
    | "waves"
    | "heartHandshake"
    | "trees"
    | "bookOpen";
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLinks?: ProjectSecondaryLink[];
  image?: Image;
  order?: number;
}

export interface GalleryCategoryConfig {
  _key?: string;
  key: "landscapes" | "ramayana" | "aquatic" | "community";
  label: string;
  description: string;
}

export interface GalleryPageData {
  heroEyebrow?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  allFilterLabel?: string;
  emptyStateMessage?: string;
  categories?: GalleryCategoryConfig[];
}

export interface GalleryItemData {
  _id: string;
  category: "landscapes" | "ramayana" | "aquatic" | "community";
  title: string;
  caption?: string;
  location?: string;
  image?: Image;
  order?: number;
}

export interface GovernancePageData {
  heroEyebrow?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  executiveEyebrow?: string;
  executiveTitle?: string;
  executiveDescription?: string;
  managementEyebrow?: string;
  managementTitle?: string;
  managementDescription?: string;
  advisoryEyebrow?: string;
  advisoryTitle?: string;
  advisoryDescription?: string;
}

export interface LeadershipMemberData {
  _id: string;
  tier: "executive" | "management" | "advisory";
  name: string;
  role: string;
  affiliation?: string;
  photo?: Image;
  order?: number;
}

export interface ContactPageData {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  cardEyebrow?: string;
}

export const HERO_QUERY = `*[_type == "heroSection"][0]{
  eyebrow,
  title,
  subtitle,
  countdownDate,
  "videoFileUrl": videoFile.asset->url,
  videoUrl,
  registerButtonText,
  sponsorButtonText
}`;

export const SPEAKERS_QUERY = `*[_type == "speaker"] | order(order asc) {
  _id,
  name,
  title,
  bio,
  image,
  order
}`;

export const TRACKS_QUERY = `*[_type == "programmeTrack"] | order(order asc) {
  _id,
  number,
  title,
  description,
  iconType,
  order
}`;

export const TIMELINE_QUERY = `*[_type == "timelineEvent"] | order(order asc) {
  _id,
  yearOrMonth,
  title,
  description,
  image,
  order
}`;

export const PRESS_ASSETS_QUERY = `*[_type == "pressAsset"] | order(order asc) {
  _id,
  title,
  description,
  "fileUrl": file.asset->url,
  externalUrl,
  customSize,
  iconType,
  order
}`;

export const SPONSORSHIP_QUERY = `*[_type == "sponsorshipTier"] | order(order asc) {
  _id,
  name,
  badge,
  price,
  description,
  highlight,
  iconType,
  features,
  order
}`;

export const SPONSORSHIP_PILLARS_QUERY = `*[_type == "sponsorshipPillar"] | order(order asc) {
  _id,
  title,
  subtitle,
  description,
  iconType,
  order
}`;

export const STAGES_QUERY = `*[_type == "stage"] | order(order asc) {
  _id,
  label,
  title,
  year,
  description,
  image,
  order
}`;

export const FACTS_QUERY = `*[_type == "neuroscienceFact"] | order(order asc) {
  _id,
  title,
  text,
  iconType,
  order
}`;

export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  title,
  logo,
  "logoUrl": logo.asset->url,
  favicon,
  "faviconUrl": favicon.asset->url,
  organizationName,
  registrationNumber,
  footerSubtitle,
  footerCopyright,
  instagramUrl,
  facebookUrl,
  twitterUrl,
  linkedinUrl,
  contactEmail,
  contactPhone,
  contactAddress,
  mapLocationQuery,
  newsletterEyebrow,
  newsletterDescription,
  newsletterSuccessMessage,
  partnershipsOfficeTitle,
  partnershipsOfficeSubtitle,
  partnershipsEmail,
  partnershipsPhone,
  partnershipsHours,
  "prospectusFileUrl": prospectusFile.asset->url,
  prospectusExternalUrl,
  prospectusButtonLabel,
  mediaContactName,
  mediaContactEmail,
  mediaContactPhone,
  mediaContactResponseTime
}`;

export const HOME_PAGE_QUERY = `*[_type == "homePage" && _id == "homePage"][0]{
  congressBannerText,
  congressQuickLinks,
  neuroscienceEyebrow,
  neuroscienceTitle,
  neuroscienceSubtitle,
  stagesEyebrow,
  stagesTitle,
  timelineEyebrow,
  timelineTitle,
  programmeEyebrow,
  programmeTitle,
  contactEyebrow,
  contactTitle,
  contactSubtitle
}`;

export const PRESS_PAGE_QUERY = `*[_type == "pressPage"][0]{
  heroEyebrow,
  heroTitle,
  heroSubtitle,
  "videoFileUrl": videoFile.asset->url,
  videoUrl
}`;

export const SPONSORSHIP_PAGE_QUERY = `*[_type == "sponsorshipPage"][0]{
  heroEyebrow,
  heroTitle,
  heroSubtitle,
  "videoFileUrl": videoFile.asset->url,
  videoUrl,
  partnerButtonText,
  tiersButtonText,
  whatIsCongressEyebrow,
  whatIsCongressTitle,
  whatIsCongressSubtitle,
  manifestoQuote,
  manifestoAttribution,
  tiersEyebrow,
  tiersTitle,
  tiersSubtitle,
  inquiryEyebrow,
  inquiryTitle,
  inquirySubtitle,
  inquiryFormTitle,
  inquiryFormSubtitle,
  inquirySuccessTitle,
  inquirySuccessMessage
}`;

export const FOUNDATION_HOME_QUERY = `*[_type == "foundationHome"][0]{
  heroEyebrow,
  heroHeadline,
  heroSubheadline,
  "heroVideoFileUrl": heroVideoFile.asset->url,
  heroVideoUrl,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  introEyebrow,
  introText,
  introPillars,
  activitiesEyebrow,
  activitiesTitle,
  activitiesSubtitle,
  featuredBadge,
  featuredSectionLabel,
  featuredTitle,
  featuredDescription,
  featuredImage,
  featuredLocationTag,
  featuredCaption,
  featuredPrimaryCtaLabel,
  featuredPrimaryCtaHref,
  featuredSecondaryCtaLabel,
  featuredSecondaryCtaHref,
  ramayanaHighlightTitle,
  ramayanaHighlightDescription,
  ramayanaCtaLabel,
  ramayanaCtaHref,
  aquaticHighlightTitle,
  aquaticHighlightDescription,
  aquaticCtaLabel,
  aquaticCtaHref
}`;

export const ABOUT_PAGE_QUERY = `*[_type == "aboutPage"][0]{
  heroEyebrow,
  heroTitle,
  heroSubtitle,
  whoWeAreEyebrow,
  whoWeAreTitle,
  whoWeAreBody,
  philosophyEyebrow,
  philosophyTitle,
  philosophyBody,
  visionTitle,
  visionBody,
  missionEyebrow,
  missionTitle,
  missionSubtitle,
  missionObjectives,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref
}`;

export const PROJECTS_PAGE_QUERY = `*[_type == "projectsPage"][0]{
  heroEyebrow,
  heroTitle,
  heroSubtitle,
  flagshipNavLabel,
  heritageNavLabel,
  ecologyNavLabel,
  flagshipEyebrow,
  flagshipTitle,
  heritageEyebrow,
  heritageTitle,
  ecologyEyebrow,
  ecologyTitle
}`;

export const PROJECTS_QUERY = `*[_type == "projectItem"] | order(order asc) {
  _id,
  category,
  title,
  badge,
  iconType,
  description,
  ctaLabel,
  ctaHref,
  secondaryLinks,
  image,
  order
}`;

export const GALLERY_PAGE_QUERY = `*[_type == "galleryPage"][0]{
  heroEyebrow,
  heroTitle,
  heroSubtitle,
  allFilterLabel,
  emptyStateMessage,
  categories
}`;

export const GALLERY_QUERY = `*[_type == "galleryItem"] | order(order asc) {
  _id,
  category,
  title,
  caption,
  location,
  image,
  order
}`;

export const GOVERNANCE_PAGE_QUERY = `*[_type == "governancePage"][0]{
  heroEyebrow,
  heroTitle,
  heroSubtitle,
  executiveEyebrow,
  executiveTitle,
  executiveDescription,
  managementEyebrow,
  managementTitle,
  managementDescription,
  advisoryEyebrow,
  advisoryTitle,
  advisoryDescription
}`;

export const LEADERSHIP_QUERY = `*[_type == "leadershipMember"] | order(order asc) {
  _id,
  tier,
  name,
  role,
  affiliation,
  photo,
  order
}`;

export const CONTACT_PAGE_QUERY = `*[_type == "contactPage"][0]{
  eyebrow,
  title,
  subtitle,
  cardEyebrow
}`;
