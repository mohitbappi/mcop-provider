export interface SendMessageProps {
  onChangeMessage: (val: string) => void;
  message: string;
  channel: string;
  patientId: number;
  isMobile?: boolean;
}
