import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioData, Project, savePortfolioData } from "@/lib/portfolio-store";

export async function GET() {
  const data = await getPortfolioData();
  return NextResponse.json(data.projects);
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const data = await getPortfolioData();

    const newProject: Project = {
      id: `proj-${Date.now()}`,
      title: String(body.title || "Untitled Project"),
      description: String(body.description || ""),
      image: String(body.image || ""),
      techStack: Array.isArray(body.techStack) ? body.techStack : [],
      liveUrl: body.liveUrl ? String(body.liveUrl) : "",
      githubUrl: body.githubUrl ? String(body.githubUrl) : "",
      isMain: Boolean(body.isMain),
      createdAt: new Date().toISOString(),
    };

    if (newProject.isMain) {
      data.projects = data.projects.map((p) => ({ ...p, isMain: false }));
    }

    data.projects.unshift(newProject);
    await savePortfolioData(data);
    return NextResponse.json(newProject, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create project" }, { status: 400 });
  }
}
