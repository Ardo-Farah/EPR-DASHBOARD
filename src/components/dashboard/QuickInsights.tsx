import { AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import type { QuickInsight } from "@/api/types";

interface QuickInsightsProps {
  insights: QuickInsight[];
}

const QuickInsights = ({ insights }: QuickInsightsProps) => {
  const iconMap = {
    warning: AlertTriangle,
    success: CheckCircle,
    destructive: XCircle,
  };

  const colorMap = {
    warning: "text-warning border-warning/20 bg-warning/5",
    success: "text-success border-success/20 bg-success/5",
    destructive: "text-destructive border-destructive/20 bg-destructive/5",
  };

  return (
    <div className="bg-card border border-border rounded-lg p-5 shadow-card">
      <h3 className="text-sm font-semibold text-card-foreground mb-3">Quick Insights</h3>
      <div className="space-y-2">
        {insights.map((insight, i) => {
          const Icon = iconMap[insight.type];
          return (
            <div
              key={i}
              className={`flex items-start gap-2 text-xs p-2.5 rounded-md border ${colorMap[insight.type]}`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <Icon className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
              <span className="text-card-foreground">{insight.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuickInsights;
