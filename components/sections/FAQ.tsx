"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { MessageCircle } from "lucide-react";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { faqs } from "@/data/faqs";
import { cn } from "@/lib/utils";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" background="white" badge="FAQ">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
        <div className="lg:sticky lg:top-24">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#0f172a] tracking-tight mb-4">
            Questions?{" "}
            <span className="gradient-blue-text">We have answers.</span>
          </h2>
          <p className="text-[17px] text-[#64748b] mb-8">
            Can&apos;t find what you need? Our team is ready to help.
          </p>
          <Button href="/contact" variant="outline">
            <MessageCircle className="w-4 h-4 text-[#0369a1]" />
            Chat with our team
          </Button>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.id}
                className={cn(
                  "rounded-xl border overflow-hidden transition-all duration-200",
                  isOpen ? "border-[#bae6fd] bg-[#f0f9ff]" : "border-[#e2e8f0] bg-white hover:border-[#cbd5e1]"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span
                    className={cn(
                      "text-[15px] font-semibold leading-snug",
                      isOpen ? "text-[#0369a1]" : "text-[#0f172a]"
                    )}
                  >
                    {faq.question}
                  </span>
                  <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                    <ChevronDown className={cn("w-4 h-4", isOpen ? "text-[#0369a1]" : "text-[#94a3b8]")} />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-[14px] text-[#334155] leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
