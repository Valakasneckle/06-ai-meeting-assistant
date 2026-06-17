import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ai-meeting-assistant-website.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MeetMind AI — Turn Meetings Into Clear Decisions",
    template: "%s | MeetMind AI",
  },
  description:
    "MeetMind AI records meetings, generates AI summaries, extracts action items, and helps teams follow up faster. Built for modern SaaS teams.",
  keywords: [
    "AI meeting assistant",
    "meeting transcription",
    "meeting summary",
    "action items",
    "productivity SaaS",
  ],
  openGraph: {
    title: "MeetMind AI — AI Meeting Assistant for Productive Teams",
    description:
      "Turn every meeting into clear decisions and action items with MeetMind AI.",
    url: siteUrl,
    siteName: "MeetMind AI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-[#f8fafc] text-[#0f172a] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
