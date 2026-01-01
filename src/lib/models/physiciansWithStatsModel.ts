export interface ParsedPhysiciansWithStats {
  totalCount: number;
  data: ParsedPhysicians[];
}

export interface ParsedPhysicians {
  physicianId: string;
  fullName: string;
  practice: string;
  profileImage: string;
  recovery: number;
  pain: number;
  medication: number;
  activity: number;
  diet: number;
  sleep: number;
}

export interface PhysiciansWithStatsResponse {
  total_count: number;
  data: PhysiciansWithStats[];
}

export interface PhysiciansWithStats {
  provider_id: string;
  physician_name: string;
  profile_image: string;
  practice: string;
  recovery_score: number;
  pain_score: number;
  medication_score: number;
  sleep_score: number;
  diet_score: number;
  activity_score: number;
}
