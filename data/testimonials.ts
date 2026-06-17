export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "MeetMind cut our post-meeting follow-up time by 70%. Action items land in Slack before anyone leaves the call.",
    author: "Rachel Chen",
    role: "Head of Product",
    company: "Northline SaaS",
    metric: "70% faster follow-up",
  },
  {
    id: "2",
    quote:
      "Our sales team finally has searchable context from every customer call. No more 'what did they say last time?'",
    author: "David Okonkwo",
    role: "VP Sales",
    company: "Scalepath",
    metric: "100% call coverage",
  },
  {
    id: "3",
    quote:
      "Security review was straightforward — SOC 2, encryption, and clear data policies. We rolled out to 200 seats in a week.",
    author: "Elena Vasquez",
    role: "IT Director",
    company: "Meridian Health",
    metric: "200 seats in 1 week",
  },
  {
    id: "4",
    quote:
      "Decision tracking alone is worth it. We can trace why we chose a direction six months later without digging through notes.",
    author: "Tom Bradley",
    role: "COO",
    company: "ForgeOps",
    metric: "Zero lost decisions",
  },
];
