import mongoose, { Schema, type Model } from "mongoose";
import type { ExperienceItem, PortfolioData, Project } from "@/lib/portfolio-store";

const ExperienceSchema = new Schema<ExperienceItem>(
  {
    id: { type: String, required: true },
    role: { type: String, required: true },
    company: { type: String, required: true },
    period: { type: String, default: "" },
    description: { type: String, default: "" },
    type: { type: String, enum: ["experience", "education"], default: "experience" },
  },
  { _id: false }
);

const ProjectSchema = new Schema<Project>(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    techStack: { type: [String], default: [] },
    liveUrl: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    isMain: { type: Boolean, default: false },
    createdAt: { type: String, required: true },
  },
  { _id: false }
);

const PortfolioSchema = new Schema<PortfolioData>(
  {
    name: { type: String, required: true },
    title: { type: String, required: true },
    bio: { type: String, default: "" },
    profileImage: { type: String, default: "" },
    profileImages: { type: [String], default: [] },
    resumeUrl: { type: String, default: "" },
    email: { type: String, default: "" },
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    twitter: { type: String, default: "" },
    instagram: { type: String, default: "" },
    facebook: { type: String, default: "" },
    whatsapp: { type: String, default: "" },
    skills: { type: [String], default: [] },
    experiences: { type: [ExperienceSchema], default: [] },
    projects: { type: [ProjectSchema], default: [] },
  },
  { timestamps: true }
);

export const PortfolioModel: Model<PortfolioData> =
  mongoose.models.Portfolio ||
  mongoose.model<PortfolioData>("Portfolio", PortfolioSchema);
