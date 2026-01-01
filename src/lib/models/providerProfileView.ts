import { ProviderRoleTypes } from '@/utils/enums';

export interface ProviderProfileViewProps {
  providerDetails: ProviderDetails;
  isSubstitute?: boolean;
  substituteSchedule?: SubstituteSchedule;
  userRole: ProviderRoleTypes;
}

interface ProviderDetails {
  name: string;
  imageUrl: string;
  age: string;
  gender: string;
  practice: string;
  email: string;
  phone: string;
  patientsAssigned: number;
  subordinates: number;
  providerId: string;
}

interface SubstituteSchedule {
  shiftStartTime: string;
  shiftEndTime: string;
  shiftDays: string[];
}
