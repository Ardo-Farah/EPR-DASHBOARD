import DashboardLayout from "@/components/layout/DashboardLayout";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { floodMetrics, floodCountyData, floodHealthRisks } from "@/data/mockData";
import { Users, Home, MapPin, Skull, Building, AlertTriangle, CheckCircle } from "lucide-react";

const floodResponse = [
  "Search and rescue operations in 11 counties",
  "Emergency shelters established in 15 locations",
  "Medical supplies distributed to flood-affected health facilities",
  "Water purification tablets distributed to 12,000 households",
  "Disease surveillance enhanced in all affected counties",
  "Psychosocial support teams deployed to displacement camps",
];

const floodChallenges = [
  "Continued rainfall expected in next 2 weeks",
  "Road access cut off in 6 counties",
  "14 health facilities non-functional",
  "Clean water shortage in displacement camps",
];

const floodNextSteps = [
  "Pre-position cholera kits in high-risk areas",
  "Deploy mobile health clinics to 8 displacement camps",
  "Scale up mosquito net distribution",
  "Establish disease early warning system in camps",
];

const FloodDetail = () => {
  const metrics = [
    { label: "Deaths", value: floodMetrics.deaths, icon: Skull, color: "bg-destructive" },
    { label: "People Affected", value: floodMetrics.peopleAffected.toLocaleString(), icon: Users, color: "bg-info" },
    { label: "Households Displaced", value: floodMetrics.householdsDisplaced.toLocaleString(), icon: Home, color: "bg-warning" },
    { label: "Counties Affected", value: floodMetrics.countiesAffected, icon: MapPin, color: "bg-primary" },
    { label: "Infrastructure Damaged", value: floodMetrics.infrastructureDamaged, icon: Building, color: "bg-accent" },
  ];

  return (
    <DashboardLayout breadcrumbs={[{ label: "Overview", to: "/" }, { label: "Flood Impact" }]}>
      <div className="space-y-6 animate-fade-in">
        {/* KPI */}
        <div className="grid grid-cols-5 gap-4">
          {metrics.map((m) => (
            <div key={m.label} className="bg-card border border-border rounded-lg p-4 shadow-card text-center">
              <div className={`w-10 h-10 rounded-full ${m.color}/10 flex items-center justify-center mx-auto mb-2`}>
                <m.icon className={`w-5 h-5 text-foreground`} />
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
            {floodHealthRisks.map((r) => {
              const levelColor = r.level === "High" ? "border-destructive/30 bg-destructive/5" : r.level === "Medium" ? "border-warning/30 bg-warning/5" : "border-border bg-muted/50";
              return (
                <div key={r.risk} className={`border rounded-md p-3 ${levelColor}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-card-foreground">{r.risk}</span>
                    <span className={`text-[10px] font-medium ${r.level === "High" ? "text-destructive" : r.level === "Medium" ? "text-warning" : "text-muted-foreground"}`}>
                      {r.level}
                    </span>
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
              {floodCountyData.map((row) => (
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
            {floodResponse.map((item, i) => (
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
              {floodChallenges.map((c, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-warning mt-1.5 flex-shrink-0" />{c}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card border border-border rounded-lg p-5 shadow-card">
            <h3 className="text-sm font-semibold text-card-foreground mb-3">Next Steps</h3>
            <ul className="space-y-2">
              {floodNextSteps.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />{s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FloodDetail;
