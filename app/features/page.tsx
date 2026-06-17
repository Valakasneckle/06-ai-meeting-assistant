"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { features } from "@/data/features";

export default function FeaturesPage() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-[#f8fafc] relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[13px] font-semibold text-[#0369a1] bg-[#e0f2fe] px-3 py-1 rounded-full mb-4"
          >
            Features
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl sm:text-6xl font-bold text-[#0f172a] tracking-tight mb-5"
          >
            Built for modern meeting workflows
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[18px] text-[#64748b] max-w-2xl mx-auto mb-8"
          >
            From speaker-aware transcripts to decision tracking — MeetMind AI gives teams a complete
            post-meeting workflow.
          </motion.p>
          <Button href="/contact" size="lg">
            Start Free Trial <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      <Section
        background="white"
        title="Product capabilities"
        subtitle="Eight core features for teams that run on meetings."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card hover className="h-full">
                  <div className="flex gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: feature.bg }}
                    >
                      <Icon className="w-6 h-6" style={{ color: feature.accent }} />
                    </div>
                    <div>
                      <h3 className="text-[18px] font-bold text-[#0f172a] mb-2">{feature.title}</h3>
                      <p className="text-[14px] text-[#64748b] leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Section>

      <section className="py-20 bg-[#0f172a] text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to see MeetMind in action?</h2>
          <p className="text-[#94a3b8] mb-8">
            Start your 14-day free trial or request a personalized demo.
          </p>
          <Button href="/contact" size="lg">
            Request Demo <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
