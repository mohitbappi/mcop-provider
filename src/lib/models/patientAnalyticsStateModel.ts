import {
  GraphRecordType,
  HealthParameterType,
  TreatmentStatus,
} from '@/utils/enums';
import { ReadingsModel } from './userProfileDetailsStateModel';

export interface PatientAnalyticsStateModel {
  patientDetails?: PatientInfoModel | null;
  analyticsReadings?: ReadingsModel | null;
  isLoading: boolean;
  painSummary?: PainSummary | null;
  selectedPatientId?: string | null;
  selectedTreatmentKey?: number | any;
  patientAnalytics?: ParsedPatientGraphData | null;
  currHealthParameter?: HealthParameterType;
  recordType?: GraphRecordType;
  promptReadings?: ParsedFollowUpReadings | null;
  summaryLoading: boolean;
  isRefreshing: boolean;
  refreshSuccess: boolean;
  graphLoading: boolean;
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
  treatmentStartDate?: number;
  surgeryType?: string;
  pocName?: string;
  physicianName?: string;
  trajectoryScore?: number;
  lastTrajectoryScore?: number;
  treatmentKey?: number;
  surgeryLocation?: string;
  pod?: number;
  treatmentStatus?: TreatmentStatus;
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
  treatment_start_date: number;
  surgery_type: string;
  poc_name: string;
  physician_name: string;
  trajectory_score: number;
  last_trajectory_score: number;
  treatment_key: number;
  surgeryLocation?: string;
  pod: number;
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

export interface PainData {
  time: string;
  reportings: number;
  count: string;
  details: string;
  [key: string]: number | {};
}

export interface PainSummary {
  [time: string]: Omit<PainData, 'time'>;
}

export interface PatientAnalyticsData {
  time_period: number;
  recovery_score: number;
  pain_score: number;
  activity_score: number;
  medication_score: number;
  diet_score: number;
  sleep_score: number;
}

export interface PatientGraphData {
  patient_data: PatientAnalyticsData[];
  clinic_data: PatientAnalyticsData[];
  lastUpdated: number;
}

export interface ParsedPatientGraphData {
  patientData: ParsedPatientAnalyticsData[];
  clinicData: ParsedPatientAnalyticsData[];
  lastUpdated: number;
}

export interface ParsedPatientAnalyticsData {
  timePeriod: number;
  recoveryScore: number;
  painScore: number;
  activityScore: number;
  medicationScore: number;
  dietScore: number;
  sleepScore: number;
}

export interface FollowUpReadings {
  morning: Morning;
  evening: Evening;
}

export interface Morning {
  pain: number;
  record_time: number;
  sleep: number;
}

export interface Evening {
  pain: number;
  record_time: number;
  medication: number;
  diet: number;
  activity: number;
}

export interface ParsedFollowUpReadings {
  morning: ParsedMorning;
  evening: ParsedEvening;
}

export interface ParsedMorning {
  pain: number;
  recordTime: number;
  sleep: number;
}

export interface ParsedEvening {
  pain: number;
  recordTime: number;
  medication: number;
  diet: number;
  activity: number;
}
