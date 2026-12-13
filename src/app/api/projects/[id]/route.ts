import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioData, savePortfolioData } from "@/lib/portfolio-store";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();
    const data = await getPortfolioData();

    const idx = data.projects.findIndex((p) => p.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    if (body.isMain === true) {
      data.projects = data.projects.map((p) => ({ ...p, isMain: false }));
    }

    const existing = data.projects[idx];
    data.projects[idx] = {
      ...existing,
      title: body.title ?? existing.title,
      description: body.description ?? existing.description,
      image: body.image ?? existing.image,
      techStack: Array.isArray(body.techStack) ? body.techStack : existing.techStack,
      liveUrl: body.liveUrl ?? existing.liveUrl,
      githubUrl: body.githubUrl ?? existing.githubUrl,
      isMain: body.isMain !== undefined ? Boolean(body.isMain) : existing.isMain,
    };

    await savePortfolioData(data);
    return NextResponse.json(data.projects[idx]);
  } catch {
    return NextResponse.json({ error: "Failed to update project" }, { status: 400 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const data = await getPortfolioData();
  const filtered = data.projects.filter((p) => p.id !== id);
  if (filtered.length === data.projects.length) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  data.projects = filtered;
  await savePortfolioData(data);
  return NextResponse.json({ ok: true });
}
