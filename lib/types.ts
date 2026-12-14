export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  summary: string;
  highlights: string[];
}

export interface QualificationItem {
  title: string;
  year: string;
  institution: string;
  location: string;
}

export interface PersonalDetailItem {
  label: string;
  value: string;
}

export interface BentoStatItem {
  value: string;
  label: string;
}

export interface ResumeLinkItem {
  label: string;
  url: string;
}

export type ThemeMode = "dark" | "light" | "gold";

export interface SkillItem {
  name: string;
  percentage: number;
  category: string;
  icon?: string;
}

export interface HeroTechItem {
  name: string;
  icon?: string;
}

export interface SocialLinkItem {
  platform: string;
  url: string;
}

export interface ProjectSliderItem {
  title: string;
  tag: string;
  overview: string;
  image: string;
  projectSlug: string;
  liveUrl?: string;
}

export interface SiteProfileData {
  _id?: string;
  brandName: string;
  brandLogo: string;
  brandSubtitle: string;
  defaultTheme: ThemeMode;
  availabilityText: string;
  heroGreeting: string;
  heroRole: string;
  heroTagline: string;
  heroTechStack: string[];
  heroTechStackItems?: HeroTechItem[];
  heroVideoUrl: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  resumeUrl: string;
  resumeLinks: ResumeLinkItem[];
  locationBadge: string;
  versionBadge: string;
  bentoStats: BentoStatItem[];
  aboutHeading: string;
  aboutSubtitle: string;
  introTitle: string;
  introBody: string;
  expertiseTitle: string;
  expertiseBody: string;
  expertisePoints: string[];
  profileImage: string;
  experiences: ExperienceItem[];
  qualifications: QualificationItem[];
  personalDetails: PersonalDetailItem[];
  skillsHeading: string;
  skillsSubtitle: string;
  skillCategories?: string[];
  skills: SkillItem[];
  portfolioHeading: string;
  portfolioSubtitle: string;
  projectCategories?: string[];
  sliderHeading?: string;
  sliderSubtitle?: string;
  projectSlider?: ProjectSliderItem[];
  contactHeading: string;
  contactSubheading: string;
  email: string;
  phone: string;
  location: string;
  footerBio: string;
  socialLinks: SocialLinkItem[];
  copyrightName: string;
}

export interface ProjectData {
  _id?: string;
  title: string;
  slug: string;
  shortDescription: string;
  content: string;
  coverImage: string;
  galleryImages: string[];
  liveUrl: string;
  githubUrl: string;
  techStack: string[];
  category: string;
  featured: boolean;
  published: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}
