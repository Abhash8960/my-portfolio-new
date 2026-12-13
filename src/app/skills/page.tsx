import { connection } from "next/server";
import Link from "next/link";
import { Cpu, Database, Monitor } from "lucide-react";
import { getPortfolioData } from "@/lib/portfolio-store";
import { SiteShell } from "@/components/SiteShell";

function getSkillIcon(skill: string): string | null {
  const key = skill.toLowerCase().replace(/[^a-z0-9]/g, "");
  const map: Record<string, string> = {
    html: "html",
    html5: "html",
    css: "css",
    css3: "css",
    tailwindcss: "tailwind",
    materialui: "materialui",
    bootstrap: "bootstrap",
    javascript: "js",
    typescript: "ts",
    react: "react",
    reactjs: "react",
    nextjs: "nextjs",
    redux: "redux",
    reduxtoolkit: "redux",
    nodejs: "nodejs",
    express: "express",
    expressjs: "express",
    mongodb: "mongodb",
    postgresql: "postgres",
    postgres: "postgres",
    prisma: "prisma",
    aws: "aws",
    awss3: "aws",
    docker: "docker",
    git: "git",
    github: "github",
    linux: "linux",
    python: "py",
  };
  const id = map[key];
  return id ? `https://skillicons.dev/icons?i=${id}` : null;
}

const FRONTEND_KEYS = new Set([
  "html", "html5", "css", "css3", "tailwindcss", "shadcnui", "materialui",
  "antdesign", "bootstrap", "javascript", "typescript", "react", "reactjs",
  "nextjs", "redux", "reduxtoolkit", "contextapi",
]);

const BACKEND_KEYS = new Set([
  "nodejs", "express", "expressjs", "mongodb", "postgresql", "postgres",
  "mariadb", "prisma", "stripe", "razorpay",
]);

function SkillCard({ skill }: { skill: string }) {
  const key = skill.toLowerCase().replace(/[^a-z0-9]/g, "");
  const iconUrl = getSkillIcon(skill);

  return (
    <div className="flex min-w-[110px] flex-col items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-center transition hover:border-violet-500/40 hover:bg-violet-500/10">
      {key === "razorpay" ? (
        <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="18" fill="#F8FAFC" />
          <path d="M21.5 7L14.5 29H19L26 7H21.5Z" fill="#072654" />
          <path d="M10 22L19.5 14L17.5 22H10Z" fill="#3395FF" />
        </svg>
      ) : key === "stripe" ? (
        <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="18" fill="#635BFF" />
          <path d="M11 14.5L25 11.5V21.5L11 24.5V14.5Z" fill="#FFFFFF" />
        </svg>
      ) : iconUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={iconUrl}
          alt={skill}
          className="h-9 w-9 rounded-md object-contain"
        />
      ) : (
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/30 to-indigo-500/30 text-xs font-bold text-violet-200">
          {skill.slice(0, 2).toUpperCase()}
        </span>
      )}
      <span className="text-xs font-medium text-zinc-200">{skill}</span>
    </div>
  );
}

export default async function SkillsPage() {
  await connection();
  const data = await getPortfolioData();

  const frontend = data.skills.filter((s) =>
    FRONTEND_KEYS.has(s.toLowerCase().replace(/[^a-z0-9]/g, ""))
  );
  const backend = data.skills.filter((s) =>
    BACKEND_KEYS.has(s.toLowerCase().replace(/[^a-z0-9]/g, ""))
  );
  const tools = data.skills.filter((s) => {
    const k = s.toLowerCase().replace(/[^a-z0-9]/g, "");
    return !FRONTEND_KEYS.has(k) && !BACKEND_KEYS.has(k);
  });

  return (
    <SiteShell data={data} active="skills">
      <div className="space-y-10">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Skills &amp;{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Technologies
            </span>
          </h1>
          <p className="text-xs text-zinc-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / <span className="text-zinc-200">Skills</span>
          </p>
          <p className="text-sm text-zinc-400">
            The tools and technologies I work with.
          </p>
        </div>

        {frontend.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-base font-semibold text-white">
              <Monitor className="h-4 w-4 text-violet-400" />
              Frontend
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
              {frontend.map((skill) => (
                <SkillCard key={skill} skill={skill} />
              ))}
            </div>
          </section>
        )}

        {backend.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-base font-semibold text-white">
              <Database className="h-4 w-4 text-violet-400" />
              Backend &amp; Database
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
              {backend.map((skill) => (
                <SkillCard key={skill} skill={skill} />
              ))}
            </div>
          </section>
        )}

        {tools.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-base font-semibold text-white">
              <Cpu className="h-4 w-4 text-violet-400" />
              Tools &amp; DevOps
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
              {tools.map((skill) => (
                <SkillCard key={skill} skill={skill} />
              ))}
            </div>
          </section>
        )}
      </div>
    </SiteShell>
  );
}
