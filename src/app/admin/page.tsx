"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  FileText,
  LogOut,
  Pencil,
  Plus,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import type { ExperienceItem, PortfolioData, Project } from "@/lib/portfolio-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [data, setData] = useState<PortfolioData | null>(null);
  const [newSkill, setNewSkill] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  // Project form state (for Add / Edit)
  const [editingId, setEditingId] = useState<string | null>(null);
  const [projTitle, setProjTitle] = useState("");
  const [projDesc, setProjDesc] = useState("");
  const [projTech, setProjTech] = useState("");
  const [projLive, setProjLive] = useState("");
  const [projGithub, setProjGithub] = useState("");
  const [projImage, setProjImage] = useState("");
  const [projIsMain, setProjIsMain] = useState(false);
  const [savingProject, setSavingProject] = useState(false);

  // Experience & Education state
  const [expRole, setExpRole] = useState("");
  const [expCompany, setExpCompany] = useState("");
  const [expPeriod, setExpPeriod] = useState("");
  const [expDesc, setExpDesc] = useState("");
  const [expType, setExpType] = useState<"experience" | "education">("experience");

  // Messages state
  const [messages, setMessages] = useState<
    { _id: string; name: string; email: string; message: string; createdAt: string }[]
  >([]);

  async function loadAll() {
    const meRes = await fetch("/api/auth/me");
    const me = (await meRes.json()) as { authenticated: boolean };
    setAuthenticated(me.authenticated);

    if (me.authenticated) {
      const [pRes, mRes] = await Promise.all([
        fetch("/api/portfolio"),
        fetch("/api/contact"),
      ]);
      const pData = (await pRes.json()) as PortfolioData;
      setData(pData);
      if (mRes.ok) {
        const mData = await mRes.json();
        setMessages(Array.isArray(mData) ? mData : []);
      }
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      setAuthError("Invalid email or password.");
      return;
    }
    setPassword("");
    await loadAll();
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
    setData(null);
  }

  async function uploadFile(file: File): Promise<string | null> {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (!res.ok) return null;
    const json = (await res.json()) as { url: string };
    return json.url;
  }

  async function handleProfileSave(e: React.FormEvent) {
    e.preventDefault();
    if (!data) return;
    setSavingProfile(true);
    setStatusMsg("");

    const payload = {
      ...data,
    };

    const res = await fetch("/api/portfolio", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSavingProfile(false);
    if (res.ok) {
      const updated = (await res.json()) as PortfolioData;
      setData(updated);
      setStatusMsg("Profile & Resume saved!");
    }
  }

  function startEditProject(p: Project) {
    setEditingId(p.id);
    setProjTitle(p.title);
    setProjDesc(p.description);
    setProjTech(p.techStack.join(", "));
    setProjLive(p.liveUrl || "");
    setProjGithub(p.githubUrl || "");
    setProjImage(p.image || "");
    setProjIsMain(Boolean(p.isMain));
  }

  function resetProjectForm() {
    setEditingId(null);
    setProjTitle("");
    setProjDesc("");
    setProjTech("");
    setProjLive("");
    setProjGithub("");
    setProjImage("");
    setProjIsMain(false);
  }

  async function handleProjectSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSavingProject(true);
    const payload = {
      title: projTitle,
      description: projDesc,
      techStack: projTech
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      liveUrl: projLive,
      githubUrl: projGithub,
      image: projImage,
      isMain: projIsMain,
    };

    const url = editingId ? `/api/projects/${editingId}` : "/api/projects";
    const method = editingId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSavingProject(false);
    if (res.ok) {
      resetProjectForm();
      await loadAll();
    }
  }

  async function handleSetMain(id: string) {
    await fetch(`/api/projects/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isMain: true }),
    });
    await loadAll();
  }

  async function handleDeleteProject(id: string) {
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    if (editingId === id) resetProjectForm();
    await loadAll();
  }

  async function handleAddExperience(e: React.FormEvent) {
    e.preventDefault();
    if (!data) return;
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: expRole,
      company: expCompany,
      period: expPeriod,
      description: expDesc,
      type: expType,
    };
    const updatedExperiences = [newItem, ...(data.experiences ?? [])];
    const res = await fetch("/api/portfolio", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, experiences: updatedExperiences }),
    });
    if (res.ok) {
      setExpRole("");
      setExpCompany("");
      setExpPeriod("");
      setExpDesc("");
      await loadAll();
    }
  }

  async function handleDeleteExperience(id: string) {
    if (!data) return;
    const updatedExperiences = (data.experiences ?? []).filter((e) => e.id !== id);
    await fetch("/api/portfolio", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, experiences: updatedExperiences }),
    });
    await loadAll();
  }

  async function handleDeleteMessage(id: string) {
    await fetch(`/api/contact?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    await loadAll();
  }

  if (authenticated === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-zinc-400">
        Loading...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080612] px-4 text-zinc-100">
        <div className="pointer-events-none fixed inset-0">
          <div className="absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-violet-600/20 blur-[130px]" />
          <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-indigo-600/15 blur-[120px]" />
        </div>
        <Card className="relative z-10 w-full max-w-sm border-violet-500/20 bg-white/[0.04] shadow-2xl shadow-violet-950/50 backdrop-blur-xl">
          <CardHeader className="items-center text-center">
            <div className="mb-2 flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-violet-500/30 bg-[#080612] shadow-lg shadow-violet-600/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/api/media/6b1e4cc58c67e5b54c6fa2bf"
                alt="AP Logo"
                className="h-full w-full object-cover"
              />
            </div>
            <CardTitle className="text-xl font-bold text-white">
              SuperAdmin{" "}
              <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                Login
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-3">
                <Input
                  type="email"
                  required
                  placeholder="Admin email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-white/10 bg-[#080612]/80 text-white"
                />
                <Input
                  type="password"
                  required
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-white/10 bg-[#080612]/80 text-white"
                />
                {authError && (
                  <p className="mt-2 text-xs text-red-400">{authError}</p>
                )}
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/25 hover:from-violet-500 hover:to-indigo-500"
              >
                Sign In
              </Button>
              <Link
                href="/"
                className="block text-center text-xs text-zinc-400 transition hover:text-white"
              >
                ← Back to Portfolio
              </Link>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080612] text-zinc-100 selection:bg-violet-500/30">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-[28rem] w-[36rem] rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 h-[24rem] w-[24rem] rounded-full bg-indigo-600/15 blur-[120px]" />
      </div>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080612]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              View Site
            </Link>
            <h1 className="text-lg font-semibold text-white">
              Portfolio{" "}
              <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                Admin
              </span>
            </h1>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
          >
            <LogOut className="mr-1.5 h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="border border-zinc-800 bg-zinc-900 p-1">
            <TabsTrigger
              value="profile"
              className="text-zinc-300 data-[state=active]:bg-indigo-600 data-[state=active]:text-white"
            >
              Profile &amp; Resume
            </TabsTrigger>
            <TabsTrigger
              value="projects"
              className="text-zinc-300 data-[state=active]:bg-indigo-600 data-[state=active]:text-white"
            >
              Projects ({data?.projects.length ?? 0})
            </TabsTrigger>
            <TabsTrigger
              value="experience"
              className="text-zinc-300 data-[state=active]:bg-indigo-600 data-[state=active]:text-white"
            >
              Experience ({data?.experiences?.length ?? 0})
            </TabsTrigger>
            <TabsTrigger
              value="messages"
              className="text-zinc-300 data-[state=active]:bg-indigo-600 data-[state=active]:text-white"
            >
              Messages ({messages.length})
            </TabsTrigger>
          </TabsList>

          {/* PROFILE & RESUME TAB */}
          <TabsContent value="profile">
            {data && (
              <Card className="border-zinc-800 bg-zinc-900/70">
                <CardHeader>
                  <CardTitle className="text-white">
                    Personal Info, Photo &amp; Resume
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProfileSave} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* Profile Images (Up to 4) */}
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-zinc-400">
                          Profile Photos (Up to 4)
                        </label>
                        <div className="flex flex-wrap items-center gap-3">
                          {(data.profileImages && data.profileImages.length > 0
                            ? data.profileImages
                            : data.profileImage
                              ? [data.profileImage]
                              : []
                          ).map((imgUrl, idx) => (
                            <div
                              key={`${imgUrl}-${idx}`}
                              className="relative h-16 w-16 overflow-hidden rounded-xl border border-zinc-700 bg-zinc-950"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={imgUrl}
                                alt={`Profile ${idx + 1}`}
                                className="h-full w-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const current =
                                    data.profileImages &&
                                    data.profileImages.length > 0
                                      ? data.profileImages
                                      : data.profileImage
                                        ? [data.profileImage]
                                        : [];
                                  const next = current.filter(
                                    (_, i) => i !== idx
                                  );
                                  setData({
                                    ...data,
                                    profileImages: next,
                                    profileImage: next[0] || "",
                                  });
                                }}
                                className="absolute right-0.5 top-0.5 rounded-full bg-zinc-950/80 px-1 text-[10px] text-red-400 hover:text-red-300"
                                aria-label="Remove photo"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                          {(data.profileImages?.length ?? (data.profileImage ? 1 : 0)) < 4 && (
                            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-700">
                              <Upload className="h-3.5 w-3.5" />
                              Add Photo
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;
                                  const url = await uploadFile(file);
                                  if (url) {
                                    const current =
                                      data.profileImages &&
                                      data.profileImages.length > 0
                                        ? data.profileImages
                                        : data.profileImage
                                          ? [data.profileImage]
                                          : [];
                                    const next = [...current, url].slice(0, 4);
                                    setData({
                                      ...data,
                                      profileImages: next,
                                      profileImage: next[0] || "",
                                    });
                                  }
                                }}
                              />
                            </label>
                          )}
                        </div>
                      </div>

                      {/* Resume PDF Upload */}
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-zinc-400">
                          Resume (PDF)
                        </label>
                        <div className="flex items-center gap-3">
                          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-700">
                            <FileText className="h-3.5 w-3.5" />
                            Upload Resume PDF
                            <input
                              type="file"
                              accept=".pdf,application/pdf"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                const url = await uploadFile(file);
                                if (url) setData({ ...data, resumeUrl: url });
                              }}
                            />
                          </label>
                          {data.resumeUrl && (
                            <a
                              href={data.resumeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-indigo-400 underline"
                            >
                              View current
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-xs text-zinc-400">Name</label>
                        <Input
                          value={data.name}
                          onChange={(e) =>
                            setData({ ...data, name: e.target.value })
                          }
                          className="border-zinc-700 bg-zinc-950 text-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs text-zinc-400">
                          Role / Title
                        </label>
                        <Input
                          value={data.title}
                          onChange={(e) =>
                            setData({ ...data, title: e.target.value })
                          }
                          className="border-zinc-700 bg-zinc-950 text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-zinc-400">Bio</label>
                      <Textarea
                        rows={3}
                        value={data.bio}
                        onChange={(e) =>
                          setData({ ...data, bio: e.target.value })
                        }
                        className="border-zinc-700 bg-zinc-950 text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs text-zinc-400">Skills</label>
                      <div className="flex gap-2">
                        <Input
                          value={newSkill}
                          onChange={(e) => setNewSkill(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              const trimmed = newSkill.trim();
                              if (trimmed && !data.skills.includes(trimmed)) {
                                setData({
                                  ...data,
                                  skills: [...data.skills, trimmed],
                                });
                                setNewSkill("");
                              }
                            }
                          }}
                          placeholder="e.g. Docker, GraphQL, Python"
                          className="border-zinc-700 bg-zinc-950 text-white"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => {
                            const trimmed = newSkill.trim();
                            if (trimmed && !data.skills.includes(trimmed)) {
                              setData({
                                ...data,
                                skills: [...data.skills, trimmed],
                              });
                              setNewSkill("");
                            }
                          }}
                          className="border-zinc-700 bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
                        >
                          <Plus className="mr-1 h-4 w-4" />
                          Add
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {data.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="flex items-center gap-1.5 border border-zinc-700 bg-zinc-800 text-zinc-200"
                          >
                            {skill}
                            <button
                              type="button"
                              onClick={() =>
                                setData({
                                  ...data,
                                  skills: data.skills.filter((s) => s !== skill),
                                })
                              }
                              className="text-zinc-400 hover:text-white"
                              aria-label={`Remove ${skill}`}
                            >
                              ×
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-xs text-zinc-400">Email</label>
                        <Input
                          value={data.email}
                          onChange={(e) =>
                            setData({ ...data, email: e.target.value })
                          }
                          className="border-zinc-700 bg-zinc-950 text-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs text-zinc-400">
                          GitHub URL
                        </label>
                        <Input
                          value={data.github}
                          onChange={(e) =>
                            setData({ ...data, github: e.target.value })
                          }
                          className="border-zinc-700 bg-zinc-950 text-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs text-zinc-400">
                          LinkedIn URL
                        </label>
                        <Input
                          value={data.linkedin}
                          onChange={(e) =>
                            setData({ ...data, linkedin: e.target.value })
                          }
                          className="border-zinc-700 bg-zinc-950 text-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs text-zinc-400">
                          Twitter / X URL
                        </label>
                        <Input
                          value={data.twitter}
                          onChange={(e) =>
                            setData({ ...data, twitter: e.target.value })
                          }
                          className="border-zinc-700 bg-zinc-950 text-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs text-zinc-400">
                          Instagram URL
                        </label>
                        <Input
                          value={data.instagram || ""}
                          onChange={(e) =>
                            setData({ ...data, instagram: e.target.value })
                          }
                          className="border-zinc-700 bg-zinc-950 text-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs text-zinc-400">
                          Facebook URL
                        </label>
                        <Input
                          value={data.facebook || ""}
                          onChange={(e) =>
                            setData({ ...data, facebook: e.target.value })
                          }
                          className="border-zinc-700 bg-zinc-950 text-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs text-zinc-400">
                          WhatsApp URL
                        </label>
                        <Input
                          value={data.whatsapp || ""}
                          onChange={(e) =>
                            setData({ ...data, whatsapp: e.target.value })
                          }
                          className="border-zinc-700 bg-zinc-950 text-white"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <Button
                        type="submit"
                        disabled={savingProfile}
                        className="bg-indigo-600 text-white hover:bg-indigo-500"
                      >
                        {savingProfile ? "Saving..." : "Save Profile"}
                      </Button>
                      {statusMsg && (
                        <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                          <Check className="h-3.5 w-3.5" />
                          {statusMsg}
                        </span>
                      )}
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* PROJECTS TAB */}
          <TabsContent value="projects" className="space-y-6">
            <Card className="border-zinc-800 bg-zinc-900/70">
              <CardHeader>
                <CardTitle className="text-white">
                  {editingId ? "Edit Project" : "Add New Project"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleProjectSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="text-xs text-zinc-400">
                        Project Title
                      </label>
                      <Input
                        required
                        value={projTitle}
                        onChange={(e) => setProjTitle(e.target.value)}
                        className="border-zinc-700 bg-zinc-950 text-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs text-zinc-400">
                        Tech Stack (comma-separated)
                      </label>
                      <Input
                        value={projTech}
                        onChange={(e) => setProjTech(e.target.value)}
                        placeholder="Next.js, TypeScript, Tailwind"
                        className="border-zinc-700 bg-zinc-950 text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-zinc-400">Description</label>
                    <Textarea
                      required
                      rows={3}
                      value={projDesc}
                      onChange={(e) => setProjDesc(e.target.value)}
                      className="border-zinc-700 bg-zinc-950 text-white"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="text-xs text-zinc-400">Live URL</label>
                      <Input
                        value={projLive}
                        onChange={(e) => setProjLive(e.target.value)}
                        className="border-zinc-700 bg-zinc-950 text-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs text-zinc-400">
                        GitHub URL
                      </label>
                      <Input
                        value={projGithub}
                        onChange={(e) => setProjGithub(e.target.value)}
                        className="border-zinc-700 bg-zinc-950 text-white"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-700">
                      <Upload className="h-3.5 w-3.5" />
                      {projImage ? "Change Project Image" : "Upload Project Image"}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const url = await uploadFile(file);
                          if (url) setProjImage(url);
                        }}
                      />
                    </label>

                    <label className="inline-flex items-center gap-2 text-xs text-zinc-300">
                      <input
                        type="checkbox"
                        checked={projIsMain}
                        onChange={(e) => setProjIsMain(e.target.checked)}
                        className="rounded border-zinc-700 bg-zinc-950"
                      />
                      Set as Main Featured Project
                    </label>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <Button
                      type="submit"
                      disabled={savingProject}
                      className="bg-indigo-600 text-white hover:bg-indigo-500"
                    >
                      <Plus className="mr-1.5 h-4 w-4" />
                      {editingId ? "Update Project" : "Add Project"}
                    </Button>
                    {editingId && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={resetProjectForm}
                        className="border-zinc-700 bg-zinc-900 text-zinc-300"
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Existing Projects List */}
            <div className="grid gap-4 sm:grid-cols-2">
              {data?.projects.map((p) => (
                <Card
                  key={p.id}
                  className="border-zinc-800 bg-zinc-900/60"
                >
                  <CardContent className="flex flex-col justify-between gap-4 p-5">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-white">{p.title}</h3>
                        {p.isMain && (
                          <Badge className="bg-indigo-600/20 text-indigo-300 border border-indigo-500/30">
                            Main
                          </Badge>
                        )}
                      </div>
                      <p className="line-clamp-2 text-xs text-zinc-400">
                        {p.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {!p.isMain && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleSetMain(p.id)}
                          className="h-8 border-zinc-700 bg-zinc-900 text-xs text-zinc-200 hover:bg-zinc-800"
                        >
                          <Star className="mr-1 h-3 w-3" />
                          Set Main
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => startEditProject(p)}
                        className="h-8 border-zinc-700 bg-zinc-900 text-xs text-zinc-200 hover:bg-zinc-800"
                      >
                        <Pencil className="mr-1 h-3 w-3" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteProject(p.id)}
                        className="h-8 border-red-900/50 bg-zinc-900 text-xs text-red-400 hover:bg-red-950/50"
                      >
                        <Trash2 className="mr-1 h-3 w-3" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* EXPERIENCE & EDUCATION TAB */}
          <TabsContent value="experience" className="space-y-6">
            <Card className="border-zinc-800 bg-zinc-900/70">
              <CardHeader>
                <CardTitle className="text-white">
                  Add Experience or Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddExperience} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <Input
                      required
                      placeholder="Role / Degree"
                      value={expRole}
                      onChange={(e) => setExpRole(e.target.value)}
                      className="border-zinc-700 bg-zinc-950 text-white"
                    />
                    <Input
                      required
                      placeholder="Company / College"
                      value={expCompany}
                      onChange={(e) => setExpCompany(e.target.value)}
                      className="border-zinc-700 bg-zinc-950 text-white"
                    />
                    <Input
                      placeholder="Period (e.g. 2024 - Present)"
                      value={expPeriod}
                      onChange={(e) => setExpPeriod(e.target.value)}
                      className="border-zinc-700 bg-zinc-950 text-white"
                    />
                  </div>
                  <div className="flex gap-4 text-xs text-zinc-300">
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="radio"
                        name="expType"
                        checked={expType === "experience"}
                        onChange={() => setExpType("experience")}
                      />
                      Experience
                    </label>
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="radio"
                        name="expType"
                        checked={expType === "education"}
                        onChange={() => setExpType("education")}
                      />
                      Education
                    </label>
                  </div>
                  <Textarea
                    rows={2}
                    placeholder="Short description..."
                    value={expDesc}
                    onChange={(e) => setExpDesc(e.target.value)}
                    className="border-zinc-700 bg-zinc-950 text-white"
                  />
                  <Button
                    type="submit"
                    className="bg-indigo-600 text-white hover:bg-indigo-500"
                  >
                    <Plus className="mr-1.5 h-4 w-4" />
                    Add Item
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="grid gap-4 sm:grid-cols-2">
              {(data?.experiences ?? []).map((item) => (
                <Card key={item.id} className="border-zinc-800 bg-zinc-900/60">
                  <CardContent className="flex flex-col justify-between gap-3 p-5">
                    <div>
                      <div className="flex items-center justify-between text-xs text-indigo-400">
                        <span>{item.type.toUpperCase()}</span>
                        <span className="text-zinc-500">{item.period}</span>
                      </div>
                      <h3 className="mt-1 font-semibold text-white">
                        {item.role}
                      </h3>
                      <p className="text-xs text-zinc-300">{item.company}</p>
                      {item.description && (
                        <p className="mt-1 text-xs text-zinc-400">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteExperience(item.id)}
                      className="w-fit border-red-900/50 bg-zinc-900 text-xs text-red-400 hover:bg-red-950/50"
                    >
                      <Trash2 className="mr-1 h-3 w-3" />
                      Delete
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* MESSAGES TAB */}
          <TabsContent value="messages" className="space-y-4">
            {messages.length === 0 ? (
              <p className="text-sm text-zinc-400">No messages yet.</p>
            ) : (
              messages.map((m) => (
                <Card key={m._id} className="border-zinc-800 bg-zinc-900/60">
                  <CardContent className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-start">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">
                          {m.name}
                        </span>
                        <span className="text-xs text-indigo-400">
                          {m.email}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-300">{m.message}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteMessage(m._id)}
                      className="w-fit border-red-900/50 bg-zinc-900 text-xs text-red-400 hover:bg-red-950/50"
                    >
                      <Trash2 className="mr-1 h-3 w-3" />
                      Delete
                    </Button>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
