"use client";

import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import type { PricingPlan } from "@/data/pricing";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface PricingCardProps {
  plan: PricingPlan;
  annual?: boolean;
  index?: number;
}

export default function PricingCard({ plan, annual = false, index = 0 }: PricingCardProps) {
  const displayPrice = annual && plan.annualPrice !== "Custom" ? plan.annualPrice : plan.price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6 }}
      className={cn(
        "relative rounded-2xl border flex flex-col transition-shadow duration-300 h-full",
        plan.popular
          ? "bg-[#0f172a] border-[#334155] shadow-[0_8px_32px_rgba(3,105,161,0.25)] md:scale-[1.02]"
          : "bg-white border-[#e2e8f0] shadow-card hover:shadow-card-hover"
      )}
    >
      {plan.popular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="flex items-center gap-1.5 bg-gradient-to-r from-[#0369a1] to-[#8b5cf6] text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm">
            <Zap className="w-3 h-3" />
            Most Popular
          </span>
        </div>
      )}

      <div className="p-7 flex-1 flex flex-col">
        <span
          className={cn(
            "text-[12px] font-semibold uppercase tracking-wider",
            plan.popular ? "text-[#0ea5e9]" : "text-[#0369a1]"
          )}
        >
          {plan.name}
        </span>
        <div className="mt-1 flex items-end gap-1">
          <span
            className={cn(
              "text-4xl font-bold tracking-tight",
              plan.popular ? "text-white" : "text-[#0f172a]"
            )}
          >
            {displayPrice}
          </span>
          {plan.price !== "Custom" && (
            <span
              className={cn(
                "text-[14px] font-medium mb-1",
                plan.popular ? "text-[#94a3b8]" : "text-[#64748b]"
              )}
            >
              /{plan.period}
            </span>
          )}
        </div>
        <p
          className={cn(
            "text-[13px] mt-2 mb-5 leading-relaxed",
            plan.popular ? "text-[#94a3b8]" : "text-[#64748b]"
          )}
        >
          {plan.description}
        </p>

        <div className={cn("h-px mb-5", plan.popular ? "bg-[#1e293b]" : "bg-[#f1f5f9]")} />

        <ul className="space-y-3 flex-1">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <div
                className={cn(
                  "w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                  plan.popular ? "bg-[#0369a1]" : "bg-[#e0f2fe]"
                )}
              >
                <Check
                  className={cn("w-2.5 h-2.5", plan.popular ? "text-white" : "text-[#0369a1]")}
                  strokeWidth={3}
                />
              </div>
              <span
                className={cn(
                  "text-[13px] leading-snug",
                  plan.popular ? "text-[#cbd5e1]" : "text-[#334155]"
                )}
              >
                {feature}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-7">
          <Button
            href="/contact"
            variant={plan.popular ? "primary" : "outline"}
            className={cn("w-full", plan.popular && "gradient-btn")}
          >
            {plan.cta}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
