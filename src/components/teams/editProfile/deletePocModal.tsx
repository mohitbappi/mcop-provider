import { useTranslations } from 'next-intl';
import { ConfirmationModal } from './confirmationModal';
import { forwardRef } from 'react';
import Image from 'next/image';
import { alertRed } from '../../../../public/assets/images';

const deletePocModal = (props: { onDelete: () => void }, ref: any) => {
  const { onDelete } = props || {};
  const t = useTranslations();

  return (
    <ConfirmationModal
      title={t('areYouSure')}
      ref={ref}
      leftContent={
        <div className='w-[269px]'>
          <span className='font-exo2 text-sm font-normal text-textPrimary-100'>
            {t('irreversibleDeleteActionMessage')}
          </span>
        </div>
      }
      primaryButtonProps={{
        label: t('delete'),
        variant: 'contained',
        onClick: onDelete,
      }}
      secondaryButtonProps={{
        label: t('cancel'),
        variant: 'outlined',
        onClick: () => {
          ref?.current?.onCloseModal();
        },
      }}
    >
      <div className='flex items-center space-x-6'>
        <span>
          <Image
            src={alertRed}
            alt='alertRed'
          />
        </span>
        <span className='font-exo2 text-xl font-medium text-textPrimary-100'>
          {t('deletePocAlert')}
        </span>
      </div>
    </ConfirmationModal>
  );
};

export const DeletePocModal = forwardRef(deletePocModal);
