export interface PatientDetailCardProps {
  imageUrl: string;
  patientName: string;
  onTapPatient: () => void;
  isArchived: boolean;
  lastMessage: string;
  msgTime: number;
  isSelected: boolean;
  unreadCount: number;
  className?: string;
  bgColor?: string;
}
