import { ColumnDef } from '@tanstack/react-table';
import { ParsedProvidersData } from './providersModel';
import { ParsedPatientsData } from './patientsModel';
import { useTranslations } from 'next-intl';
import { ProfileState, ProviderRoleTypes } from '@/utils/enums';
import { ParsedArchivedPatientsData } from './archivedPatientsModel';

export interface ColumnsModel {
  [ProfileState.active]: {
    [ProviderRoleTypes.physician]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => Array<ColumnDef<ParsedProvidersData>>;
    [ProviderRoleTypes.patient]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => Array<ColumnDef<ParsedPatientsData>>;
    [ProviderRoleTypes.poc]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => Array<ColumnDef<ParsedProvidersData>>;
  };
  [ProfileState.pending]: {
    [ProviderRoleTypes.physician]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => Array<ColumnDef<ParsedProvidersData>>;
    [ProviderRoleTypes.patient]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => Array<ColumnDef<ParsedPatientsData>>;
    [ProviderRoleTypes.poc]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => Array<ColumnDef<ParsedProvidersData>>;
  };
  [ProfileState.archived]: {
    [ProviderRoleTypes.physician]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => Array<ColumnDef<ParsedProvidersData>>;
    [ProviderRoleTypes.patient]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => Array<ColumnDef<ParsedArchivedPatientsData>>;
    [ProviderRoleTypes.poc]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => Array<ColumnDef<ParsedProvidersData>>;
  };
}

export interface ColumnsNoStatusModel {
  [ProviderRoleTypes.physician]: (
    t: typeof useTranslations,
    dispatch?: any,
    router?: any,
  ) => Array<ColumnDef<ParsedProvidersData>>;
  [ProviderRoleTypes.admin]: (
    t: typeof useTranslations,
    dispatch?: any,
    router?: any,
  ) => Array<ColumnDef<ParsedProvidersData>>;
  [ProviderRoleTypes.poc]: (
    t: typeof useTranslations,
    dispatch?: any,
    router?: any,
  ) => Array<ColumnDef<ParsedProvidersData>>;
}
