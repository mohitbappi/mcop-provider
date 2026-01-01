import { columns as activeColumns } from '@/components/rolesAndPermissions/columns/admin';
import { ColumnsNoStatusModel } from '@/lib/models/columns';
import { useTranslations } from 'next-intl';
import { ProviderRoleTypes } from '@/utils/enums';

export const columns: ColumnsNoStatusModel = {
  [ProviderRoleTypes.admin]: (
    t: typeof useTranslations,
    dispatch?: any,
    router?: any,
  ) => activeColumns(t),
  [ProviderRoleTypes.physician]: (
    t: typeof useTranslations,
    dispatch?: any,
    router?: any,
  ) => activeColumns(t),
  [ProviderRoleTypes.poc]: (
    t: typeof useTranslations,
    dispatch?: any,
    router?: any,
  ) => activeColumns(t),
};
