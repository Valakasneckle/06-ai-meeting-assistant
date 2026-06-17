"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Section from "@/components/ui/Section";
import IntegrationCard from "@/components/meeting/IntegrationCard";
import { integrations } from "@/data/integrations";

export default function Integrations() {
  return (
    <Section
      id="integrations"
      background="muted"
      badge="Integrations"
      title="Works with the tools your team already uses"
      subtitle="Connect video platforms, calendars, and productivity apps in minutes — no engineering required."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {integrations.map((integration, i) => (
          <IntegrationCard key={integration.id} integration={integration} index={i} />
        ))}
      </div>
      <div className="text-center">
        <Link
          href="/features"
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0369a1] hover:text-[#075985] transition-colors"
        >
          View all integrations
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </Section>
  );
}
