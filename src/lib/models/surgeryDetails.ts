import { TreatmentStatus } from '@/utils/enums';

export interface SurgeryDetailsProps {
  pod: number;
  surgeryLocation: string;
  treatmentStartDate: number;
  trajectoryScore: number;
  physicianName: string;
  lastTrajectoryScore: number | undefined;
  treatmentStatus?: TreatmentStatus;
}
