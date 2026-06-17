import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "blue" | "green" | "purple" | "amber";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  pulse?: boolean;
}

const variants: Record<BadgeVariant, string> = {
  default: "bg-[#f1f5f9] text-[#475569] border-[#e2e8f0]",
  blue: "bg-[#e0f2fe] text-[#0369a1] border-[#bae6fd]",
  green: "bg-[#d1fae5] text-[#10b981] border-[#a7f3d0]",
  purple: "bg-[#ede9fe] text-[#8b5cf6] border-[#ddd6fe]",
  amber: "bg-[#fef3c7] text-[#f59e0b] border-[#fde68a]",
};

export default function Badge({
  children,
  variant = "default",
  className,
  pulse = false,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[12px] font-semibold px-3 py-1 rounded-full border",
        variants[variant],
        pulse && "pulse-ring",
        className
      )}
    >
      {children}
    </span>
  );
}
