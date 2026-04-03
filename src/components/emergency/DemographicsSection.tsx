import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { DemographicData } from "@/data/mockData";

interface DemographicsSectionProps {
  data: DemographicData[];
}

const DemographicsSection = ({ data }: DemographicsSectionProps) => {
  const chartData = data.map(d => ({
    ...d,
    maleNeg: -d.male,
  }));

  const totalMale = data.reduce((s, d) => s + d.male, 0);
  const totalFemale = data.reduce((s, d) => s + d.female, 0);
  const total = totalMale + totalFemale;

  return (
    <div className="bg-card border border-border rounded-lg p-5 shadow-card">
      <h3 className="text-sm font-semibold text-card-foreground mb-1">Demographics</h3>
      <div className="flex items-center gap-4 mb-4">
        <span className="text-xs text-muted-foreground">
          Male: <strong className="text-card-foreground">{totalMale}</strong> ({((totalMale / total) * 100).toFixed(1)}%)
        </span>
        <span className="text-xs text-muted-foreground">
          Female: <strong className="text-card-foreground">{totalFemale}</strong> ({((totalFemale / total) * 100).toFixed(1)}%)
        </span>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis type="number" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
          <YAxis dataKey="ageGroup" type="category" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} width={50} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "var(--radius)",
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="male" name="Male" fill="hsl(var(--primary))" radius={[0, 2, 2, 0]} />
          <Bar dataKey="female" name="Female" fill="hsl(var(--accent))" radius={[0, 2, 2, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DemographicsSection;
