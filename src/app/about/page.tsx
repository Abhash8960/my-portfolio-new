import { connection } from "next/server";
import {
  BookOpen,
  Briefcase,
  Code2,
  Lightbulb,
  Mail,
  MapPin,
  Users,
} from "lucide-react";
import { getPortfolioData } from "@/lib/portfolio-store";
import { SiteShell } from "@/components/SiteShell";
import { Card, CardContent } from "@/components/ui/card";

const GALLERY_PHOTOS = [
  "/api/media/6b1e39e9207f7cba3b1fb6f4",
  "/api/media/6b1e39e9207f7cba3b1fb6f6",
  "/api/media/6b1e39e9207f7cba3b1fb6f7",
];

export default async function AboutPage() {
  await connection();
  const data = await getPortfolioData();
  const photo = data.profileImages?.[0] || data.profileImage;

  return (
    <SiteShell data={data} active="about">
      <div className="space-y-12">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            About{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Me
            </span>
          </h1>
          <p className="text-sm text-zinc-400">
            Get to know more about me, my journey, and what I do.
          </p>
        </div>

        <div className="grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr]">
          <div className="flex justify-center">
            <div className="relative h-72 w-72 overflow-hidden rounded-3xl border border-violet-500/30 bg-[#120f24] shadow-2xl shadow-violet-900/30 sm:h-80 sm:w-80">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photo}
                  alt={data.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-4xl font-bold text-zinc-400">
                  {data.name.charAt(0)}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="text-xl font-semibold text-violet-400">
              Who Am I?
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
              {data.bio}
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-zinc-300 sm:text-sm">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-violet-400" />
                <span>India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Briefcase className="h-4 w-4 text-violet-400" />
                <span>Available for Remote / Hybrid / Onsite</span>
              </div>
              {data.email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-violet-400" />
                  <span>{data.email}</span>
                </div>
              )}
              {data.linkedin && (
                <a
                  href={data.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition hover:text-white"
                >
                  <span className="text-xs font-bold text-violet-400">in</span>
                  <span className="truncate">
                    {data.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
                  </span>
                </a>
              )}
              {data.github && (
                <a
                  href={data.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition hover:text-white"
                >
                  <svg className="h-4 w-4 fill-violet-400" viewBox="0 0 24 24">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                  <span className="truncate">
                    {data.github.replace(/^https?:\/\/(www\.)?/, "")}
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* 4 Value Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-white/10 bg-white/[0.03] text-center">
            <CardContent className="space-y-2 p-6">
              <Lightbulb className="mx-auto h-6 w-6 text-violet-400" />
              <h3 className="text-sm font-semibold text-white">
                Problem Solving
              </h3>
              <p className="text-xs text-zinc-400">
                Love solving real business problems.
              </p>
            </CardContent>
          </Card>
          <Card className="border-white/10 bg-white/[0.03] text-center">
            <CardContent className="space-y-2 p-6">
              <Code2 className="mx-auto h-6 w-6 text-violet-400" />
              <h3 className="text-sm font-semibold text-white">Clean Code</h3>
              <p className="text-xs text-zinc-400">
                Write maintainable and scalable code.
              </p>
            </CardContent>
          </Card>
          <Card className="border-white/10 bg-white/[0.03] text-center">
            <CardContent className="space-y-2 p-6">
              <Users className="mx-auto h-6 w-6 text-violet-400" />
              <h3 className="text-sm font-semibold text-white">Team Player</h3>
              <p className="text-xs text-zinc-400">
                Collaborate and communicate effectively.
              </p>
            </CardContent>
          </Card>
          <Card className="border-white/10 bg-white/[0.03] text-center">
            <CardContent className="space-y-2 p-6">
              <BookOpen className="mx-auto h-6 w-6 text-violet-400" />
              <h3 className="text-sm font-semibold text-white">
                Continuous Learning
              </h3>
              <p className="text-xs text-zinc-400">
                Always exploring new technologies.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Remaining 3 Photos Gallery */}
        <div className="grid gap-6 sm:grid-cols-3">
          {GALLERY_PHOTOS.map((src, idx) => (
            <div
              key={src}
              className="h-72 overflow-hidden rounded-2xl border border-white/10 bg-[#120f24] shadow-lg"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${data.name} ${idx + 2}`}
                className="h-full w-full object-cover transition duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
