"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, PlayCircle, Users, Star, TrendingUp } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

const stats = [
  { icon: Users, value: "12,000+", label: "Teams using MeetMind" },
  { icon: Star, value: "4.9/5", label: "Average rating" },
  { icon: TrendingUp, value: "73%", label: "Fewer follow-up emails" },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 gradient-hero pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-4xl mx-auto text-center">
          <motion.div variants={item} className="mb-8">
            <Badge variant="blue" pulse>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0369a1] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0369a1]" />
              </span>
              AI-Powered Meeting Intelligence
              <ArrowRight className="w-3.5 h-3.5" />
            </Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] mb-6"
          >
            Turn every meeting into{" "}
            <span className="gradient-blue-text">clear decisions</span>
            <br />
            and action items
          </motion.h1>

          <motion.p
            variants={item}
            className="text-xl text-[#475569] leading-relaxed max-w-2xl mx-auto mb-10"
          >
            MeetMind AI records meetings, summarizes conversations, extracts action items, and
            helps teams follow up faster — so nothing important gets lost after the call ends.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button href="/contact" size="lg" className="group shadow-lg shadow-[#0369a1]/20">
              Start Free Trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button href="/features" variant="ghost" size="lg">
              <PlayCircle className="w-5 h-5 text-[#0369a1]" />
              View Demo
            </Button>
          </motion.div>

          <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#f0f9ff] border border-[#bae6fd] flex items-center justify-center">
                  <Icon className="w-4 h-4 text-[#0369a1]" />
                </div>
                <div className="text-left">
                  <div className="text-[15px] font-bold text-[#0f172a]">{value}</div>
                  <div className="text-[12px] text-[#64748b]">{label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
