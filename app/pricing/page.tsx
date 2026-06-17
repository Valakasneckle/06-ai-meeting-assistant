"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, X, ArrowRight } from "lucide-react";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import PricingCard from "@/components/meeting/PricingCard";
import { pricingPlans } from "@/data/pricing";

const comparisonRows = [
  { feature: "Meetings per month", starter: "5", pro: "Unlimited", business: "Unlimited" },
  { feature: "Transcription", starter: "30 min/meeting", pro: "Unlimited", business: "Unlimited" },
  { feature: "AI summaries", starter: "Basic", pro: "Advanced", business: "Custom templates" },
  { feature: "Action item extraction", starter: true, pro: true, business: true },
  { feature: "Integrations", starter: "2", pro: "40+", business: "40+ + Custom" },
  { feature: "SSO / SAML", starter: false, pro: false, business: true },
  { feature: "SLA guarantee", starter: false, pro: false, business: true },
];

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="w-4 h-4 text-[#10b981] mx-auto" strokeWidth={2.5} />
    ) : (
      <X className="w-4 h-4 text-[#cbd5e1] mx-auto" />
    );
  }
  return <span className="text-[13px] text-[#334155] text-center block">{value}</span>;
}

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="pt-20">
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl sm:text-6xl font-bold text-[#0f172a] tracking-tight mb-5"
          >
            Simple, transparent pricing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[18px] text-[#64748b] max-w-xl mx-auto mb-8"
          >
            Start free, scale as you grow. No surprise charges.
          </motion.p>
          <div className="inline-flex items-center gap-1 bg-[#f1f5f9] rounded-xl p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`text-[13px] font-semibold px-5 py-2.5 rounded-lg cursor-pointer ${
                !annual ? "bg-white text-[#0f172a] shadow-sm" : "text-[#64748b]"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`text-[13px] font-semibold px-5 py-2.5 rounded-lg cursor-pointer ${
                annual ? "bg-white text-[#0f172a] shadow-sm" : "text-[#64748b]"
              }`}
            >
              Annual (Save 20%)
            </button>
          </div>
        </div>
      </section>

      <section className="pb-20 bg-[#f8fafc]">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {pricingPlans.map((plan, i) => (
            <PricingCard key={plan.id} plan={plan} annual={annual} index={i} />
          ))}
        </div>
      </section>

      <Section background="white" title="Compare plans" centered>
        <div className="rounded-2xl border border-[#e2e8f0] overflow-hidden shadow-card max-w-4xl mx-auto">
          <div className="grid grid-cols-4 bg-[#f8fafc] border-b border-[#e2e8f0] text-[13px] font-semibold">
            <div className="p-4 text-[#94a3b8]">Feature</div>
            <div className="p-4 text-center">Starter</div>
            <div className="p-4 text-center bg-[#0f172a] text-white">Pro</div>
            <div className="p-4 text-center">Business</div>
          </div>
          {comparisonRows.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-4 border-b border-[#f1f5f9] last:border-0 ${
                i % 2 === 0 ? "bg-white" : "bg-[#fafafa]"
              }`}
            >
              <div className="p-4 text-[13px] font-medium text-[#334155]">{row.feature}</div>
              <div className="p-4"><Cell value={row.starter} /></div>
              <div className="p-4 bg-[#0f172a]/[0.02]"><Cell value={row.pro} /></div>
              <div className="p-4"><Cell value={row.business} /></div>
            </div>
          ))}
        </div>
      </Section>

      <section className="py-20 bg-[#0f172a] text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-white mb-4">Start your free trial today</h2>
          <Button href="/contact" size="lg">
            Get started free <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
