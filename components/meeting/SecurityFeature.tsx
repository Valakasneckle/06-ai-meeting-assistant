import type { SecurityPoint } from "@/data/security";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const accentMap = {
  blue: { icon: "bg-[#e0f2fe] text-[#0369a1]", badge: "blue" as const },
  green: { icon: "bg-[#d1fae5] text-[#10b981]", badge: "green" as const },
  purple: { icon: "bg-[#ede9fe] text-[#8b5cf6]", badge: "purple" as const },
};

interface SecurityFeatureProps {
  feature: SecurityPoint;
}

export default function SecurityFeature({ feature }: SecurityFeatureProps) {
  const Icon = feature.icon;
  const colors = accentMap[feature.accent];

  return (
    <Card hover className="h-full">
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
            colors.icon
          )}
        >
          <Icon className="w-5 h-5" strokeWidth={1.75} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <h3 className="text-[15px] font-semibold text-[#0f172a]">{feature.title}</h3>
            {feature.badge && (
              <Badge variant={colors.badge} className="text-[10px] py-0">
                {feature.badge}
              </Badge>
            )}
          </div>
          <p className="text-[13px] text-[#64748b] leading-relaxed">{feature.description}</p>
        </div>
      </div>
    </Card>
  );
}
