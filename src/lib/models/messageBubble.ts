import { ChatRolesType, MsgType } from '@/utils/enums';

export interface MessageBubbleProps {
  userName: string;
  message: string;
  time: number;
  userImage: string;
  patientName: string;
  currentMatchIndex: number;
  globalIndex: number;
  indices: number[];
  msgType: MsgType;
  selectedRole: ChatRolesType;
  isAI?: boolean;
  metaData?: object;
  searchVal?: string;
  isMobile?: boolean;
}
