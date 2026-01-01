import { FilterTypes, ProfileState, ProviderRoleTypes } from '@/utils/enums';
import { ColumnDef, VisibilityState } from '@tanstack/react-table';
import { Option, ValuesType } from './dropdown';
import { Dispatch, SetStateAction } from 'react';

export interface FilterPropertiesModel {
  type: FilterTypes;
  label: string;
  key: string;
  options?: Array<string | number | Object>;
  subTitle?: string;
  hideFor?: Array<ProfileState>;
  value?: FilterStateProvidersModel;
  [key: string]:
    | string
    | number
    | FilterStateProvidersModel
    | Array<string | number | Object | undefined>
    | undefined;
}

export interface FilterConfigModel {
  leftPane: Array<FilterPropertiesModel>;
  rightPane: Array<FilterPropertiesModel>;
}

export interface TeamsFilterConfigModel {
  [ProviderRoleTypes.physician]: FilterConfigModel;
  [ProviderRoleTypes.poc]: FilterConfigModel;
  [ProviderRoleTypes.patient]: FilterConfigModel;
}

export interface FilterStateProvidersModel {
  ageGroup?: Array<number>;
  columnVisibility: VisibilityState;
  surgeryDate?: [string, string];
  [key: string]: Record<any, any> | number | undefined;
}

interface FilterStateNestedModel {
  [ProviderRoleTypes.physician]: FilterStateProvidersModel;
  [ProviderRoleTypes.poc]: FilterStateProvidersModel;
  [ProviderRoleTypes.patient]: FilterStateProvidersModel;
}

export interface FilterStateModel {
  [ProfileState.active]: FilterStateNestedModel;
  [ProfileState.pending]: FilterStateNestedModel;
  [ProfileState.all]: FilterStateNestedModel | any; // required by typescript, will be used in future
  [ProfileState.archived]: FilterStateNestedModel; // required by typescript, will be used in future
}

export interface FilterSliceModel {
  filterState: FilterStateModel;
  trackedState: FilterStateProvidersModel;
  markedForClear: boolean;
  rerender: boolean;
  selectFieldState: {
    physicians: [];
    isLoading: boolean;
    totalCount: number;
    paginationLoading: boolean;
    offset: number;
    searchVal: string;
  };
  countTrack: FilterCountTrackModel;
}

export interface FilterPaneProps {
  paneItems: Array<FilterPropertiesModel>;
  currentTab:
    | ProviderRoleTypes.patient
    | ProviderRoleTypes.physician
    | ProviderRoleTypes.poc;
  profileState: ProfileState;
  column: Array<ColumnDef<any>>;
  trackedState?: FilterStateProvidersModel;
  handleCheckboxChange: (
    key: string,
  ) => (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleSliderChange: (key: any) => (_: any, newValue: any) => void;
  handleColumnSelect: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleSelectChange: (fieldName: string) => (value: ValuesType) => void;
  handleDateRangePickerChange: (key: string) => (value: object) => void;
  isArchivedView: boolean;
}

export interface DynamicCheckboxGroupProps {
  keyProp?: string | number;
  label: string;
  options: Array<string>;
  selectedOptions: Array<string>;
  onChange: (
    event: React.ChangeEvent<HTMLInputElement>,
    checked: boolean,
  ) => void;
}

export interface DynamicColumnSelectorProps {
  label: string;
  keyProp?: string | number;
  column: Array<ColumnDef<any>>;
  columnVisibility: VisibilityState;
  onChange: (
    event: React.ChangeEvent<HTMLInputElement>,
    checked: boolean,
  ) => void;
  maxSelect: number;
}

export interface DynamicSelectProps {
  keyProp: string | number;
  onChange: (value: ValuesType) => void;
  selectedValues?: ValuesType;
  label: string;
  placeholder?: string;
}

export interface DynamicSliderProps {
  keyProp: string | number;
  label: string;
  subTitle?: string;
  value: Array<number>;
  onChange: (event: Event, newValue: number | number[]) => void;
  options: Array<number>;
  showPlus?: boolean;
}

export interface DynamicTitleBlockProps {
  label: string;
}

export interface DynamicDropdownWithDatePickerProps {
  keyProp: string | number;
  onDateChange: (date: string) => void;
  label: string;
  options: Option[];
  placeholder?: string;
  value: string;
}

export interface DynamicRangeDatePickerProps {
  keyProp: string | number;
  onDateChange: (dateRange: object) => void;
  label: string;
  placeholder?: string;
  value?: FilterStateProvidersModel;
}

export interface TeamsFilterProps {
  profileState: ProfileState;
  isArchivedView: boolean;
  handleClearFilters: () => void;
  currentTab:
    | ProviderRoleTypes.patient
    | ProviderRoleTypes.physician
    | ProviderRoleTypes.poc;
  column: Array<ColumnDef<any>>;
  handleApplyFilters: () => void;
  setIsModalOpen?: Dispatch<SetStateAction<boolean>>;
  className?: string;
}

export interface FilterCountVarModel {
  changesCount: 0;
}

export interface FilterCountRoleModel {
  [ProviderRoleTypes.physician]: FilterCountVarModel;
  [ProviderRoleTypes.poc]: FilterCountVarModel;
  [ProviderRoleTypes.patient]: FilterCountVarModel;
}

export interface FilterCountTrackModel {
  [ProfileState.active]: FilterCountRoleModel;
  [ProfileState.pending]: FilterCountRoleModel;
  [ProfileState.all]: FilterCountRoleModel | any; // required by typescript, will be used in future
  [ProfileState.archived]: FilterCountRoleModel;
}
