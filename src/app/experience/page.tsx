import { connection } from "next/server";
import { Briefcase, GraduationCap } from "lucide-react";
import { getPortfolioData } from "@/lib/portfolio-store";
import { SiteShell } from "@/components/SiteShell";
import { Card, CardContent } from "@/components/ui/card";

export default async function ExperiencePage() {
  await connection();
  const data = await getPortfolioData();
  const experiences = data.experiences ?? [];

  return (
    <SiteShell data={data} active="experience">
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Work{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h1>
          <p className="text-sm text-zinc-400">
            My professional journey so far. Building web applications and
            user-focused digital experiences.
          </p>
        </div>

        {experiences.length === 0 ? (
          <Card className="border-white/10 bg-white/[0.03]">
            <CardContent className="p-8 text-center text-sm text-zinc-400">
              No experience items added yet. Add them from the Admin dashboard.
            </CardContent>
          </Card>
        ) : (
          <div className="relative space-y-4 pl-6 before:absolute before:bottom-3 before:left-2 before:top-3 before:w-px before:bg-violet-500/40">
            {experiences.map((item) => (
              <Card
                key={item.id}
                className="relative border-white/10 bg-white/[0.03] backdrop-blur-md before:absolute before:-left-[21px] before:top-6 before:h-2.5 before:w-2.5 before:rounded-full before:bg-violet-400 before:ring-4 before:ring-violet-500/20"
              >
                <CardContent className="flex flex-col justify-between gap-2 p-6 sm:flex-row sm:items-center">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-medium text-violet-400">
                      {item.type === "education" ? (
                        <GraduationCap className="h-4 w-4" />
                      ) : (
                        <Briefcase className="h-4 w-4" />
                      )}
                      <span>{item.company}</span>
                    </div>
                    <h2 className="text-lg font-semibold text-white">
                      {item.role}
                    </h2>
                    {item.description && (
                      <p className="text-sm text-zinc-400">{item.description}</p>
                    )}
                  </div>
                  <span className="shrink-0 text-xs text-zinc-400">
                    {item.period}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </SiteShell>
  );
}
