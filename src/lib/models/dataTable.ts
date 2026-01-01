import { ProviderRoleTypes, SortType } from '@/utils/enums';
import {
  ColumnDef,
  OnChangeFn,
  PaginationState,
  Row,
  VisibilityState,
} from '@tanstack/react-table';
import { Dispatch, SetStateAction } from 'react';

export interface DataTableSort {
  sortType?: SortType;
  headerId: string;
}
export interface DataTableProps<TData, TValue> {
  columns: Array<ColumnDef<TData, TValue>>;
  data: Array<TData>;
  rowCount: number;
  isLoading?: boolean;
  pagination: PaginationState;
  setPagination: Dispatch<SetStateAction<PaginationState>>;
  showSelectColumn?: boolean;
  columnVisibility?: VisibilityState;
  setColumnVisibility?: OnChangeFn<VisibilityState>;
  sortObj?: DataTableSort;
  handleOnSort?: (sortObj: DataTableSort) => void;
  onRowClick?: (row: Row<TData>) => void;
  isArchivedView?: boolean;
  currentTab?: ProviderRoleTypes;
  className?: string;
  onTapCheckbox?: (data: TData[], checked: boolean) => void;
  disableRows?: boolean;
  disableSelectAll?: boolean;
}
