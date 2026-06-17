"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { meetingSummary } from "@/data/summary";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export default function SummaryCard() {
  const [loaded, setLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setLoaded(true), 500);
    const t2 = setTimeout(() => setShowContent(true), 1000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <Card padding="sm" className="overflow-hidden p-0">
      <div className="px-4 py-3 border-b border-[#f1f5f9] bg-gradient-to-r from-[#f0f9ff] via-[#f5f3ff] to-[#f8fafc] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#0369a1] to-[#8b5cf6] flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-[13px] font-semibold text-[#0f172a]">{meetingSummary.title}</span>
        </div>
        <Badge variant="green">Generated</Badge>
      </div>

      <div className="p-4 space-y-4">
        <AnimatePresence mode="wait">
          {!loaded ? (
            <motion.div key="shimmer" exit={{ opacity: 0 }} className="space-y-3">
              {[80, 65, 90, 55].map((w, i) => (
                <div key={i} className="shimmer h-3 rounded-full" style={{ width: `${w}%` }} />
              ))}
            </motion.div>
          ) : (
            <motion.div key="content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              {showContent && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[13px] text-[#334155] leading-relaxed bg-[#f8fafc] rounded-xl p-3 border border-[#f1f5f9]"
                >
                  {meetingSummary.shortSummary}
                </motion.p>
              )}

              {meetingSummary.sections.map((section, si) => (
                <div key={section.title}>
                  <h4 className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-2">
                    {section.title}
                  </h4>
                  <ul className="space-y-1.5">
                    {showContent &&
                      section.items.map((item, i) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: si * 0.15 + i * 0.08 }}
                          className="flex items-start gap-2 text-[12px] text-[#334155]"
                        >
                          <ArrowRight className="w-3 h-3 text-[#0369a1] mt-0.5 flex-shrink-0" />
                          {item}
                        </motion.li>
                      ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
}
