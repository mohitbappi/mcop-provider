import {
  GenderType,
  ProviderRoleTypes,
  SortType,
  SpecialityType,
} from '@/utils/enums';
import { FetchPolicy } from '@apollo/client';

export interface GetProvidersVariablesModel {
  offset: number;
  limit: number;
  active_status: string;
  dob?: Array<string>;
  provider_type?: Array<ProviderRoleTypes>;
  orderBy?: string;
  sortType?: SortType;
  gender?: Array<GenderType>;
  speciality?: Array<SpecialityType>;
  search?: string;
}

export interface OnGetProvidersArgs {
  variables: GetProvidersVariablesModel;
  fetchPolicy?: FetchPolicy;
}

export interface ProvidersData {
  first_name: string;
  last_name: string;
  provider_id?: string;
  profile_image?: string;
  dob?: string;
  email?: string;
  practice?: string | null;
  patient_assigned: number;
  provider_assigned: number;
  phone_number: string;
  gender: string;
  role: string;
  is_substitute: boolean;
  added_by?: string;
  created_at?: string;
  id: number;
}

export interface ProvidersResponse {
  data: ProvidersData[];
  total_count: number;
  offset: number;
  limit: number;
}

export interface ParsedProvidersData {
  firstName: string;
  lastName: string;
  providerId?: string;
  profileImage?: string;
  dob?: string;
  email?: string;
  practice?: string | null;
  patientAssigned: number;
  providerAssigned: number;
  phoneNumber: string;
  gender: string;
  role?: string;
  isSubstitute: boolean;
  addedBy?: string;
  lastSeen?: string;
  createdAt?: string;
  id: number;
}

export interface ParsedProvidersResponse {
  data: ParsedProvidersData[];
  totalCount: number;
  offset: number;
  limit: number;
}
