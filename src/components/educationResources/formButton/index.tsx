import { useTranslations } from 'next-intl';
import { Button, GradientButton } from '@/components/button';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';

export interface FormButtonProps {
  submitLabel?: string;
  isLoading?: boolean;
  onCancel: () => void;
}
export const FormButton = (props: FormButtonProps) => {
  const { submitLabel = 'upload', isLoading = false, onCancel } = props;
  const t = useTranslations();
  const { isMobile } = useIsMobile();

  return (
    <div
      className={`bg-white absolute z-20 left-0 right-0 bottom-0 xs:px-4 px-8 py-5 shadow-topOnly flex justify-end xs:justify-center rounded-bl-lg rounded-br-lg`}
    >
      <Button
        label={t('cancel')}
        variant='outlined'
        className={`border-textPrimary-100 rounded-lg mr-2.5 ${isMobile ? `w-[144px] h-10` : ''}`}
        onClick={onCancel}
        disabled={isLoading}
      />
      <GradientButton
        type='submit'
        label={t(submitLabel)}
        loading={isLoading}
        width={`${isMobile ? 'w-[144px]' : ''}`}
        className={isMobile ? `w-[144px] h-10` : 'min-w-[86px]'}
        onClick={() => {}}
      />
    </div>
  );
};
