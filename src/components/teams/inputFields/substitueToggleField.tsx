import ToggleSwitch from '@/components/toggleSwitch';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { SubstituteToggleFieldProps } from '@/lib/models/substituteToggleField';
import { useTranslations } from 'next-intl';

export const SubstituteToggleField = (props: SubstituteToggleFieldProps) => {
  const { updateIsSubstitute, checked } = props || {};
  const { isMobile } = useIsMobile();
  const t = useTranslations();

  return (
    <ToggleSwitch
      label={t('addAsSubstitute')}
      onClick={updateIsSubstitute}
      defaultChecked={checked}
      isReverse={isMobile}
      isSpaceBetween={isMobile}
    />
  );
};
