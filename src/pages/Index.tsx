import DashboardLayout from "@/components/layout/DashboardLayout";
import KPIStrip from "@/components/dashboard/KPIStrip";
import EmergencyCard from "@/components/dashboard/EmergencyCard";
import KenyaMapOverview from "@/components/dashboard/KenyaMapOverview";
import QuickInsights from "@/components/dashboard/QuickInsights";
import { emergencies } from "@/data/mockData";

const Index = () => {
  return (
    <DashboardLayout breadcrumbs={[{ label: "Overview" }]}>
      <div className="space-y-6 animate-fade-in">
        <KPIStrip />

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-4">
            <h2 className="text-sm font-semibold text-foreground">Active Emergencies</h2>
            <div className="grid grid-cols-2 gap-4">
              {emergencies.map((e) => (
                <EmergencyCard key={e.id} emergency={e} />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <KenyaMapOverview />
            <QuickInsights />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Index;
