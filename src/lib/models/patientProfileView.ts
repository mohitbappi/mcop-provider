import { Message } from './communicationStateModel';
import {
  PatientInfoModel,
  ReadingsModel,
} from './userProfileDetailsStateModel';

export interface PatientProfileViewProps {
  patientDetails?: PatientInfoModel | null;
  analyticsReadings?: ReadingsModel | null;
  onReGenerateQr: () => void;
  qrLoading: boolean;
  isActive?: boolean;
  chatHistory: Message[];
  chatLoading: boolean;
}
