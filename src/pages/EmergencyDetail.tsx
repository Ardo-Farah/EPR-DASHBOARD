import { useParams, Navigate } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import SummaryHeader from "@/components/emergency/SummaryHeader";
import EpiCurve from "@/components/emergency/EpiCurve";
import DemographicsSection from "@/components/emergency/DemographicsSection";
import CaseBreakdownTable from "@/components/emergency/CaseBreakdownTable";
import ResponseActivities from "@/components/emergency/ResponseActivities";
import ChallengesNextSteps from "@/components/emergency/ChallengesNextSteps";
import {
  emergencies,
  getEpiDataForEmergency,
  getCountyDataForEmergency,
  getDemographicsForEmergency,
  responseActivities,
  challenges,
  nextSteps,
} from "@/data/mockData";

const EmergencyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const emergency = emergencies.find((e) => e.id === id);

  if (!emergency || emergency.id === "floods") {
    return <Navigate to="/" replace />;
  }

  const epiData = getEpiDataForEmergency(emergency.id);
  const countyData = getCountyDataForEmergency(emergency.id);
  const demographics = getDemographicsForEmergency(emergency.id);
  const activities = responseActivities[emergency.id as keyof typeof responseActivities] || [];
  const challengeList = challenges[emergency.id as keyof typeof challenges] || [];
  const nextStepList = nextSteps[emergency.id as keyof typeof nextSteps] || [];

  return (
    <DashboardLayout
      breadcrumbs={[
        { label: "Overview", to: "/" },
        { label: emergency.name },
      ]}
    >
      <div className="space-y-6 animate-fade-in">
        <SummaryHeader emergency={emergency} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <EpiCurve data={epiData} title={`${emergency.name} — Epi Curve (Cases by Week)`} />
          <DemographicsSection data={demographics} />
        </div>
        <CaseBreakdownTable data={countyData} />
        <ResponseActivities activities={activities} />
        <ChallengesNextSteps challenges={challengeList} nextSteps={nextStepList} />
      </div>
    </DashboardLayout>
  );
};

export default EmergencyDetail;
