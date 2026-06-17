"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import TranscriptCard from "@/components/meeting/TranscriptCard";

export default function TranscriptPreview() {
  return (
    <Section
      id="transcript"
      background="white"
      badge="Live Transcript"
      title="See every word, organized by speaker"
      subtitle="Speaker-aware transcripts with timestamps, highlights, and meeting context — ready before you leave the call."
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <TranscriptCard />
      </motion.div>
    </Section>
  );
}
