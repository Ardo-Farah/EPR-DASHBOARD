// ─── Core entities ───────────────────────────────────────────────────────────

export interface Emergency {
  id: string;
  name: string;
  type: "outbreak" | "humanitarian";
  grade: 1 | 2 | 3 | null;
  totalCases: number;
  newCases: number;
  totalDeaths: number;
  cfr: number;
  countiesAffected: number;
  status: "active" | "monitoring" | "resolved";
  trend: "increasing" | "decreasing" | "stable";
  lastUpdated: string;
}

export interface EpiWeekData {
  week: string;
  cases: number;
  deaths: number;
  confirmed: number;
  suspected: number;
}

export interface CountyData {
  county: string;
  cases: number;
  confirmed: number;
  suspected: number;
  deaths: number;
  cfr: number;
  status: "active" | "monitoring" | "resolved";
}

export interface DemographicData {
  ageGroup: string;
  male: number;
  female: number;
}

export interface ResponseActivity {
  category: string;
  items: string[];
}

export interface QuickInsight {
  text: string;
  type: "warning" | "success" | "destructive";
}

// ─── Flood entities ───────────────────────────────────────────────────────────

export interface FloodMetrics {
  deaths: number;
  peopleAffected: number;
  householdsDisplaced: number;
  countiesAffected: number;
  infrastructureDamaged: number;
}

export interface FloodCountyData {
  county: string;
  deaths: number;
  affected: number;
  displaced: number;
  healthFacilities: number;
}

export interface FloodHealthRisk {
  risk: string;
  level: "High" | "Medium" | "Low";
  description: string;
}

// ─── API response shapes ──────────────────────────────────────────────────────

export interface DashboardResponse {
  reportingWeek: string;
  dataTimestamp: string;
  emergencies: Emergency[];
  quickInsights: QuickInsight[];
}

export interface EmergencyDetailResponse {
  emergency: Emergency;
  epiData: EpiWeekData[];
  countyData: CountyData[];
  demographics: DemographicData[];
  responseActivities: ResponseActivity[];
  challenges: string[];
  nextSteps: string[];
}

export interface FloodDetailResponse {
  metrics: FloodMetrics;
  countyData: FloodCountyData[];
  healthRisks: FloodHealthRisk[];
  responseActions: string[];
  challenges: string[];
  nextSteps: string[];
}

export interface UploadQueueRecord {
  id: string;
  fileName: string;
  dataType: "outbreak" | "flood";
  storageKey: string;
  rowCount: number;
  status: "pending_review" | "approved" | "rejected";
  uploadedAt: string;
  warnings: string[];
}

export interface UploadResponse {
  success: boolean;
  message: string;
  rowsReceived: number;
  warnings: string[];
  queueId: string;
}
