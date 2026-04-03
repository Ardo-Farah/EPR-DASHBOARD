import { useNavigate } from "react-router-dom";
import { Emergency } from "@/data/mockData";
import { TrendingUp, TrendingDown, Minus, ChevronRight, Skull, Users, MapPin } from "lucide-react";

interface EmergencyCardProps {
  emergency: Emergency;
}

const EmergencyCard = ({ emergency }: EmergencyCardProps) => {
  const navigate = useNavigate();
  const isFlood = emergency.id === "floods";

  const handleClick = () => {
    navigate(isFlood ? "/floods" : `/emergency/${emergency.id}`);
  };

  const TrendIcon = emergency.trend === "increasing" ? TrendingUp : emergency.trend === "decreasing" ? TrendingDown : Minus;
  const trendColor = emergency.trend === "increasing" ? "text-destructive" : emergency.trend === "decreasing" ? "text-success" : "text-muted-foreground";
  const trendBg = emergency.trend === "increasing" ? "bg-destructive/10" : emergency.trend === "decreasing" ? "bg-success/10" : "bg-muted";

  const gradeColor = emergency.grade === 3 ? "bg-destructive text-destructive-foreground" : emergency.grade === 2 ? "bg-accent text-accent-foreground" : emergency.grade === 1 ? "bg-info text-info-foreground" : "bg-muted text-muted-foreground";

  return (
    <button
      onClick={handleClick}
      className="w-full text-left bg-card border border-border rounded-lg p-5 shadow-card hover:shadow-card-hover transition-all duration-200 group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-card-foreground">{emergency.name}</h3>
          <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${gradeColor}`}>
            {emergency.grade ? `Grade ${emergency.grade}` : "Ungraded"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${trendBg} ${trendColor}`}>
            <TrendIcon className="w-3 h-3" />
            {emergency.trend}
          </span>
          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-3">
        {!isFlood && (
          <>
            <div>
              <p className="text-xs text-muted-foreground">Total Cases</p>
              <p className="text-xl font-bold text-card-foreground">{emergency.totalCases.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">New Cases (Epi Week)</p>
              <p className="text-xl font-bold text-primary">+{emergency.newCases}</p>
            </div>
          </>
        )}
        <div className="flex items-center gap-2">
          <Skull className="w-3.5 h-3.5 text-destructive" />
          <div>
            <p className="text-xs text-muted-foreground">Deaths</p>
            <p className="text-base font-semibold text-card-foreground">{emergency.totalDeaths}</p>
          </div>
        </div>
        {!isFlood && emergency.cfr > 0 && (
          <div>
            <p className="text-xs text-muted-foreground">CFR</p>
            <p className="text-base font-semibold text-card-foreground">{emergency.cfr}%</p>
          </div>
        )}
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-info" />
          <div>
            <p className="text-xs text-muted-foreground">Counties</p>
            <p className="text-base font-semibold text-card-foreground">{emergency.countiesAffected}</p>
          </div>
        </div>
      </div>
    </button>
  );
};

export default EmergencyCard;
