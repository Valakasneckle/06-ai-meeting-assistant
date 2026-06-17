"use client";

import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import SecurityFeature from "@/components/meeting/SecurityFeature";
import { securityPoints, complianceBadges } from "@/data/security";

export default function SecurityPage() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-[#0f172a] relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[13px] font-semibold text-[#0ea5e9] bg-[#0ea5e9]/10 border border-[#0ea5e9]/20 px-3 py-1 rounded-full mb-4"
          >
            Security & Trust
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl sm:text-6xl font-bold text-white tracking-tight mb-5"
          >
            Your meetings are safe with us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[18px] text-[#94a3b8] max-w-2xl mx-auto mb-8"
          >
            Encryption, access controls, and compliance-ready workflows for teams that handle
            sensitive conversations every day.
          </motion.p>
          <div className="flex flex-wrap justify-center gap-3">
            {complianceBadges.map((badge) => (
              <Badge key={badge} variant="blue" className="bg-[#0ea5e9]/10 text-[#0ea5e9] border-[#0ea5e9]/30">
                {badge}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      <Section background="muted" title="Security at every layer">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
      </Section>

      <Section background="white" title="Infrastructure you can trust">
        <div className="max-w-2xl mx-auto">
          {[
            "AWS SOC 2 & ISO 27001 certified infrastructure",
            "Multi-region deployment with automatic failover",
            "Daily encrypted backups with 30-day retention",
            "DDoS protection and WAF with OWASP Top 10 rules",
            "VPC isolation with private subnets",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 mb-3">
              <CheckCircle className="w-4 h-4 text-[#10b981] flex-shrink-0" />
              <span className="text-[14px] text-[#334155]">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <section className="py-20 bg-[#0f172a] text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-white mb-4">Have security questions?</h2>
          <Button href="/contact" size="lg">
            Talk to our team <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
