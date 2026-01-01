import { GraphRecordType, HealthParameterType } from '@/utils/enums';
import {
  PainSummary,
  ParsedPatientGraphData,
} from './patientAnalyticsStateModel';
import { ReadingsModel } from './userProfileDetailsStateModel';

export interface GraphLeftPaneProps {
  analyticsReadings: ReadingsModel | null | undefined;
  recoveryScore: number | null | undefined;
  selectedIndex?: HealthParameterType;
}

export interface GraphRightPaneProps {
  painSummary: PainSummary | null | undefined;
  graphData: ParsedPatientGraphData | null | undefined;
  patientName: string;
  selectedIndex?: HealthParameterType;
  recordType: GraphRecordType;
  surgeryDate: number;
  treatmentKey: number;
  isRefreshing: boolean;
  graphLoading: boolean;
}

export interface PatientAnalyticsGraphProps {
  graphData: ParsedPatientGraphData | null | undefined;
  patientName: string;
  selectedIndex?: HealthParameterType;
  recordType: GraphRecordType;
  treatmentKey: number;
  surgeryDate: number;
  isRefreshing: boolean;
  graphLoading: boolean;
}
