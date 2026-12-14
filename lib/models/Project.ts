import mongoose, { Schema, type Model } from "mongoose";
import type { ProjectData } from "../types";

const ProjectSchema = new Schema<ProjectData>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    shortDescription: { type: String, default: "" },
    content: { type: String, default: "" },
    coverImage: { type: String, default: "/1.png" },
    galleryImages: { type: [String], default: [] },
    liveUrl: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    techStack: { type: [String], default: [] },
    category: { type: String, default: "Web App", trim: true },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ProjectSchema.index({ order: 1, createdAt: -1 });

export const Project: Model<ProjectData> =
  mongoose.models.Project ||
  mongoose.model<ProjectData>("Project", ProjectSchema);
