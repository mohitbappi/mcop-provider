import {
  GenderType,
  PainStatusType,
  PatientConditionType,
  ProfileState,
  SortType,
  SpecialityType,
  TreatmentStatus,
} from '@/utils/enums';
import { FetchPolicy } from '@apollo/client';

export interface GetPatientsVariablesModel {
  offset: number;
  limit: number;
  active_status: ProfileState;
  orderBy?: string;
  sortType?: SortType;
  search?: string;
  surgeryType?: Array<SpecialityType>;
  gender?: Array<GenderType>;
  surgeryDate?: Array<string>;
  dob?: Array<string>;
  pod?: number;
  painStatus?: Array<PainStatusType>;
  condition?: Array<PatientConditionType>;
  providers?: Array<string>;
}

export interface OnGetPatientsArgs {
  variables: GetPatientsVariablesModel;
  fetchPolicy?: FetchPolicy;
}

export interface PatientsData {
  patient_id: string;
  phone_number: string;
  patient_name: string;
  email: string;
  birth_date: string;
  gender: string;
  profile_image: string;
  is_active: boolean;
  qr_key: string;
  pain_avg: number;
  treatment_key: number;
  treatment_start_date: number;
  surgery_type: string;
  physician_name: string;
  trajectory_score: number;
  last_trajectory_score: number;
  surgery_location?: string;
  pod: number;
  treatment_status: TreatmentStatus;
}

export interface PatientsResponse {
  data: PatientsData[];
  total_count: number;
  offset: number;
  limit: number;
}

export interface ParsedPatientsData {
  patientId: string;
  phoneNumber: string;
  patientName: string;
  email: string;
  birthDate: string;
  gender: string;
  profileImage: string;
  isActive: boolean;
  qrKey: string;
  painAvg: number;
  treatmentKey: number;
  treatmentStartDate: number;
  surgeryType: string;
  physicianName: string;
  trajectoryScore: number;
  lastTrajectoryScore: number;
  surgeryLocation?: string;
  pod: number;
  treatmentStatus: TreatmentStatus;
}

export interface ParsedPatientsResponse {
  data: ParsedPatientsData[];
  totalCount: number;
  offset: number;
  limit: number;
}
