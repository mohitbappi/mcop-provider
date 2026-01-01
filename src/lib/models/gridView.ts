import { Dispatch, ReactNode, SetStateAction } from 'react';
import { ActionButtonsGroupModel } from './actionButtonsGroup';
import { ProviderRoleTypes, ProfileState } from '@/utils/enums';
import { ParsedPatientsData } from './patientsModel';
import { ParsedProvidersData } from './providersModel';
import { PaginationState } from '@tanstack/react-table';

export interface GridViewProps {
  data: Array<ParsedPatientsData | ParsedProvidersData>;
  grid?: GridModel;
  pagination: PaginationState;
  setPagination: Dispatch<SetStateAction<PaginationState>>;
  rowCount: number;
  isLoading?: boolean;
  onCardClick?: (data: any) => void;
  isArchivedView?: boolean;
  currentTab?: ProviderRoleTypes;
}

export type ItemDataType = Record<string, any>;

export type FieldType = (itemData?: ItemDataType) => Array<{
  label: string | ReactNode;
  field: string | ReactNode;
}>;

export interface GridModel {
  title?: (itemData?: ItemDataType) => string;
  subTitle?: (itemData?: ItemDataType) => string;
  imageUrl?: (itemData?: ItemDataType) => {
    imageUrl: string;
    decoration?: string;
  };
  actionButtons?: (itemData?: ItemDataType) => Array<ActionButtonsGroupModel>;
  firstCol?: FieldType;
  secondCol?: FieldType;
}

export interface GridRoles {
  [ProviderRoleTypes.physician]: GridModel;
  [ProviderRoleTypes.poc]: GridModel;
  [ProviderRoleTypes.patient]: GridModel;
}

export interface GridsModel {
  [ProfileState.active]: GridRoles;
  [ProfileState.pending]: GridRoles;
  [ProfileState.archived]: GridRoles;
}