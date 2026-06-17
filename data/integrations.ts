export type IntegrationCategory = "Video" | "Communication" | "Productivity" | "Calendar";

export interface Integration {
  id: string;
  name: string;
  description: string;
  category: IntegrationCategory;
  color: string;
  bg: string;
}

export const integrations: Integration[] = [
  {
    id: "zoom",
    name: "Zoom",
    description: "Auto-join and record Zoom meetings with speaker-aware transcripts.",
    category: "Video",
    color: "#2D8CFF",
    bg: "#EFF6FF",
  },
  {
    id: "google-meet",
    name: "Google Meet",
    description: "Seamless integration with Google Workspace and Meet recordings.",
    category: "Video",
    color: "#00AC47",
    bg: "#F0FDF4",
  },
  {
    id: "teams",
    name: "Microsoft Teams",
    description: "Connect Teams calls and push summaries to Microsoft 365 workflows.",
    category: "Video",
    color: "#6264A7",
    bg: "#F5F3FF",
  },
  {
    id: "slack",
    name: "Slack",
    description: "Post meeting summaries and action items to channels automatically.",
    category: "Communication",
    color: "#4A154B",
    bg: "#FDF4FF",
  },
  {
    id: "notion",
    name: "Notion",
    description: "Sync meeting notes, decisions, and action items to your workspace.",
    category: "Productivity",
    color: "#000000",
    bg: "#F8F8F8",
  },
  {
    id: "google-calendar",
    name: "Google Calendar",
    description: "Auto-detect meetings from your calendar and join at the right time.",
    category: "Calendar",
    color: "#4285F4",
    bg: "#EFF6FF",
  },
];
