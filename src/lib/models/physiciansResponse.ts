export interface PhysiciansResponse {
  data: Data[];
  total_count: number;
  offset: number;
  limit: number;
}

interface Data {
  provider_id: string;
  first_name: string;
  last_name: string;
  profile_image?: string;
}

export interface ParsedPhysiciansResponse {
  data: ParsedData[];
  totalCount: number;
  offset: number;
  limit: number;
}

export interface ParsedData {
  providerId: string;
  firstName: string;
  lastName: string;
  profileImage: string;
}
