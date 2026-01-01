import { GraphRecordType } from '@/utils/enums';
import { ParsedPhysicianAnalytics } from './physicianAnalyticsModel';

export interface GraphProps {
  graphData: ParsedPhysicianAnalytics | null;
  reportingStatsCount: number;
  loading: boolean;
  setRecordType: (val: GraphRecordType) => void;
  recordType: GraphRecordType;
}
