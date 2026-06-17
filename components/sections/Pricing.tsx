"use client";

import { useState } from "react";
import Section from "@/components/ui/Section";
import PricingCard from "@/components/meeting/PricingCard";
import { pricingPlans } from "@/data/pricing";

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <Section
      id="pricing"
      background="white"
      badge="Pricing"
      title="Simple, transparent pricing"
      subtitle="Start free. Upgrade when your team is ready. No surprise charges."
    >
      <div className="flex justify-center mb-10">
        <div className="inline-flex items-center gap-1 bg-[#f1f5f9] rounded-xl p-1">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`text-[13px] font-semibold px-5 py-2.5 rounded-lg transition-all cursor-pointer ${
              !annual ? "bg-white text-[#0f172a] shadow-sm" : "text-[#64748b]"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`text-[13px] font-semibold px-5 py-2.5 rounded-lg transition-all flex items-center gap-2 cursor-pointer ${
              annual ? "bg-white text-[#0f172a] shadow-sm" : "text-[#64748b]"
            }`}
          >
            Annual
            <span className="text-[10px] font-bold text-[#10b981] bg-[#d1fae5] px-1.5 py-0.5 rounded-full">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center max-w-5xl mx-auto">
        {pricingPlans.map((plan, i) => (
          <PricingCard key={plan.id} plan={plan} annual={annual} index={i} />
        ))}
      </div>

      <p className="text-center text-[13px] text-[#94a3b8] mt-8">
        All plans include a 14-day free trial. No credit card required.
      </p>
    </Section>
  );
}
