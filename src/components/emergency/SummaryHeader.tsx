import type { Emergency } from "@/api/types";
import { Skull, Users, TrendingUp, MapPin, Activity } from "lucide-react";

interface SummaryHeaderProps {
  emergency: Emergency;
}

const SummaryHeader = ({ emergency }: SummaryHeaderProps) => {
  const metrics = [
    { label: "Total Cases", value: emergency.totalCases.toLocaleString(), icon: Users },
    { label: "New Cases", value: `+${emergency.newCases}`, icon: TrendingUp },
    { label: "Deaths", value: emergency.totalDeaths, icon: Skull },
    { label: "CFR", value: `${emergency.cfr}%`, icon: Activity },
    { label: "Counties", value: emergency.countiesAffected, icon: MapPin },
  ];

  return (
    <div className="bg-primary rounded-lg p-5 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-primary-foreground">{emergency.name} — Situation Summary</h2>
        <span className="text-xs text-primary-foreground/70">Last updated: {emergency.lastUpdated}</span>
      </div>
      <div className="grid grid-cols-5 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="text-center">
            <m.icon className="w-4 h-4 mx-auto mb-1 text-primary-foreground/70" />
            <p className="text-2xl font-bold text-primary-foreground">{m.value}</p>
            <p className="text-[10px] text-primary-foreground/70">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SummaryHeader;
