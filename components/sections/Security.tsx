"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Badge from "@/components/ui/Badge";
import SecurityFeature from "@/components/meeting/SecurityFeature";
import { securityPoints, complianceBadges } from "@/data/security";

export default function Security() {
  return (
    <Section
      id="security"
      background="muted"
      badge="Security & Trust"
      title="Enterprise-grade security, built in"
      subtitle="Your meetings contain sensitive information. MeetMind protects them with encryption, access controls, and compliance-ready workflows."
    >
      <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
        {complianceBadges.map((badge) => (
          <Badge key={badge} variant="blue">
            {badge}
          </Badge>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {securityPoints.map((feature, i) => (
          <motion.div
            key={feature.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
          >
            <SecurityFeature feature={feature} />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-[#0f172a] rounded-2xl p-8 text-center"
      >
        <p className="text-[15px] font-semibold text-white mb-2">
          Trusted by security-conscious teams worldwide
        </p>
        <Link
          href="/security"
          className="text-[13px] font-semibold text-[#0ea5e9] hover:text-[#38bdf8] transition-colors"
        >
          View full security documentation →
        </Link>
      </motion.div>
    </Section>
  );
}
