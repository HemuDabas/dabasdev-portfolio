import mongoose, { Schema, type Model } from "mongoose";
import type { SiteProfileData } from "../types";

const ExperienceSchema = new Schema(
  {
    role: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    duration: { type: String, default: "", trim: true },
    summary: { type: String, default: "" },
    highlights: { type: [String], default: [] },
  },
  { _id: false }
);

const QualificationSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    year: { type: String, default: "", trim: true },
    institution: { type: String, default: "", trim: true },
    location: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const PersonalDetailSchema = new Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const BentoStatSchema = new Schema(
  {
    value: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const ResumeLinkSchema = new Schema(
  {
    label: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const SkillSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    percentage: { type: Number, required: true, min: 0, max: 100 },
    category: { type: String, default: "General", trim: true },
    icon: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const HeroTechItemSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    icon: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const SocialLinkSchema = new Schema(
  {
    platform: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const ProjectSliderSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    tag: { type: String, default: "Recent Project", trim: true },
    overview: { type: String, default: "" },
    image: { type: String, required: true, trim: true },
    projectSlug: { type: String, default: "", trim: true },
    liveUrl: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const SiteProfileSchema = new Schema<SiteProfileData>(
  {
    brandName: { type: String, default: "LIONTECH" },
    brandLogo: { type: String, default: "/liontech-logo.jpg" },
    brandSubtitle: { type: String, default: "Insights for the Digital Age" },
    defaultTheme: {
      type: String,
      enum: ["dark", "light", "gold"],
      default: "dark",
    },
    availabilityText: { type: String, default: "Available for Work" },
    heroGreeting: { type: String, default: "Kuldeep Dabas" },
    heroRole: { type: String, default: "Full-Stack Developer" },
    heroTagline: { type: String, default: "" },
    heroTechStack: { type: [String], default: [] },
    heroTechStackItems: { type: [HeroTechItemSchema], default: [] },
    heroVideoUrl: { type: String, default: "" },
    heroPrimaryCta: { type: String, default: "Get in Touch" },
    heroSecondaryCta: { type: String, default: "Selected Work" },
    resumeUrl: { type: String, default: "" },
    resumeLinks: { type: [ResumeLinkSchema], default: [] },
    locationBadge: { type: String, default: "Based in New Delhi, IN / UTC+5:30" },
    versionBadge: { type: String, default: "v2.0.0" },
    bentoStats: { type: [BentoStatSchema], default: [] },
    aboutHeading: { type: String, default: "About & Engineering" },
    aboutSubtitle: { type: String, default: "" },
    introTitle: { type: String, default: "" },
    introBody: { type: String, default: "" },
    expertiseTitle: { type: String, default: "" },
    expertiseBody: { type: String, default: "" },
    expertisePoints: { type: [String], default: [] },
    profileImage: { type: String, default: "/img2.webp" },
    experiences: { type: [ExperienceSchema], default: [] },
    qualifications: { type: [QualificationSchema], default: [] },
    personalDetails: { type: [PersonalDetailSchema], default: [] },
    skillsHeading: { type: String, default: "Architecture & Stack" },
    skillsSubtitle: { type: String, default: "" },
    skillCategories: { type: [String], default: [] },
    skills: { type: [SkillSchema], default: [] },
    portfolioHeading: { type: String, default: "Selected Systems & Work" },
    portfolioSubtitle: { type: String, default: "" },
    projectCategories: { type: [String], default: [] },
    sliderHeading: { type: String, default: "Recent Project Showcase" },
    sliderSubtitle: { type: String, default: "" },
    projectSlider: { type: [ProjectSliderSchema], default: [] },
    contactHeading: { type: String, default: "Let's Build Something Resilient" },
    contactSubheading: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    location: { type: String, default: "" },
    footerBio: { type: String, default: "" },
    socialLinks: { type: [SocialLinkSchema], default: [] },
    copyrightName: { type: String, default: "Kuldeep Dabas" },
  },
  { timestamps: true }
);

export const SiteProfile: Model<SiteProfileData> =
  mongoose.models.SiteProfile ||
  mongoose.model<SiteProfileData>("SiteProfile", SiteProfileSchema);
