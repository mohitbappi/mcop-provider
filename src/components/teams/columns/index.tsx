import { columns as physicianActiveColumns } from '@/components/teams/columns/active/physician';
import { columns as patientActiveColumns } from '@/components/teams/columns/active/patient';
import { columns as pocActiveColumns } from '@/components/teams/columns/active/poc';
import { columns as physicianPendingColumns } from '@/components/teams/columns/pending/physician';
import { columns as patientPendingColumns } from '@/components/teams/columns/pending/patient';
import { columns as pocPendingColumns } from '@/components/teams/columns/pending/poc';
import { columns as archivedPatientColumns } from '@/components/teams/columns/archived/patient';
import { ColumnsNoStatusModel, ColumnsModel } from '@/lib/models/columns';
import { useTranslations } from 'next-intl';
import { ProviderRoleTypes } from '@/utils/enums';

export const columns: ColumnsModel = {
  ACTIVE: {
    [ProviderRoleTypes.physician]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => physicianActiveColumns(t),
    [ProviderRoleTypes.patient]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => patientActiveColumns(t, dispatch, router),
    [ProviderRoleTypes.poc]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => pocActiveColumns(t),
  },
  PENDING: {
    [ProviderRoleTypes.physician]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => physicianPendingColumns(t),
    [ProviderRoleTypes.patient]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => patientPendingColumns(t),
    [ProviderRoleTypes.poc]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => pocPendingColumns(t),
  },
  ARCHIVED: {
    [ProviderRoleTypes.physician]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => [],
    [ProviderRoleTypes.poc]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => [],
    [ProviderRoleTypes.patient]: (
      t: typeof useTranslations,
      dispatch?: any,
      router?: any,
    ) => archivedPatientColumns(t, dispatch, router),
  },
};
