import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "@/api/dashboard";
import type { DashboardResponse } from "@/api/types";

export const DASHBOARD_QUERY_KEY = ["dashboard"] as const;

export function useDashboard() {
  return useQuery<DashboardResponse, Error>({
    queryKey: DASHBOARD_QUERY_KEY,
    queryFn: getDashboard,
  });
}
