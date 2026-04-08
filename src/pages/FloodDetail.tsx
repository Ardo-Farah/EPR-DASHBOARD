import DashboardLayout from "@/components/layout/DashboardLayout";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Home, MapPin, Skull, Building, AlertTriangle, CheckCircle } from "lucide-react";
import { useFloodData } from "@/hooks/useFloodData";

const FloodDetailSkeleton = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-5 gap-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="h-24 rounded-lg" />
      ))}
    </div>
    <Skeleton className="h-40 rounded-lg" />
    <Skeleton className="h-72 rounded-lg" />
    <Skeleton className="h-32 rounded-lg" />
    <div className="grid grid-cols-2 gap-4">
      <Skeleton className="h-40 rounded-lg" />
      <Skeleton className="h-40 rounded-lg" />
    </div>
  </div>
);

const FloodDetail = () => {
  const { data, isLoading, isError, error } = useFloodData();

  return (
    <DashboardLayout breadcrumbs={[{ label: "Overview", to: "/" }, { label: "Flood Impact" }]}>
      <div className="animate-fade-in">
        {isLoading && <FloodDetailSkeleton />}

        {isError && (
          <div className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium">Failed to load flood data</p>
              <p className="text-xs mt-0.5 text-muted-foreground">{error?.message}</p>
            </div>
          </div>
        )}

        {data && (
          <div className="space-y-6">
            {/* KPI */}
            <div className="grid grid-cols-5 gap-4">
              {[
                { label: "Deaths", value: data.metrics.deaths, icon: Skull, color: "bg-destructive" },
                { label: "People Affected", value: data.metrics.peopleAffected.toLocaleString(), icon: Users, color: "bg-info" },
                { label: "Households Displaced", value: data.metrics.householdsDisplaced.toLocaleString(), icon: Home, color: "bg-warning" },
                { label: "Counties Affected", value: data.metrics.countiesAffected, icon: MapPin, color: "bg-primary" },
                { label: "Infrastructure Damaged", value: data.metrics.infrastructureDamaged, icon: Building, color: "bg-accent" },
              ].map((m) => (
                <div key={m.label} className="bg-card border border-border rounded-lg p-4 shadow-card text-center">
                  <div className={`w-10 h-10 rounded-full ${m.color}/10 flex items-center justify-center mx-auto mb-2`}>
                    <m.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <p className="text-xl font-bold text-card-foreground">{m.value}</p>
                  <p className="text-[10px] text-muted-foreground">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Health Risks */}
            <div className="bg-card border border-border rounded-lg p-5 shadow-card">
              <h3 className="text-sm font-semibold text-card-foreground mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-warning" />
                Public Health Risks
              </h3>
              <div className="grid grid-cols-5 gap-3">
                {data.healthRisks.map((r) => {
                  const levelColor =
                    r.level === "High"
                      ? "border-destructive/30 bg-destructive/5"
                      : r.level === "Medium"
                      ? "border-warning/30 bg-warning/5"
                      : "border-border bg-muted/50";
                  const textColor =
                    r.level === "High"
                      ? "text-destructive"
                      : r.level === "Medium"
                      ? "text-warning"
                      : "text-muted-foreground";
                  return (
                    <div key={r.risk} className={`border rounded-md p-3 ${levelColor}`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold text-card-foreground">{r.risk}</span>
                        <span className={`text-[10px] font-medium ${textColor}`}>{r.level}</span>
                      </div>
                      <p className="text-[10px] text-muted-foreground">{r.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* County Table */}
            <div className="bg-card border border-border rounded-lg p-5 shadow-card">
              <h3 className="text-sm font-semibold text-card-foreground mb-4">County Impact Summary</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs">County</TableHead>
                    <TableHead className="text-xs text-right">Deaths</TableHead>
                    <TableHead className="text-xs text-right">People Affected</TableHead>
                    <TableHead className="text-xs text-right">Displaced</TableHead>
                    <TableHead className="text-xs text-right">Health Facilities Damaged</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.countyData.map((row) => (
                    <TableRow key={row.county}>
                      <TableCell className="text-sm font-medium">{row.county}</TableCell>
                      <TableCell className="text-sm text-right">{row.deaths}</TableCell>
                      <TableCell className="text-sm text-right">{row.affected.toLocaleString()}</TableCell>
                      <TableCell className="text-sm text-right">{row.displaced.toLocaleString()}</TableCell>
                      <TableCell className="text-sm text-right">{row.healthFacilities}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Response */}
            <div className="bg-card border border-border rounded-lg p-5 shadow-card">
              <h3 className="text-sm font-semibold text-card-foreground mb-3">Response Actions</h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                {data.responseActions.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <CheckCircle className="w-3 h-3 mt-0.5 text-success flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Challenges & Next Steps */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-lg p-5 shadow-card">
                <h3 className="text-sm font-semibold text-card-foreground mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning" /> Challenges
                </h3>
                <ul className="space-y-2">
                  {data.challenges.map((c, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-warning mt-1.5 flex-shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-card border border-border rounded-lg p-5 shadow-card">
                <h3 className="text-sm font-semibold text-card-foreground mb-3">Next Steps</h3>
                <ul className="space-y-2">
                  {data.nextSteps.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default FloodDetail;
