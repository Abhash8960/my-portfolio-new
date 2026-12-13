import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abhas | Full-Stack Developer & UI/UX Portfolio",
  description:
    "Full-Stack Developer specializing in Next.js, React, Node.js, Express, MongoDB, PostgreSQL, Stripe, Razorpay, and AWS.",
  icons: {
    icon: "/api/media/6b1e4cc98c67e5b54c6fa2c0",
  },
  openGraph: {
    title: "Abhas | Full-Stack Developer & UI/UX Portfolio",
    description:
      "Explore my featured projects, skills, experience, and resume.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
