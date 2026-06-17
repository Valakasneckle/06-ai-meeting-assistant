import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
}

const paddingMap = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export default function Card({
  children,
  className,
  hover = false,
  padding = "md",
}: CardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-[#e2e8f0] shadow-card",
        paddingMap[padding],
        hover && "hover:shadow-card-hover transition-shadow duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}
