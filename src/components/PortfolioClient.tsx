"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Send,
  Settings,
  Sparkles,
  Star,
  Target,
  User,
} from "lucide-react";
import Link from "next/link";
import type { PortfolioData } from "@/lib/portfolio-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function PortfolioClient({ data }: { data: PortfolioData }) {
  const mainProject =
    data.projects.find((p) => p.isMain) ?? data.projects[0] ?? null;
  const otherProjects = data.projects.filter((p) => p.id !== mainProject?.id);
  const experiences = data.experiences ?? [];
  const heroImages =
    data.profileImages && data.profileImages.length > 0
      ? data.profileImages
      : data.profileImage
        ? [data.profileImage]
        : [];
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const timer = setInterval(() => {
      setActivePhoto((prev) => (prev + 1) % heroImages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const [msgName, setMsgName] = useState("");
  const [msgEmail, setMsgEmail] = useState("");
  const [msgSubject, setMsgSubject] = useState("");
  const [msgBody, setMsgBody] = useState("");
  const [msgStatus, setMsgStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsgStatus("sending");
    const fullMessage = msgSubject.trim()
      ? `[${msgSubject.trim()}] ${msgBody}`
      : msgBody;
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: msgName, email: msgEmail, message: fullMessage }),
    });
    if (res.ok) {
      setMsgStatus("sent");
      setMsgName("");
      setMsgEmail("");
      setMsgSubject("");
      setMsgBody("");
    } else {
      setMsgStatus("error");
    }
  }

  const nameParts = data.name.trim().split(" ");
  const firstName = nameParts[0] || data.name;
  const lastName = nameParts.slice(1).join(" ");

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
      redux: "redux",
      reduxtoolkit: "redux",
      python: "py",
    };
    const id = map[key];
    return id ? `https://skillicons.dev/icons?i=${id}` : null;
  }

  return (
    <div
      id="home"
      className="min-h-screen bg-[#080612] text-zinc-100 selection:bg-violet-500/30"
    >
      {/* Ambient Violet/Purple Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-[28rem] w-[36rem] rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="absolute top-1/3 right-0 h-[26rem] w-[26rem] rounded-full bg-indigo-600/15 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-[22rem] w-[30rem] rounded-full bg-purple-700/10 blur-[120px]" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080612]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-violet-500/30 bg-[#080612] shadow-lg shadow-violet-600/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/api/media/6b1e4cc58c67e5b54c6fa2bf"
                alt="AP Logo"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="text-base font-semibold tracking-tight text-white">
              {data.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
            <Link
              href="/"
              className="border-b-2 border-violet-400 pb-1 font-medium text-white transition"
            >
              Home
            </Link>
            <Link href="/about" className="transition hover:text-white">
              About
            </Link>
            <Link href="/experience" className="transition hover:text-white">
              Experience
            </Link>
            <Link href="/projects" className="transition hover:text-white">
              Projects
            </Link>
            <Link href="/skills" className="transition hover:text-white">
              Skills
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={data.resumeUrl || "#contact-form"}
              target={data.resumeUrl ? "_blank" : undefined}
              rel={data.resumeUrl ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-3.5 py-1.5 text-xs font-medium text-white shadow-md shadow-violet-600/25 transition hover:from-violet-500 hover:to-indigo-500"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-violet-500/40 hover:text-white"
            >
              <Settings className="h-3.5 w-3.5" />
              Admin
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-14 space-y-20">
        {/* Hero Section */}
        <section className="space-y-16">
          <div className="grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for Opportunities
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Hi, I&apos;m
                <span className="mt-1 block">
                  {firstName}{" "}
                  {lastName && (
                    <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                      {lastName}
                    </span>
                  )}
                </span>
              </h1>

              <p className="text-lg font-medium text-zinc-200 sm:text-xl">
                {data.title}
              </p>

              <p className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {data.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a href="#contact-form">
                  <Button className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/25 hover:from-violet-500 hover:to-indigo-500">
                    Get in Touch
                    <ArrowUpRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </a>
                {data.github && (
                  <a
                    href={data.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      className="border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10"
                    >
                      <Code2 className="mr-1.5 h-4 w-4" />
                      View GitHub
                    </Button>
                  </a>
                )}
              </div>
            </motion.div>

            {/* Right: Circular Orbit + Glowing Halo + 4-Photo Auto-Slider */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative flex items-center justify-center py-8"
            >
              {/* Glowing Purple Aura */}
              <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-violet-600/40 via-purple-500/30 to-indigo-500/30 blur-3xl sm:h-96 sm:w-96" />

              {/* Dashed Orbit Ring + 6 Aligned Tech Icons */}
              <div className="pointer-events-none relative flex h-[20rem] w-[20rem] items-center justify-center rounded-full border border-dashed border-violet-400/25 sm:h-[24rem] sm:w-[24rem]">
                <div className="absolute left-[14.65%] top-[14.65%] z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-400/30 bg-[#120f24]/90 p-2 shadow-lg shadow-cyan-500/10 backdrop-blur sm:h-12 sm:w-12">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://skillicons.dev/icons?i=react" alt="React" className="h-full w-full rounded-full object-contain" />
                </div>
                <div className="absolute right-[14.65%] top-[14.65%] z-20 flex h-11 w-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#120f24]/90 p-2 shadow-lg backdrop-blur sm:h-12 sm:w-12">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://skillicons.dev/icons?i=nextjs" alt="Next.js" className="h-full w-full rounded-full object-contain" />
                </div>
                <div className="absolute left-0 top-1/2 z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-sky-400/30 bg-[#120f24]/90 p-2 shadow-lg backdrop-blur sm:h-12 sm:w-12">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://skillicons.dev/icons?i=tailwind" alt="Tailwind CSS" className="h-full w-full rounded-full object-contain" />
                </div>
                <div className="absolute right-0 top-1/2 z-20 flex h-11 w-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-blue-400/30 bg-[#120f24]/90 p-2 shadow-lg backdrop-blur sm:h-12 sm:w-12">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://skillicons.dev/icons?i=ts" alt="TypeScript" className="h-full w-full rounded-full object-contain" />
                </div>
                <div className="absolute bottom-[14.65%] left-[14.65%] z-20 flex h-11 w-11 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border border-emerald-400/30 bg-[#120f24]/90 p-2 shadow-lg backdrop-blur sm:h-12 sm:w-12">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://skillicons.dev/icons?i=nodejs" alt="Node.js" className="h-full w-full rounded-full object-contain" />
                </div>
                <div className="absolute bottom-[14.65%] right-[14.65%] z-20 flex h-11 w-11 translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border border-violet-400/30 bg-[#120f24]/90 p-2 shadow-lg backdrop-blur sm:h-12 sm:w-12">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://skillicons.dev/icons?i=redux" alt="Redux" className="h-full w-full rounded-full object-contain" />
                </div>

                {/* Circular Portrait */}
                <div className="pointer-events-auto relative h-64 w-64 overflow-hidden rounded-full border-2 border-violet-400/40 bg-[#120f24] shadow-2xl shadow-violet-700/40 sm:h-80 sm:w-80">
                  {heroImages.length > 0 ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={heroImages[activePhoto % heroImages.length]}
                        alt={data.name}
                        className="h-full w-full object-cover transition-opacity duration-500"
                      />
                      {heroImages.length > 1 && (
                        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/60 px-2.5 py-1 backdrop-blur">
                          {heroImages.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setActivePhoto(idx)}
                              aria-label={`Photo ${idx + 1}`}
                              className={`h-1.5 rounded-full transition ${
                                idx === activePhoto % heroImages.length
                                  ? "w-4 bg-violet-400"
                                  : "w-1.5 bg-zinc-500 hover:bg-zinc-300"
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-500/20 via-[#120f24] to-indigo-500/20 text-zinc-400">
                      <span className="text-5xl font-bold text-zinc-200">
                        {firstName.charAt(0).toUpperCase()}
                      </span>
                      <span className="mt-2 text-xs text-zinc-500">
                        Upload photo in Admin
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* 4-Column Stats Row */}
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-white/10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-white">4.5+</p>
                <p className="text-xs text-zinc-400">Years Experience</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-white">
                  {data.projects.length}+
                </p>
                <p className="text-xs text-zinc-400">Projects Delivered</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-white">
                  {data.skills.length}+
                </p>
                <p className="text-xs text-zinc-400">Technologies</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <Target className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-white">100%</p>
                <p className="text-xs text-zinc-400">Problem Solving</p>
              </div>
            </div>
          </div>
        </section>

        {/* About Me + Currently Working On */}
        <section id="about" className="grid gap-6 md:grid-cols-[1.6fr_0.9fr]">
          <Card className="border-white/10 bg-white/[0.03] backdrop-blur-md">
            <CardContent className="grid gap-6 p-6 sm:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-base font-semibold text-white">
                  <User className="h-4 w-4 text-violet-400" />
                  About Me
                </div>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {data.bio}
                </p>
                <a href="#experience" className="inline-block pt-1">
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-violet-600 to-indigo-600 text-xs text-white hover:from-violet-500 hover:to-indigo-500"
                  >
                    More About Me
                    <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
                  </Button>
                </a>
              </div>
              <div className="space-y-2.5 border-t border-white/10 pt-4 text-xs text-zinc-300 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-violet-400" />
                  <span>India</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="h-3.5 w-3.5 text-violet-400" />
                  <span>Open to Remote / Hybrid / Onsite</span>
                </div>
                {data.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                    <span className="truncate">{data.email}</span>
                  </div>
                )}
                {data.linkedin && (
                  <a
                    href={data.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 transition hover:text-white"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-violet-400" />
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
                    className="flex items-center gap-2 transition hover:text-white"
                  >
                    <Code2 className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                    <span className="truncate">
                      {data.github.replace(/^https?:\/\/(www\.)?/, "")}
                    </span>
                  </a>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-violet-500/20 bg-gradient-to-br from-violet-950/40 via-[#120f24] to-[#080612]">
            <CardContent className="space-y-3 p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/20 text-violet-300">
                <Sparkles className="h-4 w-4" />
              </div>
              <h3 className="text-base font-semibold text-white">
                Currently Working On
              </h3>
              <p className="text-xs leading-relaxed text-zinc-400">
                Building scalable full-stack web apps, SaaS platforms &amp;
                exploring modern system design.
              </p>
              <svg
                className="pointer-events-none absolute bottom-0 right-0 h-16 w-full opacity-35"
                viewBox="0 0 300 60"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,45 C70,10 140,60 220,25 C260,10 285,30 300,20 L300,60 L0,60 Z"
                  fill="url(#waveGrad)"
                />
                <defs>
                  <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
              </svg>
            </CardContent>
          </Card>
        </section>

        {/* Featured Project */}
        {mainProject && (
          <section id="featured" className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-lg font-semibold text-white">
                <Star className="h-4 w-4 fill-violet-400 text-violet-400" />
                Featured Project
              </div>
              <a
                href="#projects"
                className="text-xs font-medium text-violet-400 hover:text-violet-300"
              >
                View All Projects →
              </a>
            </div>

            <Card className="overflow-hidden border-white/10 bg-white/[0.03] backdrop-blur-md">
              <div className="grid md:grid-cols-2">
                <div className="relative min-h-[250px] bg-[#0d0a1a]">
                  {mainProject.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={mainProject.image}
                      alt={mainProject.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[250px] items-center justify-center text-sm text-zinc-500">
                      No project preview image
                    </div>
                  )}
                </div>
                <CardContent className="flex flex-col justify-between p-7">
                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">
                      {mainProject.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {mainProject.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {mainProject.techStack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="border border-white/10 bg-white/5 text-xs text-zinc-200"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {mainProject.liveUrl && (
                      <a
                        href={mainProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500">
                          Live Demo
                          <ArrowUpRight className="ml-1.5 h-4 w-4" />
                        </Button>
                      </a>
                    )}
                    {mainProject.githubUrl && (
                      <a
                        href={mainProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button
                          variant="outline"
                          className="border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10"
                        >
                          <Code2 className="mr-1.5 h-4 w-4" />
                          Source Code
                        </Button>
                      </a>
                    )}
                  </div>
                </CardContent>
              </div>
            </Card>
          </section>
        )}

        {/* Projects Grid */}
        <section id="projects" className="space-y-6">
          <div className="flex items-center gap-2 text-lg font-semibold text-white">
            <Layers className="h-4 w-4 text-violet-400" />
            Projects
          </div>

          {otherProjects.length === 0 ? (
            <p className="text-sm text-zinc-500">
              Add more projects from the Admin dashboard to display them here.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((project) => (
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
                      <h3 className="text-lg font-semibold text-white">
                        {project.title}
                      </h3>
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
          )}
        </section>

        {/* Skills & Tools */}
        <section id="skills" className="space-y-6">
          <div className="flex items-center gap-2 text-lg font-semibold text-white">
            <Code2 className="h-4 w-4 text-violet-400" />
            Skills &amp; Tools
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {data.skills.map((skill) => {
              const key = skill.toLowerCase().replace(/[^a-z0-9]/g, "");
              const iconUrl = getSkillIcon(skill);
              return (
                <div
                  key={skill}
                  className="flex min-w-[104px] flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-center transition hover:border-violet-500/40 hover:bg-violet-500/10"
                >
                  {key === "razorpay" ? (
                    <svg className="h-8 w-8" viewBox="0 0 36 36" fill="none">
                      <circle cx="18" cy="18" r="18" fill="#F8FAFC" />
                      <path d="M21.5 7L14.5 29H19L26 7H21.5Z" fill="#072654" />
                      <path d="M10 22L19.5 14L17.5 22H10Z" fill="#3395FF" />
                    </svg>
                  ) : key === "stripe" ? (
                    <svg className="h-8 w-8" viewBox="0 0 36 36" fill="none">
                      <circle cx="18" cy="18" r="18" fill="#635BFF" />
                      <path d="M11 14.5L25 11.5V21.5L11 24.5V14.5Z" fill="#FFFFFF" />
                    </svg>
                  ) : iconUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={iconUrl}
                      alt={skill}
                      className="h-8 w-8 rounded-md object-contain"
                    />
                  ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/30 to-indigo-500/30 text-xs font-bold text-violet-200">
                      {skill.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <span className="text-xs font-medium text-zinc-200">
                    {skill}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Work Experience & Education */}
        {experiences.length > 0 && (
          <section id="experience" className="space-y-6">
            <div className="flex items-center gap-2 text-lg font-semibold text-white">
              <Briefcase className="h-4 w-4 text-violet-400" />
              Work Experience &amp; Education
            </div>
            <div className="relative space-y-3 pl-6 before:absolute before:bottom-3 before:left-2 before:top-3 before:w-px before:bg-violet-500/40">
              {experiences.map((item) => (
                <Card
                  key={item.id}
                  className="relative border-white/10 bg-white/[0.03] backdrop-blur-md before:absolute before:-left-[21px] before:top-6 before:h-2.5 before:w-2.5 before:rounded-full before:bg-violet-400 before:ring-4 before:ring-violet-500/20"
                >
                  <CardContent className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-medium text-violet-400">
                        {item.type === "education" ? (
                          <GraduationCap className="h-4 w-4" />
                        ) : (
                          <Briefcase className="h-4 w-4" />
                        )}
                        <span>{item.company}</span>
                      </div>
                      <h3 className="text-base font-semibold text-white">
                        {item.role}
                      </h3>
                      {item.description && (
                        <p className="text-xs text-zinc-400">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 text-xs text-zinc-400">
                      {item.period}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Let's Work Together (Contact Form) */}
        <section id="contact-form">
          <Card className="border-violet-500/20 bg-gradient-to-br from-violet-950/30 via-[#120f24] to-[#080612]">
            <CardContent className="grid gap-8 p-7 md:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
                  <Send className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Let&apos;s Work Together
                </h2>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Have a project in mind or want to discuss an opportunity? Feel
                  free to reach out.
                </p>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Input
                    required
                    placeholder="Your Name"
                    value={msgName}
                    onChange={(e) => setMsgName(e.target.value)}
                    className="border-white/10 bg-[#080612]/80 text-white"
                  />
                  <Input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={msgEmail}
                    onChange={(e) => setMsgEmail(e.target.value)}
                    className="border-white/10 bg-[#080612]/80 text-white"
                  />
                </div>
                <Input
                  placeholder="Subject"
                  value={msgSubject}
                  onChange={(e) => setMsgSubject(e.target.value)}
                  className="border-white/10 bg-[#080612]/80 text-white"
                />
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                  <Textarea
                    required
                    rows={2}
                    placeholder="Your Message..."
                    value={msgBody}
                    onChange={(e) => setMsgBody(e.target.value)}
                    className="flex-1 border-white/10 bg-[#080612]/80 text-white"
                  />
                  <Button
                    type="submit"
                    disabled={msgStatus === "sending"}
                    className="h-10 shrink-0 bg-gradient-to-r from-violet-600 to-indigo-600 px-5 text-white hover:from-violet-500 hover:to-indigo-500"
                  >
                    {msgStatus === "sending" ? "Sending..." : "Send Message"}
                    <Send className="ml-1.5 h-4 w-4" />
                  </Button>
                </div>
                {msgStatus === "sent" && (
                  <p className="text-xs text-emerald-400">
                    Message sent! Thank you.
                  </p>
                )}
                {msgStatus === "error" && (
                  <p className="text-xs text-red-400">
                    Failed to send. Please try again.
                  </p>
                )}
              </form>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <footer className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-violet-500/30 bg-[#080612] shadow-lg shadow-violet-600/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/api/media/6b1e4cc58c67e5b54c6fa2bf"
                alt="AP Logo"
                className="h-full w-full object-cover"
              />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">{data.name}</p>
              <p className="text-xs text-zinc-400">{data.title}</p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-5 text-xs text-zinc-400">
            <a href="#home" className="transition hover:text-white">
              Home
            </a>
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>
            <a href="#contact-form" className="transition hover:text-white">
              Contact
            </a>
          </nav>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href={data.whatsapp || "https://wa.me/917565909169"}
              target="_blank"
              rel="noopener noreferrer"
              title="WhatsApp"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-emerald-500/50 hover:bg-emerald-500/15"
            >
              <svg className="h-4 w-4 fill-[#25D366]" viewBox="0 0 24 24">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.83 14.08c-.24.68-1.42 1.31-1.97 1.39-.51.07-1.15.1-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.03.9 2.18.08.15.13.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.47.13.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.34.08.12.08.7-.16 1.38Z" />
              </svg>
            </a>
            {data.email && (
              <a
                href={`mailto:${data.email}`}
                title="Email"
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-rose-500/50 hover:bg-rose-500/15"
              >
                <Mail className="h-4 w-4 text-rose-400" />
              </a>
            )}
            {data.github && (
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-zinc-500 hover:bg-white/15"
              >
                <svg className="h-4 w-4 fill-white" viewBox="0 0 24 24">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
              </a>
            )}
            {data.linkedin && (
              <a
                href={data.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-sky-500/50 hover:bg-sky-500/15"
              >
                <svg className="h-4 w-4 fill-[#0A66C2]" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
            )}
            {data.twitter && (
              <a
                href={data.twitter}
                target="_blank"
                rel="noopener noreferrer"
                title="X / Twitter"
                aria-label="Twitter / X"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-sky-400/50 hover:bg-sky-400/15"
              >
                <svg className="h-4 w-4 fill-sky-400" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            )}
            {data.instagram && (
              <a
                href={data.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-pink-500/50 hover:bg-pink-500/15"
              >
                <svg className="h-4 w-4 fill-pink-500" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                </svg>
              </a>
            )}
            {data.facebook && (
              <a
                href={data.facebook}
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-blue-500/50 hover:bg-blue-500/15"
              >
                <svg className="h-4 w-4 fill-[#1877F2]" viewBox="0 0 24 24">
                  <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
                </svg>
              </a>
            )}
          </div>
        </footer>
      </main>
    </div>
  );
}
