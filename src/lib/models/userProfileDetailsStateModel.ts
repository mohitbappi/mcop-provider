import { TreatmentStatus } from '@/utils/enums';
import { ArchivePatientInfoModel } from './archivePatientInfoModel';
import { ProviderInfoModel } from './providerInfoModel';

export interface UserProfileDetailsStateModel {
  patientDetails?: PatientInfoModel | null;
  archivePatientDetails?: ArchivePatientInfoModel | null;
  analyticsReadings?: ReadingsModel | null;
  providerDetails: ProviderInfoModel | null;
  isLoading: boolean;
  readingLoading: boolean;
  qrLoading: boolean;
  updateStatusLoading: boolean;
  isStatusUpdated: boolean;
  allAnalyticsReadings?: ParsedAllReadings[] | null;
}

export interface PatientInfoModel {
  id?: number;
  patientId?: string;
  phoneNumber?: string;
  patientName?: string;
  email?: string;
  birthDate?: string;
  gender?: string;
  profileImage?: string;
  qrUrl?: string;
  treatmentStartDate?: number;
  surgeryType?: string;
  pocName?: string;
  physicianName?: string;
  trajectoryScore?: number;
  lastTrajectoryScore?: number;
  treatmentKey?: number;
  physicianId?: string;
  pocId?: string;
  surgeryLocation?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  physicianProfileImage?: string;
  pocProfileImage?: string;
  isArchived?: number;
  isActive?: boolean;
  pod?: number;
  treatmentStatus?: TreatmentStatus;
}

export interface ReadingsModel {
  activity: Readings;
  diet: Readings;
  medication: Readings;
  pain: Readings;
  sleep: Readings;
}

interface Readings {
  lastDay: number;
  lastThreeDays: number;
  lastWeek: number;
  mainScore: number;
}

export interface PatientInfoResponseModel {
  id: number;
  patient_id: string;
  phone_number: string;
  patient_name: string;
  email: string;
  birth_date: string;
  gender: string;
  profile_image: string;
  qr_key: string;
  treatment_start_date: number;
  surgery_type: string;
  poc_name: string;
  physician_name: string;
  trajectory_score: number;
  last_trajectory_score: number;
  treatment_key: number;
  physician_id: string;
  poc_id: string;
  surgery_location: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  physician_profile_image: string;
  poc_profile_image: string;
  is_archived: number;
  is_active: boolean;
  pod: number;
  treatment_status: TreatmentStatus;
}

export interface ReadingsModelResponse {
  activity: ReadingsResponse;
  diet: ReadingsResponse;
  medication: ReadingsResponse;
  pain: ReadingsResponse;
  sleep: ReadingsResponse;
}

interface ReadingsResponse {
  last_day: number;
  last_three_days: number;
  last_week: number;
  main_score: number;
}

export interface AllReadingsModel {
  activity: number;
  diet: number;
  medication: number;
  pain: number;
  sleep: number;
  record_date: string;
}

export interface ParsedAllReadings {
  recordDate: string;
  pain: number;
  activity: number;
  medication: number;
  diet: number;
  sleep: number;
}
