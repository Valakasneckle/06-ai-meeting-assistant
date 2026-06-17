export interface TranscriptLine {
  id: string;
  speaker: string;
  initials: string;
  color: string;
  time: string;
  text: string;
  highlight?: boolean;
}

export const meetingMeta = {
  title: "Q3 Product Planning",
  date: "Jun 16, 2026",
  duration: "42 min",
  participants: 4,
};

export const transcriptLines: TranscriptLine[] = [
  {
    id: "1",
    speaker: "Sarah Kim",
    initials: "SK",
    color: "#0369a1",
    time: "09:02",
    text: "Let's align on Q3 priorities. We need to finalize the roadmap by end of week.",
    highlight: true,
  },
  {
    id: "2",
    speaker: "Marcus Torres",
    initials: "MT",
    color: "#8b5cf6",
    time: "09:03",
    text: "Onboarding conversion is down 18%. I recommend we prioritize the onboarding redesign sprint.",
    highlight: true,
  },
  {
    id: "3",
    speaker: "Priya Nair",
    initials: "PN",
    color: "#10b981",
    time: "09:05",
    text: "The analytics dashboard is blocking two enterprise deals. That needs to ship before the next demo cycle.",
    highlight: true,
  },
  {
    id: "4",
    speaker: "Sarah Kim",
    initials: "SK",
    color: "#0369a1",
    time: "09:07",
    text: "Agreed. Marcus owns onboarding wireframes by Thursday. Priya leads the dashboard sprint.",
  },
  {
    id: "5",
    speaker: "James Liu",
    initials: "JL",
    color: "#f59e0b",
    time: "09:09",
    text: "I'll coordinate design review for Friday morning and send the calendar invite today.",
  },
  {
    id: "6",
    speaker: "Marcus Torres",
    initials: "MT",
    color: "#8b5cf6",
    time: "09:11",
    text: "Should we loop in legal on the enterprise data residency requirements before the next sales call?",
  },
];
