import { cn } from "@/lib/utils";
import Badge from "./Badge";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  background?: "white" | "muted" | "dark";
  badge?: string;
  title?: string;
  subtitle?: string;
  centered?: boolean;
}

const backgrounds = {
  white: "bg-white",
  muted: "bg-[#f8fafc]",
  dark: "bg-[#0f172a] text-white",
};

export default function Section({
  id,
  children,
  className,
  background = "white",
  badge,
  title,
  subtitle,
  centered = true,
}: SectionProps) {
  return (
    <section id={id} className={cn("py-24", backgrounds[background], className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(badge || title || subtitle) && (
          <div className={cn("mb-14", centered && "text-center")}>
            {badge && (
              <Badge variant="blue" className="mb-4">
                {badge}
              </Badge>
            )}
            {title && (
              <h2 className="text-4xl sm:text-5xl font-bold text-[#0f172a] tracking-tight mb-4 dark:text-white">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-[17px] text-[#64748b] max-w-xl mx-auto">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
