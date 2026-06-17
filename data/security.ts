import { Lock, Shield, Eye, Users, FileCheck, Server, type LucideIcon } from "lucide-react";

export interface SecurityPoint {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
  accent: "blue" | "green" | "purple";
}

export const securityPoints: SecurityPoint[] = [
  {
    id: "encryption",
    title: "Encrypted Meeting Data",
    description:
      "All recordings, transcripts, and summaries encrypted in transit (TLS 1.3) and at rest (AES-256).",
    icon: Lock,
    badge: "AES-256",
    accent: "green",
  },
  {
    id: "rbac",
    title: "Role-Based Access",
    description:
      "Granular permissions so teams control who can view, edit, or share meeting content.",
    icon: Users,
    accent: "blue",
  },
  {
    id: "workspace",
    title: "Secure Workspace",
    description:
      "Isolated workspaces with SSO, audit logs, and admin controls for enterprise teams.",
    icon: Shield,
    badge: "SOC 2",
    accent: "blue",
  },
  {
    id: "privacy",
    title: "Privacy-Focused Design",
    description:
      "Your meeting data is never used to train AI models. Clear data retention and deletion policies.",
    icon: Eye,
    badge: "GDPR",
    accent: "purple",
  },
  {
    id: "enterprise",
    title: "Enterprise-Ready Controls",
    description:
      "SAML SSO, custom data residency, HIPAA-ready workflows, and dedicated security reviews.",
    icon: Server,
    badge: "Enterprise",
    accent: "green",
  },
  {
    id: "audit",
    title: "Audit-Friendly Workflows",
    description:
      "Complete activity logs, export capabilities, and compliance documentation for regulated industries.",
    icon: FileCheck,
    accent: "purple",
  },
];

export const complianceBadges = ["SOC 2 Type II", "GDPR", "HIPAA Ready", "ISO 27001"];
