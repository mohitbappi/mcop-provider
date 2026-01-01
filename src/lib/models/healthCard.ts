import { ReadingsModel } from './userProfileDetailsStateModel';

export interface HealthCardProps {
  analyticsReadings?: ReadingsModel | null;
  patientId: string;
  treatmentKey: number;
}
