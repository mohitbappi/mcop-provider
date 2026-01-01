import { ChatRolesType } from '@/utils/enums';
import { Message } from './communicationStateModel';

export interface ChatHistoryProps {
  chatHistory: Message[];
  searchVal: string;
  currentMatchIndex: number;
  patientName: string;
  selectedRole: ChatRolesType;
  onEndChat: () => void;
  isChatEnable: boolean;
  indices?: number[];
  isMobile?: boolean;
}
