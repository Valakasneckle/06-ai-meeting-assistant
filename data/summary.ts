export interface SummarySection {
  title: string;
  items: string[];
}

export const meetingSummary = {
  title: "Q3 Product Planning — AI Summary",
  shortSummary:
    "The team aligned on Q3 priorities with onboarding redesign and analytics dashboard as top initiatives. Design review scheduled for Friday. Legal review needed for enterprise data residency.",
  sections: [
    {
      title: "Key Decisions",
      items: [
        "Prioritize onboarding redesign for Q3 sprint",
        "Ship analytics dashboard before next enterprise demo cycle",
        "Schedule design review for Friday 9 AM",
        "Engage legal on data residency before enterprise sales calls",
      ],
    },
    {
      title: "Risks & Blockers",
      items: [
        "Analytics dashboard blocking two active enterprise deals",
        "Onboarding conversion down 18% — revenue impact if delayed",
        "Enterprise data residency requirements not yet validated with legal",
      ],
    },
    {
      title: "Next Steps",
      items: [
        "Marcus: Deliver onboarding wireframes by Thursday EOD",
        "Priya: Lead analytics dashboard sprint kickoff",
        "James: Send design review calendar invite today",
        "Sarah: Brief legal on data residency requirements",
      ],
    },
  ] as SummarySection[],
};
