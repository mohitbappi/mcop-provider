import { POCsForPhysicianParsedData } from './pocForPhysicianParserResponseModel';

export interface AssignPocModalProps {
  pocList: POCsForPhysicianParsedData[];
  loading: boolean;
  assignedPocId: string;
  onSearch: (val: string) => void;
  onAssignPOC: (poc?: POCsForPhysicianParsedData) => void;
}
