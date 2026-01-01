import { ParsedProvidersData } from '@/lib/models/providersModel';
import { ParsedPatientsData } from '@/lib/models/patientsModel';
import { ColumnDef } from '@tanstack/react-table';
import {
  ProfileState,
  ProviderRoleTypes,
  SortType,
  ViewType,
} from '@/utils/enums';
import { DataTableSort } from './dataTable';
import { GridModel } from '@/lib/models/gridView';

export interface TeamsStateDataTableModel {
  data: Array<ParsedPatientsData | ParsedProvidersData>;
  totalCount: number;
}

export interface TeamsStateTableData {
  [ProviderRoleTypes.physician]: TeamsStateDataTableModel;
  [ProviderRoleTypes.patient]: TeamsStateDataTableModel;
  [ProviderRoleTypes.poc]: TeamsStateDataTableModel;
}

export interface TeamsManagementStateModel {
  sortObj: DataTableSort;
  currentTab:
    | ProviderRoleTypes.physician
    | ProviderRoleTypes.poc
    | ProviderRoleTypes.patient;
  profileState: ProfileState.active | ProfileState.pending | ProfileState.archived;
  view: ViewType;
  searchValue: string;
  searchText: string;
  column: Array<ColumnDef<any>>;
  grid: GridModel;
  tableData: {
    [ProfileState.active]: TeamsStateTableData;
    [ProfileState.pending]: TeamsStateTableData;
    [ProfileState.archived]: TeamsStateTableData;
  };
  pocCount: number;
  physicianCount: number;
  patientCount: number;
  error: string;
  isLoading: boolean;
  isCountLoading: boolean;
}
