import fs from "fs/promises";
import path from "path";
import { connectDB } from "@/lib/mongodb";
import { PortfolioModel } from "@/models/Portfolio";

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  isMain?: boolean;
  createdAt: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  type: "experience" | "education";
}

export interface PortfolioData {
  name: string;
  title: string;
  bio: string;
  profileImage: string;
  profileImages?: string[];
  resumeUrl: string;
  email: string;
  github: string;
  linkedin: string;
  twitter: string;
  instagram?: string;
  facebook?: string;
  whatsapp?: string;
  skills: string[];
  experiences?: ExperienceItem[];
  projects: Project[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "portfolio.json");

const DEFAULT_DATA: PortfolioData = {
  name: "Abhas",
  title: "Full-Stack Developer & UI/UX Enthusiast",
  bio: "I build fast, accessible, and visually refined web applications using Next.js, TypeScript, and modern backend architectures.",
  profileImage: "",
  resumeUrl: "",
  email: process.env.SOCIAL_EMAIL || "abhashpandey8960@gmail.com",
  github: process.env.SOCIAL_GITHUB || "https://github.com/Abhash8960",
  linkedin:
    process.env.SOCIAL_LINKEDIN ||
    "https://www.linkedin.com/in/abhash-pandey-731066199/",
  twitter: process.env.SOCIAL_TWITTER || "https://x.com/abhash_pandey95",
  instagram:
    process.env.SOCIAL_INSTAGRAM || "https://www.instagram.com/abhash752/",
  facebook: process.env.SOCIAL_FACEBOOK || "",
  whatsapp: process.env.SOCIAL_WHATSAPP || "https://wa.me/917565909169",
  skills: [
    "HTML",
    "CSS",
    "Tailwind CSS",
    "shadcn/ui",
    "Material UI",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "MongoDB",
    "PostgreSQL",
    "Stripe",
    "Razorpay",
    "AWS",
  ],
  experiences: [],
  projects: [
    {
      id: "proj-satashi",
      title: "Satashi",
      description:
        "Full-stack web platform built with modern React/Next.js architecture, responsive UI, and scalable backend services.",
      image: "",
      techStack: ["Next.js", "React", "Tailwind CSS", "Node.js", "MongoDB"],
      liveUrl: "https://satashi.in/",
      githubUrl: "",
      isMain: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "proj-scalefyn",
      title: "Scalefyn",
      description:
        "Business and growth platform featuring clean UI, fast performance, and modern full-stack integration.",
      image: "",
      techStack: ["Next.js", "Tailwind CSS", "Node.js", "PostgreSQL"],
      liveUrl: "https://scalefyn.com/",
      githubUrl: "",
      isMain: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: "proj-sofoup",
      title: "Sofoup",
      description:
        "Interactive web application for Sofopeers with streamlined workflows and responsive design.",
      image: "",
      techStack: ["React", "Express", "MongoDB", "Tailwind CSS"],
      liveUrl: "https://sofoup.sofopeers.com/",
      githubUrl: "",
      isMain: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: "proj-xpulse",
      title: "Xpulse UK",
      description:
        "Modern web platform engineered for speed, accessibility, and seamless user experience.",
      image: "",
      techStack: ["Next.js", "React", "AWS", "Tailwind CSS"],
      liveUrl: "https://www.xpulse.uk/",
      githubUrl: "",
      isMain: false,
      createdAt: new Date().toISOString(),
    },
  ],
};

async function ensureDataFile(): Promise<void> {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(DEFAULT_DATA, null, 2), "utf-8");
  }
}

export async function getPortfolioData(): Promise<PortfolioData> {
  if (process.env.MONGODB_URI) {
    try {
      await connectDB();
      let doc = await PortfolioModel.findOne().lean();
      if (!doc) {
        await PortfolioModel.create(DEFAULT_DATA);
        doc = await PortfolioModel.findOne().lean();
      }
      if (doc) {
        const parsed = JSON.parse(JSON.stringify(doc)) as PortfolioData;
        return {
          ...DEFAULT_DATA,
          ...parsed,
          instagram: parsed.instagram || DEFAULT_DATA.instagram,
          facebook: parsed.facebook || DEFAULT_DATA.facebook,
        };
      }
    } catch (err) {
      console.error("MongoDB read failed, falling back to JSON:", err);
    }
  }

  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  return JSON.parse(raw.replace(/^\uFEFF/, "")) as PortfolioData;
}

export async function savePortfolioData(data: PortfolioData): Promise<PortfolioData> {
  if (process.env.MONGODB_URI) {
    try {
      await connectDB();
      const updated = await PortfolioModel.findOneAndUpdate(
        {},
        { $set: data },
        { new: true, upsert: true }
      ).lean();
      if (updated) {
        return JSON.parse(JSON.stringify(updated)) as PortfolioData;
      }
    } catch (err) {
      console.error("MongoDB write failed, falling back to JSON:", err);
    }
  }

  await ensureDataFile();
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
  return data;
}
