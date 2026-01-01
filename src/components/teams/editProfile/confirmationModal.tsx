import { Button } from '@/components/button';
import { ConfirmationModalProps } from '@/lib/models/editUserForm';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { Modal } from '@mui/material';
import { useTranslations } from 'next-intl';
import { forwardRef, useImperativeHandle, useState } from 'react';

export const confirmationModal = (
  {
    children,
    primaryButtonProps,
    secondaryButtonProps,
    leftContent,
    title,
    primaryButtonLoading = false,
    primaryButtonColor = 'bg-red-100',
  }: ConfirmationModalProps,
  ref: React.Ref<ModalRefProps | undefined>,
) => {
  const [open, setOpen] = useState(false);
  const t = useTranslations();

  const handleModalVisibility = (val: boolean) => {
    setOpen(val);
  };

  useImperativeHandle(ref, () => ({
    onOpenModal() {
      handleModalVisibility(true);
    },
    onCloseModal() {
      handleModalVisibility(false);
    },
  }));

  return (
    <Modal
      open={open}
      onClose={() => handleModalVisibility(false)}
      className='flex items-center justify-center bg-textPrimary-100/70'
    >
      <div className='flex flex-col h-[280px] mx:w-[766px] w-[calc(100vw-32px)] bg-white rounded-lg overflow-hidden justify-between'>
        <div className='flex bg-header w-full h-[65px] px-8 items-center'>
          <span className='font-exo2 text-2xl font-normal text-textPrimary-100'>
            {title}
          </span>
        </div>
        <div className='flex px-8'>{children}</div>
        <div className='flex shadow-topOnly h-[88px] bg-white w-full items-center px-8 justify-between'>
          <div className='flex items-center'>{leftContent}</div>
          <div className='flex space-x-2'>
            {secondaryButtonProps && (
              <Button
                className='h-10 w-[144px]'
                {...secondaryButtonProps}
              />
            )}
            {primaryButtonProps && (
              <Button
                className={`${primaryButtonColor} h-10 w-[144px] text-white`}
                loading={primaryButtonLoading}
                {...primaryButtonProps}
              />
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export const ConfirmationModal = forwardRef(confirmationModal);
