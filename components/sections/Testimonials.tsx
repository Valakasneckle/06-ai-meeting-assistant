"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <Section
      id="testimonials"
      background="muted"
      badge="Customer Stories"
      title="Teams ship faster with MeetMind"
      subtitle="See how product, sales, and operations teams turn meetings into momentum."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <Card hover className="h-full flex flex-col">
              <Quote className="w-8 h-8 text-[#bae6fd] mb-4" />
              <p className="text-[15px] text-[#334155] leading-relaxed flex-1 mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <p className="text-[14px] font-semibold text-[#0f172a]">{t.author}</p>
                  <p className="text-[12px] text-[#64748b]">
                    {t.role}, {t.company}
                  </p>
                </div>
                {t.metric && <Badge variant="green">{t.metric}</Badge>}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
