import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Line, ComposedChart } from "recharts";
import type { EpiWeekData } from "@/api/types";

interface EpiCurveProps {
  data: EpiWeekData[];
  title?: string;
}

const EpiCurve = ({ data, title = "Epidemiological Curve" }: EpiCurveProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-5 shadow-card">
      <h3 className="text-sm font-semibold text-card-foreground mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="week" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
          <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "var(--radius)",
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="confirmed" name="Confirmed" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
          <Bar dataKey="suspected" name="Suspected" fill="hsl(var(--primary))" opacity={0.3} radius={[2, 2, 0, 0]} />
          <Line dataKey="deaths" name="Deaths" stroke="hsl(var(--destructive))" strokeWidth={2} dot={{ r: 3 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EpiCurve;
