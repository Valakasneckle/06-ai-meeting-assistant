"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import ActionItemCard from "@/components/meeting/ActionItemCard";
import { actionItems as initialItems } from "@/data/action-items";
import type { ActionItem, Status } from "@/data/action-items";

export default function ActionItems() {
  const [items, setItems] = useState<ActionItem[]>(initialItems);

  const toggleStatus = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: (item.status === "done" ? "todo" : "done") as Status,
            }
          : item
      )
    );
  };

  return (
    <Section
      id="action-items"
      background="white"
      badge="Action Items"
      title="Follow-ups that don't fall through the cracks"
      subtitle="Every commitment captured with owner, due date, priority, and status — synced to your workflow tools."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
          >
            <ActionItemCard item={item} interactive onToggle={toggleStatus} />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
