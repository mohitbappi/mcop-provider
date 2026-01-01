import { Message } from './communicationStateModel';

export interface ChatViewProps {
  patientId: number;
  patientName: string;
  patientImage: string;
  chatHistory: Message[];
  chatLoading: boolean;
  treatmentKey: number;
  channel: string;
  onClickBack?: () => void;
  isMobile?: boolean;
  fromPatientProfile?: boolean;
  width?: string;
  searchWidth?: string;
}
