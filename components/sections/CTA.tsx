"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

const bullets = [
  "Free forever plan — no credit card required",
  "Setup in 2 minutes on your next call",
  "Cancel anytime, export everything",
];

export default function CTA() {
  return (
    <section className="py-24 bg-[#0f172a] overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#8b5cf6] opacity-10 blur-[100px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="blue" className="mb-6 bg-[#0ea5e9]/10 text-[#0ea5e9] border-[#0ea5e9]/20">
            Start today
          </Badge>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 leading-tight">
            Your next meeting could be
            <br />
            <span className="text-[#0ea5e9]">your most productive one.</span>
          </h2>

          <p className="text-[18px] text-[#94a3b8] max-w-xl mx-auto mb-10">
            Join 12,000+ teams who never leave a meeting without clarity.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-10">
            {bullets.map((bullet) => (
              <div key={bullet} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#10b981] flex-shrink-0" />
                <span className="text-[14px] text-[#cbd5e1]">{bullet}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contact" size="lg" className="group shadow-lg shadow-[#0369a1]/30">
              Start Free Trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="lg"
              className="border-[#1e293b] text-[#94a3b8] hover:text-white hover:border-[#334155] bg-transparent"
            >
              Request Demo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
