"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import { features } from "@/data/features";

export default function Features() {
  return (
    <Section
      id="features"
      background="white"
      badge="Features"
      title="Everything your team needs after every call"
      subtitle="From transcription to decision tracking — one platform for meeting intelligence."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl shadow-card border border-[#e2e8f0] p-6 hover:shadow-card-hover transition-shadow duration-300"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: feature.bg }}
              >
                <Icon className="w-5 h-5" style={{ color: feature.accent }} strokeWidth={1.75} />
              </div>
              <h3 className="text-[15px] font-semibold text-[#0f172a] mb-2">{feature.title}</h3>
              <p className="text-[13px] text-[#64748b] leading-relaxed">{feature.description}</p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
