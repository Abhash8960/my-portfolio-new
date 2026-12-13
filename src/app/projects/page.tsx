import { connection } from "next/server";
import { ArrowUpRight, Code2 } from "lucide-react";
import { getPortfolioData } from "@/lib/portfolio-store";
import { SiteShell } from "@/components/SiteShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default async function ProjectsPage() {
  await connection();
  const data = await getPortfolioData();

  return (
    <SiteShell data={data} active="projects">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            My Projects
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            A collection of real-world projects I&apos;ve built and contributed to.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.projects.map((project) => (
            <Card
              key={project.id}
              className="group flex flex-col overflow-hidden border-white/10 bg-white/[0.03] transition hover:border-violet-500/40"
            >
              <div className="h-44 w-full overflow-hidden bg-[#0d0a1a]">
                {project.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-zinc-500">
                    {project.title}
                  </div>
                )}
              </div>
              <CardContent className="flex flex-1 flex-col justify-between p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-semibold text-white">
                      {project.title}
                    </h2>
                    {project.isMain && (
                      <Badge className="border border-violet-500/30 bg-violet-500/15 text-[10px] text-violet-300">
                        Main
                      </Badge>
                    )}
                  </div>
                  <p className="line-clamp-3 text-xs leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="border border-white/10 bg-white/5 text-[11px] text-zinc-300"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500"
                      >
                        Live Demo
                        <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                      </Button>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-200"
                    >
                      <Code2 className="h-3.5 w-3.5" /> Code
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
