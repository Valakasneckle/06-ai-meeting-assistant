export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  annualPrice: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$0",
    annualPrice: "$0",
    period: "mo",
    description: "For individuals and small teams exploring AI meeting assistance.",
    features: [
      "5 meetings per month",
      "AI transcription (30 min limit)",
      "Basic meeting summaries",
      "Action item extraction",
      "7-day storage",
      "Zoom & Google Meet",
    ],
    cta: "Get started free",
  },
  {
    id: "pro",
    name: "Pro",
    price: "$29",
    annualPrice: "$23",
    period: "mo",
    description: "For growing teams that need unlimited recordings and integrations.",
    features: [
      "Unlimited meetings",
      "Unlimited transcription",
      "Advanced AI summaries",
      "Action items with assignments",
      "Unlimited storage",
      "All integrations",
      "Speaker identification",
      "Semantic search",
      "Priority support",
    ],
    cta: "Start 14-day free trial",
    popular: true,
  },
  {
    id: "business",
    name: "Business",
    price: "Custom",
    annualPrice: "Custom",
    period: "mo",
    description: "For organizations requiring security, compliance, and custom workflows.",
    features: [
      "Everything in Pro",
      "SSO / SAML 2.0",
      "GDPR & HIPAA compliance",
      "Custom data retention",
      "Dedicated success manager",
      "99.9% uptime SLA",
      "API access",
      "Custom integrations",
    ],
    cta: "Contact sales",
  },
];
