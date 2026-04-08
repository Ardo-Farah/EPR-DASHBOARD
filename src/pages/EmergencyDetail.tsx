import { useParams, Navigate } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import SummaryHeader from "@/components/emergency/SummaryHeader";
import EpiCurve from "@/components/emergency/EpiCurve";
import DemographicsSection from "@/components/emergency/DemographicsSection";
import CaseBreakdownTable from "@/components/emergency/CaseBreakdownTable";
import ResponseActivities from "@/components/emergency/ResponseActivities";
import ChallengesNextSteps from "@/components/emergency/ChallengesNextSteps";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle } from "lucide-react";
import { useEmergencyDetail } from "@/hooks/useEmergencyDetail";

const VALID_IDS = ["mpox", "measles", "cholera"];

const EmergencyDetailSkeleton = () => (
  <div className="space-y-6">
    <Skeleton className="h-28 rounded-lg" />
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Skeleton className="h-80 rounded-lg" />
      <Skeleton className="h-80 rounded-lg" />
    </div>
    <Skeleton className="h-64 rounded-lg" />
    <Skeleton className="h-40 rounded-lg" />
    <div className="grid grid-cols-2 gap-4">
      <Skeleton className="h-40 rounded-lg" />
      <Skeleton className="h-40 rounded-lg" />
    </div>
  </div>
);

const EmergencyDetail = () => {
  const { id } = useParams<{ id: string }>();

  if (!id || !VALID_IDS.includes(id)) {
    return <Navigate to="/" replace />;
  }

  const { data, isLoading, isError, error } = useEmergencyDetail(id);

  return (
    <DashboardLayout
      breadcrumbs={[
        { label: "Overview", to: "/" },
        { label: data?.emergency.name ?? "…" },
      ]}
    >
      <div className="animate-fade-in">
        {isLoading && <EmergencyDetailSkeleton />}

        {isError && (
          <div className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium">Failed to load emergency data</p>
              <p className="text-xs mt-0.5 text-muted-foreground">{error?.message}</p>
            </div>
          </div>
        )}

        {data && (
          <div className="space-y-6">
            <SummaryHeader emergency={data.emergency} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <EpiCurve
                data={data.epiData}
                title={`${data.emergency.name} — Epi Curve (Cases by Week)`}
              />
              <DemographicsSection data={data.demographics} />
            </div>
            <CaseBreakdownTable data={data.countyData} />
            <ResponseActivities activities={data.responseActivities} />
            <ChallengesNextSteps
              challenges={data.challenges}
              nextSteps={data.nextSteps}
            />
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default EmergencyDetail;
