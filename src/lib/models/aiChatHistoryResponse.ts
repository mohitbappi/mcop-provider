import { MsgType } from '@/utils/enums';

export interface ChatHistoryResponse {
  channel: string;
  created_at: number;
  user_id: number;
  message: string;
  user_name: string;
  profile_image: string;
  meta_data: string;
  msg_type: MsgType;
  is_ai?: boolean;
  is_patient?: boolean;
  mid?: string;
  chat_type?: string;
  end_body?: string;
}

export interface ParsedChatHistoryResponse {
  timestamp: number;
  message: string;
  userName: string;
  userImage: string;
  msgType: MsgType;
  metaData: object;
  channel: string;
  userId: number;
  isAI?: boolean;
  isPatient?: boolean;
  mid?: string;
}

export interface ReportSummaryData {
  sleep: number;
  pain: number;
  activity: number;
  medication: number;
  diet: number;
}

export interface ResponseSheetData {
  data: SheetData;
}

export interface SheetData {
  conversation: Conversation[];
  summary: string;
}

export interface Conversation {
  ai: string;
  patient: string;
}

export interface ImageData {
  image_key: string;
  image_name: string;
}

export interface EndBodyData {
  message: string;
  msg_type: MsgType;
  created_at: number;
  user_name: string;
  meta_data: string;
  is_ai: boolean;
  mid: string;
  profile_image: string;
}

export interface PdfData {
  pdf_key: string;
  pdf_name: string;
}

export interface EndChatData {
  updated_at: number;
  chat_resolved: boolean;
  closed_by: string;
}

export interface PatientChatRequestData {
  assigned_to_name: string;
  physician_name: string;
  assigned_to_image: string;
  updated_at: number;
  request_accepted: boolean;
  rejected_poc_name: string;
  is_reassigned: boolean;
}

export interface ChatRequestPayload {
  channel: string;
  userId: number;
  msgType: MsgType;
  userImage: string;
  userName: string;
  providerId: string;
  message: string;
  metaData: string | null;
  timestamp: number;
  isPatient?: boolean;
  mid?: string;
}
