import DashboardLayout from "@/components/layout/DashboardLayout";
import KPIStrip from "@/components/dashboard/KPIStrip";
import EmergencyCard from "@/components/dashboard/EmergencyCard";
import KenyaMapOverview from "@/components/dashboard/KenyaMapOverview";
import QuickInsights from "@/components/dashboard/QuickInsights";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle } from "lucide-react";
import { useDashboard } from "@/hooks/useDashboard";

const DashboardSkeleton = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-20 rounded-lg" />
      ))}
    </div>
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2 space-y-4">
        <Skeleton className="h-4 w-32" />
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-44 rounded-lg" />
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <Skeleton className="h-64 rounded-lg" />
        <Skeleton className="h-48 rounded-lg" />
      </div>
    </div>
  </div>
);

const Index = () => {
  const { data, isLoading, isError, error } = useDashboard();

  return (
    <DashboardLayout
      breadcrumbs={[{ label: "Overview" }]}
      reportingWeek={data?.reportingWeek}
      dataTimestamp={data?.dataTimestamp}
    >
      <div className="animate-fade-in">
        {isLoading && <DashboardSkeleton />}

        {isError && (
          <div className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium">Failed to load dashboard data</p>
              <p className="text-xs mt-0.5 text-muted-foreground">{error?.message}</p>
            </div>
          </div>
        )}

        {data && (
          <div className="space-y-6">
            <KPIStrip emergencies={data.emergencies} />

            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2 space-y-4">
                <h2 className="text-sm font-semibold text-foreground">Active Emergencies</h2>
                <div className="grid grid-cols-2 gap-4">
                  {data.emergencies.map((e) => (
                    <EmergencyCard key={e.id} emergency={e} />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <KenyaMapOverview />
                <QuickInsights insights={data.quickInsights} />
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Index;
