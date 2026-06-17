"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import SummaryCard from "@/components/meeting/SummaryCard";

export default function SummaryPreview() {
  return (
    <Section
      id="summary"
      background="muted"
      badge="AI Summary"
      title="Instant summaries your team can act on"
      subtitle="Key decisions, risks, blockers, and next steps — structured and shareable within seconds of every meeting."
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="max-w-2xl mx-auto"
      >
        <SummaryCard />
      </motion.div>
    </Section>
  );
}
