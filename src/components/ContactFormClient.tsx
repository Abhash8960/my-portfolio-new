"use client";

import { useState } from "react";
import Link from "next/link";
import { Briefcase, Clock, Mail, MapPin, Send } from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactFormClient({ data }: { data: PortfolioData }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const fullMessage = subject.trim()
      ? `[${subject.trim()}] ${message}`
      : message;
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message: fullMessage }),
    });
    if (res.ok) {
      setStatus("sent");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } else {
      setStatus("error");
    }
  }

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          Get in{" "}
          <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
            Touch
          </span>
        </h1>
        <p className="text-xs text-zinc-400">
          <Link href="/" className="hover:text-white">
            Home
          </Link>{" "}
          / <span className="text-zinc-200">Contact</span>
        </p>
        <p className="text-sm text-zinc-400">
          Have a project, opportunity or just want to say hi? I&apos;d love to
          hear from you.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr]">
        <Card className="border-white/10 bg-white/[0.03] backdrop-blur-md">
          <CardContent className="space-y-6 p-6">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-violet-400">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Email</p>
                <p className="text-xs text-zinc-400">
                  {data.email || "abhashpandey8960@gmail.com"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-violet-400">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Location</p>
                <p className="text-xs text-zinc-400">India</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-violet-400">
                <Briefcase className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Work Preference
                </p>
                <p className="text-xs text-zinc-400">
                  Remote / Hybrid / Onsite
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-violet-400">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Availability</p>
                <p className="text-xs text-zinc-400">
                  Open for new opportunities
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-violet-500/20 bg-white/[0.03] backdrop-blur-md">
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                required
                placeholder="Your Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-white/10 bg-[#080612]/80 text-white"
              />
              <Input
                type="email"
                required
                placeholder="Your Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-white/10 bg-[#080612]/80 text-white"
              />
              <Input
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="border-white/10 bg-[#080612]/80 text-white"
              />
              <Textarea
                required
                rows={4}
                placeholder="Your Message *"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="border-white/10 bg-[#080612]/80 text-white"
              />
              <Button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
                <Send className="ml-1.5 h-4 w-4" />
              </Button>
              {status === "sent" && (
                <p className="text-xs text-emerald-400">
                  Message sent! Thank you.
                </p>
              )}
              {status === "error" && (
                <p className="text-xs text-red-400">
                  Failed to send. Please try again.
                </p>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
