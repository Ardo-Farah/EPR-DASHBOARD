import { CheckCircle } from "lucide-react";

interface ResponseActivitiesProps {
  activities: { category: string; items: string[] }[];
}

const ResponseActivities = ({ activities }: ResponseActivitiesProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-5 shadow-card">
      <h3 className="text-sm font-semibold text-card-foreground mb-4">Response Activities</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {activities.map((group) => (
          <div key={group.category}>
            <h4 className="text-xs font-semibold text-primary mb-2">{group.category}</h4>
            <ul className="space-y-1.5">
              {group.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <CheckCircle className="w-3 h-3 mt-0.5 text-success flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResponseActivities;
