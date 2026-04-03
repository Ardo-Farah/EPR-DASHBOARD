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

export interface FloodMetrics {
  deaths: number;
  peopleAffected: number;
  householdsDisplaced: number;
  countiesAffected: number;
  infrastructureDamaged: number;
}

export const REPORTING_WEEK = "Epi Week 13, 2026 (Mar 23–29)";
export const DATA_TIMESTAMP = "April 1, 2026 08:00 EAT";

export const emergencies: Emergency[] = [
  {
    id: "mpox",
    name: "Mpox",
    type: "outbreak",
    grade: 2,
    totalCases: 348,
    newCases: 42,
    totalDeaths: 8,
    cfr: 2.3,
    countiesAffected: 12,
    status: "active",
    trend: "increasing",
    lastUpdated: "2026-03-29",
  },
  {
    id: "measles",
    name: "Measles",
    type: "outbreak",
    grade: 2,
    totalCases: 1247,
    newCases: 156,
    totalDeaths: 23,
    cfr: 1.8,
    countiesAffected: 18,
    status: "active",
    trend: "decreasing",
    lastUpdated: "2026-03-29",
  },
  {
    id: "cholera",
    name: "Cholera",
    type: "outbreak",
    grade: 1,
    totalCases: 523,
    newCases: 67,
    totalDeaths: 12,
    cfr: 2.3,
    countiesAffected: 8,
    status: "active",
    trend: "stable",
    lastUpdated: "2026-03-29",
  },
  {
    id: "floods",
    name: "Flood Impact",
    type: "humanitarian",
    grade: 3,
    totalCases: 0,
    newCases: 0,
    totalDeaths: 54,
    cfr: 0,
    countiesAffected: 23,
    status: "active",
    trend: "increasing",
    lastUpdated: "2026-03-29",
  },
];

export const mpoxEpiData: EpiWeekData[] = [
  { week: "W1", cases: 5, deaths: 0, confirmed: 3, suspected: 2 },
  { week: "W2", cases: 8, deaths: 0, confirmed: 6, suspected: 2 },
  { week: "W3", cases: 12, deaths: 1, confirmed: 9, suspected: 3 },
  { week: "W4", cases: 18, deaths: 0, confirmed: 14, suspected: 4 },
  { week: "W5", cases: 22, deaths: 1, confirmed: 17, suspected: 5 },
  { week: "W6", cases: 28, deaths: 1, confirmed: 22, suspected: 6 },
  { week: "W7", cases: 19, deaths: 0, confirmed: 15, suspected: 4 },
  { week: "W8", cases: 25, deaths: 1, confirmed: 20, suspected: 5 },
  { week: "W9", cases: 31, deaths: 1, confirmed: 25, suspected: 6 },
  { week: "W10", cases: 35, deaths: 1, confirmed: 28, suspected: 7 },
  { week: "W11", cases: 40, deaths: 1, confirmed: 33, suspected: 7 },
  { week: "W12", cases: 38, deaths: 0, confirmed: 31, suspected: 7 },
  { week: "W13", cases: 42, deaths: 1, confirmed: 35, suspected: 7 },
];

export const measlesEpiData: EpiWeekData[] = [
  { week: "W1", cases: 45, deaths: 1, confirmed: 30, suspected: 15 },
  { week: "W2", cases: 62, deaths: 1, confirmed: 42, suspected: 20 },
  { week: "W3", cases: 89, deaths: 2, confirmed: 60, suspected: 29 },
  { week: "W4", cases: 124, deaths: 2, confirmed: 88, suspected: 36 },
  { week: "W5", cases: 148, deaths: 3, confirmed: 105, suspected: 43 },
  { week: "W6", cases: 165, deaths: 2, confirmed: 118, suspected: 47 },
  { week: "W7", cases: 142, deaths: 2, confirmed: 100, suspected: 42 },
  { week: "W8", cases: 118, deaths: 2, confirmed: 84, suspected: 34 },
  { week: "W9", cases: 95, deaths: 2, confirmed: 68, suspected: 27 },
  { week: "W10", cases: 78, deaths: 1, confirmed: 56, suspected: 22 },
  { week: "W11", cases: 65, deaths: 1, confirmed: 47, suspected: 18 },
  { week: "W12", cases: 58, deaths: 1, confirmed: 42, suspected: 16 },
  { week: "W13", cases: 56, deaths: 1, confirmed: 40, suspected: 16 },
];

export const choleraEpiData: EpiWeekData[] = [
  { week: "W1", cases: 20, deaths: 1, confirmed: 15, suspected: 5 },
  { week: "W2", cases: 28, deaths: 1, confirmed: 20, suspected: 8 },
  { week: "W3", cases: 35, deaths: 1, confirmed: 25, suspected: 10 },
  { week: "W4", cases: 42, deaths: 1, confirmed: 30, suspected: 12 },
  { week: "W5", cases: 50, deaths: 1, confirmed: 36, suspected: 14 },
  { week: "W6", cases: 55, deaths: 1, confirmed: 40, suspected: 15 },
  { week: "W7", cases: 48, deaths: 1, confirmed: 35, suspected: 13 },
  { week: "W8", cases: 40, deaths: 1, confirmed: 29, suspected: 11 },
  { week: "W9", cases: 38, deaths: 0, confirmed: 28, suspected: 10 },
  { week: "W10", cases: 42, deaths: 1, confirmed: 31, suspected: 11 },
  { week: "W11", cases: 45, deaths: 1, confirmed: 33, suspected: 12 },
  { week: "W12", cases: 40, deaths: 1, confirmed: 29, suspected: 11 },
  { week: "W13", cases: 40, deaths: 1, confirmed: 29, suspected: 11 },
];

export const mpoxCountyData: CountyData[] = [
  { county: "Nairobi", cases: 98, confirmed: 82, suspected: 16, deaths: 2, cfr: 2.0, status: "active" },
  { county: "Mombasa", cases: 65, confirmed: 54, suspected: 11, deaths: 2, cfr: 3.1, status: "active" },
  { county: "Kisumu", cases: 42, confirmed: 35, suspected: 7, deaths: 1, cfr: 2.4, status: "active" },
  { county: "Nakuru", cases: 35, confirmed: 29, suspected: 6, deaths: 1, cfr: 2.9, status: "active" },
  { county: "Kiambu", cases: 28, confirmed: 23, suspected: 5, deaths: 0, cfr: 0, status: "active" },
  { county: "Machakos", cases: 22, confirmed: 18, suspected: 4, deaths: 1, cfr: 4.5, status: "active" },
  { county: "Kajiado", cases: 18, confirmed: 15, suspected: 3, deaths: 0, cfr: 0, status: "monitoring" },
  { county: "Kilifi", cases: 14, confirmed: 12, suspected: 2, deaths: 0, cfr: 0, status: "monitoring" },
  { county: "Uasin Gishu", cases: 10, confirmed: 8, suspected: 2, deaths: 1, cfr: 10.0, status: "active" },
  { county: "Nyeri", cases: 8, confirmed: 7, suspected: 1, deaths: 0, cfr: 0, status: "monitoring" },
  { county: "Trans Nzoia", cases: 5, confirmed: 4, suspected: 1, deaths: 0, cfr: 0, status: "monitoring" },
  { county: "Bungoma", cases: 3, confirmed: 2, suspected: 1, deaths: 0, cfr: 0, status: "monitoring" },
];

export const measlesCountyData: CountyData[] = [
  { county: "Garissa", cases: 210, confirmed: 150, suspected: 60, deaths: 5, cfr: 2.4, status: "active" },
  { county: "Wajir", cases: 185, confirmed: 132, suspected: 53, deaths: 4, cfr: 2.2, status: "active" },
  { county: "Mandera", cases: 168, confirmed: 120, suspected: 48, deaths: 3, cfr: 1.8, status: "active" },
  { county: "Turkana", cases: 145, confirmed: 104, suspected: 41, deaths: 3, cfr: 2.1, status: "active" },
  { county: "Marsabit", cases: 98, confirmed: 70, suspected: 28, deaths: 2, cfr: 2.0, status: "active" },
  { county: "Tana River", cases: 75, confirmed: 54, suspected: 21, deaths: 2, cfr: 2.7, status: "active" },
  { county: "Nairobi", cases: 65, confirmed: 47, suspected: 18, deaths: 1, cfr: 1.5, status: "active" },
  { county: "Samburu", cases: 52, confirmed: 37, suspected: 15, deaths: 1, cfr: 1.9, status: "active" },
  { county: "Isiolo", cases: 45, confirmed: 32, suspected: 13, deaths: 1, cfr: 2.2, status: "monitoring" },
  { county: "Mombasa", cases: 38, confirmed: 27, suspected: 11, deaths: 0, cfr: 0, status: "monitoring" },
];

export const choleraCountyData: CountyData[] = [
  { county: "Nairobi", cases: 120, confirmed: 90, suspected: 30, deaths: 3, cfr: 2.5, status: "active" },
  { county: "Mombasa", cases: 95, confirmed: 72, suspected: 23, deaths: 2, cfr: 2.1, status: "active" },
  { county: "Kisumu", cases: 78, confirmed: 58, suspected: 20, deaths: 2, cfr: 2.6, status: "active" },
  { county: "Garissa", cases: 65, confirmed: 48, suspected: 17, deaths: 2, cfr: 3.1, status: "active" },
  { county: "Tana River", cases: 55, confirmed: 41, suspected: 14, deaths: 1, cfr: 1.8, status: "active" },
  { county: "Kilifi", cases: 45, confirmed: 34, suspected: 11, deaths: 1, cfr: 2.2, status: "monitoring" },
  { county: "Turkana", cases: 38, confirmed: 28, suspected: 10, deaths: 1, cfr: 2.6, status: "monitoring" },
  { county: "Mandera", cases: 27, confirmed: 20, suspected: 7, deaths: 0, cfr: 0, status: "monitoring" },
];

export const mpoxDemographics: DemographicData[] = [
  { ageGroup: "0-4", male: 5, female: 3 },
  { ageGroup: "5-14", male: 12, female: 8 },
  { ageGroup: "15-24", male: 35, female: 28 },
  { ageGroup: "25-34", male: 62, female: 45 },
  { ageGroup: "35-44", male: 48, female: 32 },
  { ageGroup: "45-54", male: 25, female: 18 },
  { ageGroup: "55-64", male: 12, female: 8 },
  { ageGroup: "65+", male: 5, female: 4 },
];

export const measlesDemographics: DemographicData[] = [
  { ageGroup: "0-11m", male: 85, female: 78 },
  { ageGroup: "1-4", male: 165, female: 152 },
  { ageGroup: "5-9", male: 120, female: 110 },
  { ageGroup: "10-14", male: 68, female: 62 },
  { ageGroup: "15-24", male: 45, female: 42 },
  { ageGroup: "25-34", male: 32, female: 28 },
  { ageGroup: "35-44", male: 18, female: 15 },
  { ageGroup: "45+", male: 12, female: 10 },
];

export const choleraDemographics: DemographicData[] = [
  { ageGroup: "0-4", male: 15, female: 12 },
  { ageGroup: "5-14", male: 35, female: 30 },
  { ageGroup: "15-24", male: 55, female: 48 },
  { ageGroup: "25-34", male: 72, female: 65 },
  { ageGroup: "35-44", male: 58, female: 50 },
  { ageGroup: "45-54", male: 32, female: 28 },
  { ageGroup: "55+", male: 18, female: 15 },
];

export const floodMetrics: FloodMetrics = {
  deaths: 54,
  peopleAffected: 234500,
  householdsDisplaced: 18200,
  countiesAffected: 23,
  infrastructureDamaged: 142,
};

export const floodCountyData = [
  { county: "Tana River", deaths: 12, affected: 45000, displaced: 3500, healthFacilities: 8 },
  { county: "Garissa", deaths: 8, affected: 38000, displaced: 2800, healthFacilities: 5 },
  { county: "Kilifi", deaths: 6, affected: 28000, displaced: 2200, healthFacilities: 4 },
  { county: "Mandera", deaths: 5, affected: 22000, displaced: 1800, healthFacilities: 3 },
  { county: "Turkana", deaths: 5, affected: 20000, displaced: 1600, healthFacilities: 6 },
  { county: "Kwale", deaths: 4, affected: 18000, displaced: 1400, healthFacilities: 3 },
  { county: "Nairobi", deaths: 4, affected: 15000, displaced: 1200, healthFacilities: 2 },
  { county: "Mombasa", deaths: 3, affected: 12000, displaced: 900, healthFacilities: 2 },
  { county: "Kisumu", deaths: 3, affected: 10000, displaced: 800, healthFacilities: 3 },
  { county: "Busia", deaths: 2, affected: 8500, displaced: 600, healthFacilities: 2 },
  { county: "Siaya", deaths: 2, affected: 8000, displaced: 500, healthFacilities: 2 },
];

export const floodHealthRisks = [
  { risk: "Cholera", level: "High", description: "Contaminated water sources in flood zones" },
  { risk: "Malaria", level: "High", description: "Increased mosquito breeding in stagnant water" },
  { risk: "Typhoid", level: "Medium", description: "Compromised sanitation infrastructure" },
  { risk: "Respiratory Infections", level: "Medium", description: "Overcrowded displacement camps" },
  { risk: "Skin Infections", level: "Low", description: "Prolonged exposure to floodwater" },
];

export const responseActivities = {
  mpox: [
    { category: "Case Management", items: ["Isolation facilities activated in 8 counties", "Clinical guidelines distributed to all health facilities", "PPE distributed to frontline workers"] },
    { category: "Surveillance", items: ["Enhanced sentinel surveillance in 12 counties", "Contact tracing active for 95% of confirmed cases", "Laboratory capacity scaled to process 200 samples/day"] },
    { category: "Risk Communication", items: ["Community sensitization in 45 sub-counties", "Radio messaging in 6 local languages", "Social media campaign reaching 2M users"] },
  ],
  measles: [
    { category: "Vaccination", items: ["Reactive vaccination campaign in 5 counties", "345,000 children vaccinated (dose 1)", "Cold chain capacity reinforced in ASAL counties"] },
    { category: "Case Management", items: ["Vitamin A supplementation for all cases", "Referral pathways established", "Treatment guidelines updated"] },
    { category: "Surveillance", items: ["Active case search in 18 counties", "Weekly reporting from all health facilities", "Specimen collection for genotyping"] },
  ],
  cholera: [
    { category: "WASH", items: ["Water treatment at 120 collection points", "Hygiene kits distributed to 8,000 households", "Emergency latrines constructed at IDP camps"] },
    { category: "Case Management", items: ["5 cholera treatment centers operational", "ORS and IV fluids prepositioned", "Health worker training on case management"] },
    { category: "Surveillance", items: ["Rapid diagnostic tests deployed", "Environmental sampling at water sources", "Daily situation reporting"] },
  ],
};

export const challenges = {
  mpox: [
    "Limited vaccine availability for ring vaccination strategy",
    "Stigma affecting care-seeking behavior in some communities",
    "Cross-border transmission from neighboring countries",
    "Inadequate laboratory capacity in remote counties",
  ],
  measles: [
    "Low routine immunization coverage in ASAL counties (<60%)",
    "Nomadic populations difficult to reach with vaccination",
    "Cold chain failures due to power outages",
    "Community resistance in some sub-counties",
  ],
  cholera: [
    "Ongoing flooding limiting access to affected communities",
    "Damaged water infrastructure in 6 counties",
    "Oral cholera vaccine supply constraints",
    "Rapid population displacement complicating surveillance",
  ],
};

export const nextSteps = {
  mpox: [
    "Deploy 10,000 vaccine doses for targeted ring vaccination",
    "Establish 4 additional isolation facilities",
    "Strengthen cross-border surveillance with Uganda and Tanzania",
    "Launch expanded community awareness campaign",
  ],
  measles: [
    "Conduct supplementary immunization in 8 priority counties",
    "Deploy mobile vaccination teams to nomadic communities",
    "Reinforce cold chain with solar-powered refrigerators",
    "Enhance case-based surveillance in all ASAL counties",
  ],
  cholera: [
    "Scale up WASH interventions in flood-affected areas",
    "Request 200,000 OCV doses from ICG",
    "Deploy additional rapid response teams",
    "Establish water quality monitoring network",
  ],
};

export const quickInsights = [
  { text: "Mpox cases increased 10.5% from previous week", type: "warning" as const },
  { text: "Measles showing declining trend for 6 consecutive weeks", type: "success" as const },
  { text: "3 new counties reporting cholera cases", type: "warning" as const },
  { text: "Flood displacement now affecting 23 counties", type: "destructive" as const },
  { text: "Measles vaccination campaign reached 345,000 children", type: "success" as const },
];

export const getEpiDataForEmergency = (id: string): EpiWeekData[] => {
  switch (id) {
    case "mpox": return mpoxEpiData;
    case "measles": return measlesEpiData;
    case "cholera": return choleraEpiData;
    default: return [];
  }
};

export const getCountyDataForEmergency = (id: string): CountyData[] => {
  switch (id) {
    case "mpox": return mpoxCountyData;
    case "measles": return measlesCountyData;
    case "cholera": return choleraCountyData;
    default: return [];
  }
};

export const getDemographicsForEmergency = (id: string): DemographicData[] => {
  switch (id) {
    case "mpox": return mpoxDemographics;
    case "measles": return measlesDemographics;
    case "cholera": return choleraDemographics;
    default: return [];
  }
};
