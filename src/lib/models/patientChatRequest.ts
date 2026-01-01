import { PatientChatRequestData } from './aiChatHistoryResponse';

export interface PatientChatRequestProps {
  data?: PatientChatRequestData;
  isMobile?: boolean;
  createdAt?: number;
}
