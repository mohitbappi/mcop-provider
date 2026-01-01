import { log } from 'console';
import { Button } from '../button';
import Image from 'next/image';
import { archive } from '../../../public/assets/images';
import { useTranslations } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';

export interface ArchivedButtonProps {
  navigationArchivedView: () => void;
  label: string;
  className?: string;
  paddingHorizontal?: string;
  paddingVertical?: string;
}

export const ArchivedButton = (props: ArchivedButtonProps) => {
  const {
    label,
    navigationArchivedView,
    className,
    paddingHorizontal = 'px-[16px]',
    paddingVertical = 'py-[17px]',
  } = props || {};
  const t = useTranslations();

  return (
    <Button
      variant='outlined'
      className={`bg-white border-none rounded-lg ${paddingHorizontal} ${paddingVertical} ${className}`}
      textColor='text-blue-100'
      label={t(label)}
      onClick={navigationArchivedView}
      startIcon={
        <Image
          src={archive}
          alt='archive'
        />
      }
    ></Button>
  );
};
