import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import type { FloodDetailResponse } from "./types";
import {
  floodMetrics as mockFloodMetrics,
  floodCountyData as mockFloodCountyData,
  floodHealthRisks as mockFloodHealthRisks,
} from "@/data/__mocks__/mockData";

// These are currently hardcoded in FloodDetail.tsx — they will move to the DB
const mockResponseActions = [
  "Search and rescue operations in 11 counties",
  "Emergency shelters established in 15 locations",
  "Medical supplies distributed to flood-affected health facilities",
  "Water purification tablets distributed to 12,000 households",
  "Disease surveillance enhanced in all affected counties",
  "Psychosocial support teams deployed to displacement camps",
];

const mockChallenges = [
  "Continued rainfall expected in next 2 weeks",
  "Road access cut off in 6 counties",
  "14 health facilities non-functional",
  "Clean water shortage in displacement camps",
];

const mockNextSteps = [
  "Pre-position cholera kits in high-risk areas",
  "Deploy mobile health clinics to 8 displacement camps",
  "Scale up mosquito net distribution",
  "Establish disease early warning system in camps",
];

/**
 * Expected Supabase tables:
 *   - flood_metrics         { id, deaths, people_affected, households_displaced,
 *                             counties_affected, infrastructure_damaged, is_active }
 *   - flood_county_data     { id, county, deaths, affected, displaced, health_facilities }
 *   - flood_health_risks    { id, risk, level, description, sort_order }
 *   - flood_response_actions { id, description, sort_order }
 *   - flood_challenges      { id, description, sort_order }
 *   - flood_next_steps      { id, description, sort_order }
 */
export async function getFloodData(): Promise<FloodDetailResponse> {
  if (!isSupabaseConfigured) {
    return {
      metrics: mockFloodMetrics,
      countyData: mockFloodCountyData,
      healthRisks: mockFloodHealthRisks,
      responseActions: mockResponseActions,
      challenges: mockChallenges,
      nextSteps: mockNextSteps,
    };
  }

  const [
    metricsRes,
    countyRes,
    risksRes,
    actionsRes,
    challengesRes,
    nextStepsRes,
  ] = await Promise.all([
    supabase
      .from("flood_metrics")
      .select(
        "deaths, people_affected, households_displaced, counties_affected, infrastructure_damaged",
      )
      .eq("is_active", true)
      .single(),
    supabase
      .from("flood_county_data")
      .select("county, deaths, affected, displaced, health_facilities")
      .order("deaths", { ascending: false }),
    supabase
      .from("flood_health_risks")
      .select("risk, level, description")
      .order("sort_order", { ascending: true }),
    supabase
      .from("flood_response_actions")
      .select("description")
      .order("sort_order", { ascending: true }),
    supabase
      .from("flood_challenges")
      .select("description")
      .order("sort_order", { ascending: true }),
    supabase
      .from("flood_next_steps")
      .select("description")
      .order("sort_order", { ascending: true }),
  ]);

  const firstError =
    metricsRes.error ??
    countyRes.error ??
    risksRes.error ??
    actionsRes.error ??
    challengesRes.error ??
    nextStepsRes.error;
  if (firstError) throw new Error(firstError.message);

  const m = metricsRes.data;

  return {
    metrics: {
      deaths: m.deaths,
      peopleAffected: m.people_affected,
      householdsDisplaced: m.households_displaced,
      countiesAffected: m.counties_affected,
      infrastructureDamaged: m.infrastructure_damaged,
    },
    countyData: (countyRes.data ?? []).map((r) => ({
      county: r.county,
      deaths: r.deaths,
      affected: r.affected,
      displaced: r.displaced,
      healthFacilities: r.health_facilities,
    })),
    healthRisks: (risksRes.data ?? []).map((r) => ({
      risk: r.risk,
      level: r.level as "High" | "Medium" | "Low",
      description: r.description,
    })),
    responseActions: (actionsRes.data ?? []).map((r) => r.description as string),
    challenges: (challengesRes.data ?? []).map((r) => r.description as string),
    nextSteps: (nextStepsRes.data ?? []).map((r) => r.description as string),
  };
}
