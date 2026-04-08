import { AlertTriangle, Activity, TrendingUp, Shield } from "lucide-react";
import type { Emergency } from "@/api/types";

interface KPIStripProps {
  emergencies: Emergency[];
}

const KPIStrip = ({ emergencies }: KPIStripProps) => {
  const newEvents = emergencies.filter(e => e.trend === "increasing").length;
  const ongoing = emergencies.filter(e => e.status === "active").length;
  const outbreaks = emergencies.filter(e => e.type === "outbreak").length;
  const humanitarian = emergencies.filter(e => e.type === "humanitarian").length;

  const kpis = [
    { label: "New Events", value: newEvents, icon: AlertTriangle, gradient: "kpi-1" },
    { label: "Ongoing Events", value: ongoing, icon: Activity, gradient: "kpi-2" },
    { label: "Outbreaks", value: outbreaks, icon: TrendingUp, gradient: "kpi-3" },
    { label: "Humanitarian", value: humanitarian, icon: Shield, gradient: "kpi-4" },
  ];

  const gradeGroups = [
    { label: "Grade 3", count: emergencies.filter(e => e.grade === 3).length, color: "bg-destructive" },
    { label: "Grade 2", count: emergencies.filter(e => e.grade === 2).length, color: "bg-accent" },
    { label: "Grade 1", count: emergencies.filter(e => e.grade === 1).length, color: "bg-info" },
    { label: "Ungraded", count: emergencies.filter(e => e.grade === null).length, color: "bg-muted" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg p-4 text-primary-foreground"
            style={{ background: `var(--kpi-gradient-${kpis.indexOf(kpi) + 1})` }}
          >
            <div className="flex items-center justify-between mb-2">
              <kpi.icon className="w-5 h-5 opacity-80" />
              <span className="text-2xl font-bold">{kpi.value}</span>
            </div>
            <p className="text-xs opacity-80">{kpi.label}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs font-medium text-muted-foreground">Event Grades:</span>
        {gradeGroups.map((g) => (
          <div key={g.label} className="flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-full ${g.color}`} />
            <span className="text-xs text-muted-foreground">
              {g.label}: <strong className="text-foreground">{g.count}</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KPIStrip;
