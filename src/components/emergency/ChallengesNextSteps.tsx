import { AlertTriangle, ArrowRight } from "lucide-react";

interface ChallengesNextStepsProps {
  challenges: string[];
  nextSteps: string[];
}

const ChallengesNextSteps = ({ challenges, nextSteps }: ChallengesNextStepsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-card border border-border rounded-lg p-5 shadow-card">
        <h3 className="text-sm font-semibold text-card-foreground mb-3 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-warning" />
          Challenges
        </h3>
        <ul className="space-y-2">
          {challenges.map((c, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-warning mt-1.5 flex-shrink-0" />
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-card border border-border rounded-lg p-5 shadow-card">
        <h3 className="text-sm font-semibold text-card-foreground mb-3 flex items-center gap-2">
          <ArrowRight className="w-4 h-4 text-primary" />
          Next Steps
        </h3>
        <ul className="space-y-2">
          {nextSteps.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ChallengesNextSteps;
