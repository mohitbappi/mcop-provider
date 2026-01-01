export interface Data {
  patient_id: number;
  user_name: string;
  last_message: string;
  msg_time: number;
  is_archived: boolean;
  profile_image: string;
  assigned_poc_id: string;
  assigned_physician_id: string;
  treatment_key: number;
  channel: string;
  unread_count: number;
}

export interface ParsedPatientsForCommunicationResponse {
  data: ParsedData[];
}

export interface ParsedData {
  patientId: number;
  patientName: string;
  lastMessage: string;
  msgTime: number;
  isArchived: boolean;
  assignedPocId: string;
  assignedPhysicianId: string;
  channel: string;
  treatmentKey: number;
  unreadCount: number;
  profileImage?: string;
  providerChatActivated?: boolean;
  pocChatActivated?: boolean;
}
