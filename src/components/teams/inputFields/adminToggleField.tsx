import ToggleSwitch from '@/components/toggleSwitch';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { AdminToggleFieldProps } from '@/lib/models/adminToggleField';
import { useTranslations } from 'next-intl';

export const AdminToggleField = (props: AdminToggleFieldProps) => {
  const { updateIsAdmin, isAdmin, isSubstitute } = props || {};
  const { isMobile } = useIsMobile();
  const t = useTranslations();

  return (
    <ToggleSwitch
      label={t('markAsAdmin')}
      onClick={updateIsAdmin}
      disabled={isSubstitute}
      defaultChecked={isAdmin}
      isReverse={isMobile}
      isSpaceBetween={isMobile}
    />
  );
};
