import { useQuery } from "@tanstack/react-query";
import { getEmergencyDetail } from "@/api/emergencies";
import type { EmergencyDetailResponse } from "@/api/types";

export const emergencyDetailQueryKey = (id: string) =>
  ["emergency", id] as const;

export function useEmergencyDetail(id: string) {
  return useQuery<EmergencyDetailResponse, Error>({
    queryKey: emergencyDetailQueryKey(id),
    queryFn: () => getEmergencyDetail(id),
    enabled: Boolean(id),
  });
}
