import { useQuery } from "@tanstack/react-query";
import { getFloodData } from "@/api/floods";
import type { FloodDetailResponse } from "@/api/types";

export const FLOOD_QUERY_KEY = ["floods"] as const;

export function useFloodData() {
  return useQuery<FloodDetailResponse, Error>({
    queryKey: FLOOD_QUERY_KEY,
    queryFn: getFloodData,
  });
}
