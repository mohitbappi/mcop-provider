export interface PatientsResponseModel {
  data: Data[];
  total_count: number;
  offset: number;
  limit: number;
}

interface Data {
  patient_id: string;
  patient_name: string;
  profile_image?: string;
}

export interface ParsedPatientsResponse {
  data: ParsedData[];
  totalCount: number;
  offset: number;
  limit: number;
}

export interface ParsedData {
  patientId: string;
  patientName: string;
  profileImage: string;
}
