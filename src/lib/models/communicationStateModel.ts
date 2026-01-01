import { ChatRolesType, MsgType } from '@/utils/enums';
import { ParsedData } from './patientsForCommunicationResponseModel';
import { POCsForPhysicianParsedData } from './pocForPhysicianParserResponseModel';

export interface CommunicationStateModel {
  patients: ParsedData[];
  isLoading: boolean;
  offset: number;
  limit: number;
  totalCount: number;
  paginationLoading: boolean;
  searchVal: string;
  chatHistory: Message[];
  chatLoading: boolean;
  pocForPhysician: POCsForPhysicianParsedData[];
  pocLoading: boolean;
  patientData: ParsedData | null;
  updateRequestLoading: boolean;
  selectedRole: ChatRolesType;
  patientLoading: boolean;
}

export interface Message {
  timestamp: number;
  message: string;
  msgType: MsgType;
  userName: string;
  userImage: string;
  isAI?: boolean;
  metaData?: object;
  isPatient?: boolean;
  mid?: string;
  endBody?: string;
}
