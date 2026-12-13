import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioData, savePortfolioData } from "@/lib/portfolio-store";

export async function GET() {
  const data = await getPortfolioData();
  return NextResponse.json(data);
}

export async function PUT(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const current = await getPortfolioData();
    const updated = {
      ...current,
      name: body.name ?? current.name,
      title: body.title ?? current.title,
      bio: body.bio ?? current.bio,
      profileImage: body.profileImage ?? current.profileImage,
      profileImages: Array.isArray(body.profileImages)
        ? body.profileImages.slice(0, 4)
        : current.profileImages ?? [],
      resumeUrl: body.resumeUrl ?? current.resumeUrl,
      email: body.email ?? current.email,
      github: body.github ?? current.github,
      linkedin: body.linkedin ?? current.linkedin,
      twitter: body.twitter ?? current.twitter,
      instagram: body.instagram ?? current.instagram,
      facebook: body.facebook ?? current.facebook,
      whatsapp: body.whatsapp ?? current.whatsapp,
      skills: Array.isArray(body.skills) ? body.skills : current.skills,
      experiences: Array.isArray(body.experiences)
        ? body.experiences
        : current.experiences ?? [],
    };
    await savePortfolioData(updated);
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Failed to update portfolio" }, { status: 400 });
  }
}
