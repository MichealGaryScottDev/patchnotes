import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "PatchNotes — Auto-generated changelogs from your commits",
  description: "Summarize GitHub commits into shareable release notes instantly.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn(ibmPlexSans.variable, "font-body")}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}