import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import type { DashboardResponse } from "./types";
import {
  emergencies as mockEmergencies,
  quickInsights as mockQuickInsights,
  REPORTING_WEEK,
  DATA_TIMESTAMP,
} from "@/data/__mocks__/mockData";

/**
 * Expected Supabase tables:
 *   - reporting_periods  { id, reporting_week, data_timestamp }  (single active row)
 *   - emergencies        { id, name, type, grade, total_cases, new_cases, total_deaths,
 *                          cfr, counties_affected, status, trend, last_updated }
 *   - quick_insights     { id, text, type }
 */
export async function getDashboard(): Promise<DashboardResponse> {
  if (!isSupabaseConfigured) {
    return {
      reportingWeek: REPORTING_WEEK,
      dataTimestamp: DATA_TIMESTAMP,
      emergencies: mockEmergencies,
      quickInsights: mockQuickInsights,
    };
  }

  const [periodRes, emergenciesRes, insightsRes] = await Promise.all([
    supabase
      .from("reporting_periods")
      .select("reporting_week, data_timestamp")
      .eq("is_active", true)
      .single(),
    supabase
      .from("emergencies")
      .select(
        "id, name, type, grade, total_cases, new_cases, total_deaths, cfr, counties_affected, status, trend, last_updated",
      )
      .order("grade", { ascending: true }),
    supabase
      .from("quick_insights")
      .select("text, type")
      .order("sort_order", { ascending: true }),
  ]);

  // Surface the first Supabase error encountered
  const firstError = periodRes.error ?? emergenciesRes.error ?? insightsRes.error;
  if (firstError) throw new Error(firstError.message);

  // Map snake_case DB columns → camelCase TypeScript interface
  const emergencies = (emergenciesRes.data ?? []).map((row) => ({
    id: row.id as string,
    name: row.name as string,
    type: row.type as "outbreak" | "humanitarian",
    grade: row.grade as 1 | 2 | 3 | null,
    totalCases: row.total_cases as number,
    newCases: row.new_cases as number,
    totalDeaths: row.total_deaths as number,
    cfr: row.cfr as number,
    countiesAffected: row.counties_affected as number,
    status: row.status as "active" | "monitoring" | "resolved",
    trend: row.trend as "increasing" | "decreasing" | "stable",
    lastUpdated: row.last_updated as string,
  }));

  return {
    reportingWeek: periodRes.data?.reporting_week ?? REPORTING_WEEK,
    dataTimestamp: periodRes.data?.data_timestamp ?? DATA_TIMESTAMP,
    emergencies,
    quickInsights: insightsRes.data ?? [],
  };
}
