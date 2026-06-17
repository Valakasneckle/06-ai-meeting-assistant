export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: "1",
    question: "How does MeetMind AI join my meetings?",
    answer:
      "MeetMind connects to your calendar and automatically joins meetings via Zoom, Google Meet, or Microsoft Teams. It appears as a silent participant — no downloads required for attendees.",
  },
  {
    id: "2",
    question: "Is my meeting data private and secure?",
    answer:
      "Yes. All data is encrypted end-to-end. We are SOC 2 Type II certified and GDPR compliant. Your meeting data is never used to train AI models.",
  },
  {
    id: "3",
    question: "What platforms are supported?",
    answer:
      "MeetMind works with Zoom, Google Meet, Microsoft Teams, and Webex. Integrations include Slack, Notion, Google Calendar, and 40+ additional tools.",
  },
  {
    id: "4",
    question: "How accurate is the transcription?",
    answer:
      "Our engine achieves 97–99% accuracy with clear audio, speaker diarization, and support for 30+ languages including technical vocabulary from your workspace.",
  },
  {
    id: "5",
    question: "Can I edit summaries and action items?",
    answer:
      "Absolutely. Every summary, action item, and transcript is fully editable. Changes sync to connected tools like Notion and Slack in real time.",
  },
  {
    id: "6",
    question: "What happens to my data if I cancel?",
    answer:
      "You have 30 days to export all data in PDF, DOCX, or JSON format. After that, data is securely deleted from our servers.",
  },
];
