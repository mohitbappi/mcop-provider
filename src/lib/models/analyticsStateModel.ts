import { GraphRecordType } from '@/utils/enums';
import { Option } from './customDropdown';
import { DataTableSort } from './dataTable';
import { ParsedPhysicianAnalytics } from './physicianAnalyticsModel';
import { ParsedPhysicians } from './physiciansWithStatsModel';

export interface AnalyticsStateModel {
  isLoading: boolean;
  totalCount: number;
  searchVal: string;
  physicians: ParsedPhysicians[];
  filter: AnalyticsFilter;
  selectedPhysicians: Option[];
  appliedFilters: AnalyticsFilter;
  graphLoading: boolean;
  graphData: ParsedPhysicianAnalytics | null;
  sortObj: DataTableSort;
  recordType: GraphRecordType;
  showClinic: boolean;
  newSelectedPhysicians: Option[];
}

export interface AnalyticsFilter {
  duration: Date[];
  patientStatus: Option[];
  gender: Option[];
  age: Option[];
  surgeryType: Option[];
  surgeryLocation: Option[];
  dailyPatientStats: Option[];
}

export type ValueType = Date[] | Option[];
