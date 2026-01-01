export interface DetailCardProps {
  details: Details;
  onDeletePatient?: () => void;
  onUnarchivePatient?: () => void;
  updateStatusLoading?: boolean;
}

interface Details {
  patientId?: string;
  name: string;
  imageUrl: string;
  designation: string;
  pod?: string;
  age: string;
  gender: string;
  lastTrajectoryScore?: number;
  dob?: string;
  trajectoryScore?: number;
  physicianName?: string;
  pocName?: string;
  treatmentStartDate?: number;
}
