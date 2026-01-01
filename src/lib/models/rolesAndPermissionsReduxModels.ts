import { ParsedProvidersData } from '@/lib/models/providersModel';
import { ColumnDef } from '@tanstack/react-table';
import { ProviderRoleTypes, SortType, ViewType } from '@/utils/enums';
import { DataTableSort } from './dataTable';

export interface RolesAndPermissionsStateDataTableModel {
  data: Array<ParsedProvidersData>;
  totalCount: number;
}

export interface RolesAndPermissionsStateTableData {
  [ProviderRoleTypes.admin]: RolesAndPermissionsStateDataTableModel;
  [ProviderRoleTypes.physician]: RolesAndPermissionsStateDataTableModel;
  [ProviderRoleTypes.poc]: RolesAndPermissionsStateDataTableModel;
}

export interface RolesAndPermissionsStateModel {
  sortObj: DataTableSort;
  currentTab:
    | ProviderRoleTypes.admin
    | ProviderRoleTypes.physician
    | ProviderRoleTypes.poc;
  searchValue: string;
  searchText: string;
  column: Array<ColumnDef<any>>;
  tableData: RolesAndPermissionsStateTableData;
  pocCount: number;
  physicianCount: number;
  adminCount: number;
  error: string;
  isLoading: boolean;
  isCountLoading: boolean;
}

export interface isModalOpen {
  title?: string;
  type?: string;
  userId?: string;
  role?: string;
  to_role?: string;
}