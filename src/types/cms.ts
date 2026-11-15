export type AspectRatioOption = 'original' | '1:1' | '4:5' | '3:2' | '16:9' | '9:16';
export type ObjectPositionOption = 'center' | 'left' | 'right' | 'top' | 'bottom' | 'custom';
export type ObjectFitOption = 'cover' | 'contain';
export type CornerRadiusOption = 'square' | 'slightly-rounded' | 'rounded' | 'full';

export interface MediaAsset {
  id: string;
  filePath: string;
  mediaType: 'image' | 'video';
  videoSource?: 'upload' | 'youtube' | 'gdrive' | 'external';
  thumbnailPath?: string;
  duration?: string;
  title: string;
  caption: string;
  altText: string;
  description: string;
  category: string;
  journeyDay: number | null;
  dateLabel: string;
  isPlaceholder: boolean;
  aspectRatio: AspectRatioOption;
  objectPosition: ObjectPositionOption;
  focalX: number;
  focalY: number;
  objectFit: ObjectFitOption;
  zoom: number;
  cornerRadius: CornerRadiusOption;
  displayOrder: number;
  isFeatured: boolean;
  isPublished: boolean;
  createdAt: string;
}

export interface JourneyDay {
  dayNumber: number;
  slug: string;
  title: string;
  date: string;
  location: string;
  introduction: string;
  experience: string;
  imagePosition: 'left' | 'right';
  galleryLayout: 'masonry' | 'two-column' | 'full-width' | 'portrait' | 'featured';
  featuredImageId: string | null;
  observations: string;
  learnings: string;
  managementConcepts: string;
  reflection: string;
  isPlaceholder: boolean;
  isPublished: boolean;
  updatedAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  group: 'founder' | 'ngo' | 'student';
  bio: string;
  responsibility: string;
  imageId: string | null;
  displayOrder: number;
  isPublished: boolean;
}

export interface PageSection {
  id: string;
  key: 'hero' | 'intro' | 'journey' | 'featured' | 'mission' | 'video' | 'closing';
  label: string;
  kicker: string;
  heading: string;
  subheading: string;
  description: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
  imageId: string | null;
  layout: 'masonry' | 'uniform' | 'featured' | 'default';
  isEnabled: boolean;
  displayOrder: number;
}

export interface CustomContentBlock {
  id: string;
  page: 'home' | 'about' | 'project';
  kicker: string;
  heading: string;
  body: string;
  displayOrder: number;
  isPublished: boolean;
}

export interface AreaOfWork {
  id: string;
  title: string;
  description: string;
  confirmed: boolean;
}

export interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
}

export interface VerifiedStat {
  id: string;
  label: string;
  value: string;
}

export interface NgoProfile {
  name: string;
  establishedYear: string;
  establishedNote: string;
  location: string;
  focusSummary: string;
  introduction: string;
  missionStatement: string;
  storyHeading: string;
  storyContent: string;
  storyNote: string;
  environmentNote: string;
  heroImageId: string | null;
  storyImageId: string | null;
  areasOfWork: AreaOfWork[];
  workingProcess: ProcessStep[];
  workingProcessDisclaimer: string;
  verifiedStats: VerifiedStat[];
}

export interface FounderProfile {
  name: string;
  nameNote: string;
  role: string;
  imageId: string | null;
  biography: string;
  motivation: string;
  contributions: string;
}

export interface ProjectDocSection {
  id: string;
  key: string;
  number: string;
  title: string;
  content: string;
  isPublished: boolean;
}

export interface ProjectDoc {
  collegeName: string;
  courseName: string;
  studentNames: string;
  studentImageId: string | null;
  facultyCoordinator: string;
  projectDuration: string;
  submissionDate: string;
  sections: ProjectDocSection[];
}

export interface SiteSettings {
  siteTitle: string;
  siteTagline: string;
  logoUrl: string;
  faviconUrl: string;
  footerDescription: string;
  disclaimer: string;
  locationText: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
    website?: string;
  };
  seoTitle: string;
  seoDescription: string;
  copyrightText: string;
}

export interface ActivityLogEntry {
  id: string;
  action: string;
  detail: string;
  timestamp: string;
}

export interface CmsPublicData {
  siteSettings: SiteSettings;
  ngoProfile: NgoProfile;
  founderProfile: FounderProfile;
  pageSections: PageSection[];
  customBlocks: CustomContentBlock[];
  journeyDays: JourneyDay[];
  mediaAssets: MediaAsset[];
  teamMembers: TeamMember[];
  galleryCategories: string[];
  projectDoc: ProjectDoc;
}

export interface CmsAdminData extends CmsPublicData {
  activityLog: ActivityLogEntry[];
  stats: {
    totalPhotos: number;
    totalVideos: number;
    publishedDays: number;
    draftDays: number;
    teamCount: number;
    publishedMedia: number;
    draftMedia: number;
  };
}
