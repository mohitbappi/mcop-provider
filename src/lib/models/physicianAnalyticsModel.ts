export interface ParsedPhysicianAnalytics {
  [key: string]: ParsedPhysicianObj;
}

export interface ParsedPhysicianObj {
  physicianName: string;
  painScore: number[];
  recoveryScore: number[];
  medicationScore: number[];
  sleepScore: number[];
  dietScore: number[];
  activityScore: number[];
  timePeriod: string[];
}

export interface PhysicianAnalyticsResponse {
  [key: string]: PhysicianAnalytics;
}

export interface PhysicianAnalytics {
  physician_name: string;
  time_period: string[];
  pain_score?: number[];
  recovery_score?: number[];
  medication_score?: number[];
  sleep_score?: number[];
  diet_score?: number[];
  activity_score?: number[];
}
