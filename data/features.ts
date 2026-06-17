import {
  Sparkles,
  CheckSquare,
  Mic2,
  Search,
  Users,
  Calendar,
  GitBranch,
  Shield,
  type LucideIcon,
} from "lucide-react";

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  bg: string;
}

export const features: Feature[] = [
  {
    id: "ai-summaries",
    title: "AI Meeting Summaries",
    description:
      "Generate structured summaries with key decisions, risks, and next steps within seconds of every call.",
    icon: Sparkles,
    accent: "#8b5cf6",
    bg: "#f5f3ff",
  },
  {
    id: "action-items",
    title: "Action Item Extraction",
    description:
      "Automatically detect commitments, assign owners, and sync tasks to your team's workflow tools.",
    icon: CheckSquare,
    accent: "#10b981",
    bg: "#f0fdf4",
  },
  {
    id: "transcripts",
    title: "Speaker-Aware Transcripts",
    description:
      "99%+ accurate transcription with speaker diarization across 30+ languages and technical vocabulary.",
    icon: Mic2,
    accent: "#0369a1",
    bg: "#f0f9ff",
  },
  {
    id: "search",
    title: "Searchable Meeting Library",
    description:
      "Find any decision, quote, or topic across your entire meeting history with semantic search.",
    icon: Search,
    accent: "#f59e0b",
    bg: "#fffbeb",
  },
  {
    id: "collaboration",
    title: "Team Collaboration",
    description:
      "Share summaries, comment on decisions, and keep stakeholders aligned without another status meeting.",
    icon: Users,
    accent: "#0ea5e9",
    bg: "#e0f2fe",
  },
  {
    id: "calendar",
    title: "Calendar Integrations",
    description:
      "Connect Google Calendar and Outlook so MeetMind joins the right meetings automatically.",
    icon: Calendar,
    accent: "#0369a1",
    bg: "#f0f9ff",
  },
  {
    id: "decisions",
    title: "Decision Tracking",
    description:
      "Capture and track decisions over time so teams never lose context on why choices were made.",
    icon: GitBranch,
    accent: "#8b5cf6",
    bg: "#f5f3ff",
  },
  {
    id: "security",
    title: "Secure Workspace",
    description:
      "Enterprise-grade encryption, role-based access, and compliance-ready controls for sensitive conversations.",
    icon: Shield,
    accent: "#10b981",
    bg: "#f0fdf4",
  },
];
