"use client";

import { motion } from "framer-motion";
import type { Integration } from "@/data/integrations";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

interface IntegrationCardProps {
  integration: Integration;
  index?: number;
}

export default function IntegrationCard({ integration, index = 0 }: IntegrationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
      whileHover={{ y: -4, scale: 1.02 }}
    >
      <Card hover className="text-center h-full">
        <div
          className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center text-[18px] font-bold"
          style={{ backgroundColor: integration.bg, color: integration.color }}
        >
          {integration.name.charAt(0)}
        </div>
        <Badge variant="default" className="mb-2 text-[10px]">
          {integration.category}
        </Badge>
        <h3 className="text-[14px] font-semibold text-[#0f172a] mb-1">{integration.name}</h3>
        <p className="text-[12px] text-[#64748b] leading-snug">{integration.description}</p>
      </Card>
    </motion.div>
  );
}
