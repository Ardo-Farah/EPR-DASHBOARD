import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import type { EmergencyDetailResponse } from "./types";
import {
  emergencies as mockEmergencies,
  getEpiDataForEmergency,
  getCountyDataForEmergency,
  getDemographicsForEmergency,
  responseActivities as mockResponseActivities,
  challenges as mockChallenges,
  nextSteps as mockNextSteps,
} from "@/data/__mocks__/mockData";

/**
 * Expected Supabase tables:
 *   - emergencies          (see dashboard.ts)
 *   - epi_week_data        { id, emergency_id, week, cases, deaths, confirmed, suspected }
 *   - county_data          { id, emergency_id, county, cases, confirmed, suspected, deaths, cfr, status }
 *   - demographic_data     { id, emergency_id, age_group, male, female }
 *   - response_activities  { id, emergency_id, category, items (jsonb string[]), sort_order }
 *   - challenges           { id, emergency_id, description, sort_order }
 *   - next_steps           { id, emergency_id, description, sort_order }
 */
export async function getEmergencyDetail(id: string): Promise<EmergencyDetailResponse> {
  if (!isSupabaseConfigured) {
    const emergency = mockEmergencies.find((e) => e.id === id);
    if (!emergency) throw new Error(`Emergency "${id}" not found`);

    const activities =
      mockResponseActivities[id as keyof typeof mockResponseActivities] ?? [];

    return {
      emergency,
      epiData: getEpiDataForEmergency(id),
      countyData: getCountyDataForEmergency(id),
      demographics: getDemographicsForEmergency(id),
      responseActivities: activities,
      challenges: mockChallenges[id as keyof typeof mockChallenges] ?? [],
      nextSteps: mockNextSteps[id as keyof typeof mockNextSteps] ?? [],
    };
  }

  const [
    emergencyRes,
    epiRes,
    countyRes,
    demoRes,
    activitiesRes,
    challengesRes,
    nextStepsRes,
  ] = await Promise.all([
    supabase
      .from("emergencies")
      .select(
        "id, name, type, grade, total_cases, new_cases, total_deaths, cfr, counties_affected, status, trend, last_updated",
      )
      .eq("id", id)
      .single(),
    supabase
      .from("epi_week_data")
      .select("week, cases, deaths, confirmed, suspected")
      .eq("emergency_id", id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("county_data")
      .select("county, cases, confirmed, suspected, deaths, cfr, status")
      .eq("emergency_id", id)
      .order("cases", { ascending: false }),
    supabase
      .from("demographic_data")
      .select("age_group, male, female")
      .eq("emergency_id", id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("response_activities")
      .select("category, items")
      .eq("emergency_id", id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("challenges")
      .select("description")
      .eq("emergency_id", id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("next_steps")
      .select("description")
      .eq("emergency_id", id)
      .order("sort_order", { ascending: true }),
  ]);

  const firstError =
    emergencyRes.error ??
    epiRes.error ??
    countyRes.error ??
    demoRes.error ??
    activitiesRes.error ??
    challengesRes.error ??
    nextStepsRes.error;
  if (firstError) throw new Error(firstError.message);

  const row = emergencyRes.data;

  return {
    emergency: {
      id: row.id,
      name: row.name,
      type: row.type,
      grade: row.grade,
      totalCases: row.total_cases,
      newCases: row.new_cases,
      totalDeaths: row.total_deaths,
      cfr: row.cfr,
      countiesAffected: row.counties_affected,
      status: row.status,
      trend: row.trend,
      lastUpdated: row.last_updated,
    },
    epiData: (epiRes.data ?? []).map((r) => ({
      week: r.week,
      cases: r.cases,
      deaths: r.deaths,
      confirmed: r.confirmed,
      suspected: r.suspected,
    })),
    countyData: (countyRes.data ?? []).map((r) => ({
      county: r.county,
      cases: r.cases,
      confirmed: r.confirmed,
      suspected: r.suspected,
      deaths: r.deaths,
      cfr: r.cfr,
      status: r.status,
    })),
    demographics: (demoRes.data ?? []).map((r) => ({
      ageGroup: r.age_group,
      male: r.male,
      female: r.female,
    })),
    responseActivities: (activitiesRes.data ?? []).map((r) => ({
      category: r.category,
      items: r.items as string[],
    })),
    challenges: (challengesRes.data ?? []).map((r) => r.description as string),
    nextSteps: (nextStepsRes.data ?? []).map((r) => r.description as string),
  };
}
