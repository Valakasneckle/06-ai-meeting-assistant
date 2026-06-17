"use client";

import { motion } from "framer-motion";
import { CheckSquare, Square, Clock } from "lucide-react";
import type { ActionItem } from "@/data/action-items";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const priorityVariant = {
  high: "amber" as const,
  medium: "blue" as const,
  low: "default" as const,
};

const statusLabel = {
  todo: "To Do",
  in_progress: "In Progress",
  done: "Done",
};

interface ActionItemCardProps {
  item: ActionItem;
  interactive?: boolean;
  onToggle?: (id: string) => void;
}

export default function ActionItemCard({
  item,
  interactive = false,
  onToggle,
}: ActionItemCardProps) {
  const isDone = item.status === "done";

  return (
    <motion.div
      layout
      whileHover={interactive ? { y: -2 } : undefined}
      className={cn(
        "flex items-start gap-3 p-4 rounded-xl border transition-all duration-200",
        isDone
          ? "bg-[#f8fafc] border-[#f1f5f9]"
          : "bg-white border-[#e2e8f0] hover:border-[#bae6fd] hover:bg-[#f0f9ff]/50",
        interactive && "cursor-pointer"
      )}
      onClick={() => interactive && onToggle?.(item.id)}
      role={interactive ? "button" : undefined}
    >
      <div className="flex-shrink-0 mt-0.5">
        {isDone ? (
          <CheckSquare className="w-4 h-4 text-[#10b981]" />
        ) : (
          <Square className="w-4 h-4 text-[#cbd5e1]" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-[13px] font-medium mb-2",
            isDone ? "text-[#94a3b8] line-through" : "text-[#0f172a]"
          )}
        >
          {item.task}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5">
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
              style={{ backgroundColor: item.ownerColor }}
            >
              {item.ownerInitials}
            </div>
            <span className="text-[11px] text-[#64748b]">{item.owner.split(" ")[0]}</span>
          </div>
          <span className="flex items-center gap-1 text-[11px] text-[#64748b]">
            <Clock className="w-3 h-3" />
            {item.dueDate}
          </span>
          <Badge variant={priorityVariant[item.priority]} className="text-[10px] py-0 capitalize">
            {item.priority}
          </Badge>
          <Badge variant={isDone ? "green" : "blue"} className="text-[10px] py-0">
            {statusLabel[item.status]}
          </Badge>
        </div>
      </div>
    </motion.div>
  );
}

export function ActionItemCardCompact({ item }: { item: ActionItem }) {
  return (
    <Card padding="sm" hover className="p-4">
      <ActionItemCard item={item} />
    </Card>
  );
}
