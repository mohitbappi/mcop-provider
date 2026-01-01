import { AlertDialogProps } from '@/lib/models/alertDialog';
import { ModalComponent } from '../modal';
import { ModalRefProps } from '@/lib/models/modalComponent';
import Image from 'next/image';
import { alertGreen, alertRed } from '../../../public/assets/images';
import { forwardRef } from 'react';

const alertDialog = (
  props: AlertDialogProps,
  ref: React.Ref<ModalRefProps | undefined>,
) => {
  const {
    desc,
    title,
    alertType,
    primaryCtaTitle,
    secondaryCtaTitle,
    onPressedPrimaryButton,
    onPressedSecondaryButton,
    height = 'h-[280px]',
  } = props || {};

  return (
    <ModalComponent
      ref={ref}
      title={title}
      width='lg:w-[776px]'
      height={height}
      horizontalPadding='px-9'
      verticalPadding='pt-[28px] pb-5'
      primaryButtonLabel={primaryCtaTitle}
      secondaryButtonLabel={secondaryCtaTitle}
      primaryButtonWidth='w-[144px]'
      secondaryButtonWidth='w-[144px]'
      secondaryButtonHeight='h-10'
      primaryButtonHeight='h-10'
      primaryButtonBgColor={alertType === 'reject' ? 'bg-red-300' : ''}
      onPressedPrimaryButton={onPressedPrimaryButton}
      onPressedSecondaryButton={onPressedSecondaryButton}
    >
      <div className='flex'>
        <Image
          src={alertType === 'reject' ? alertRed : alertGreen}
          alt='icon'
        />
        <span className='ml-4 font-exo2 font-medium text-xl text-textPrimary-100'>
          {desc}
        </span>
      </div>
    </ModalComponent>
  );
};

export const AlertDialog = forwardRef(alertDialog);
