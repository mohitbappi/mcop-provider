export interface ProviderInfoModel {
  providerId?: string;
  firstName?: string;
  lastName?: string;
  dob?: string;
  gender?: string;
  email?: string;
  phoneNumber?: string;
  profileImage?: string;
  patientAssigned?: number;
  providerAssigned?: number;
  isSubstitute?: boolean;
  practice: string;
  schedule: Schedule;
}

export interface ProviderInfoResponseModel {
  first_name: string;
  last_name: string;
  gender: string;
  dob: string;
  email: string;
  phone_number: string;
  profile_image: string;
  patient_assigned: number;
  provider_assigned: number;
  is_substitute: boolean;
  practice: string;
  schedule: ScheduleResponse;
  provider_id: string;
}

export interface ScheduleResponse {
  start_time?: string;
  end_time?: string;
  days_of_week?: number[];
}

export interface Schedule {
  startTime: string;
  endTime: string;
  daysOfWeek: string[];
}
