import {
  ModalComponentProps,
  ModalRefProps,
} from '@/lib/models/modalComponent';
import { Modal } from '@mui/material';
import Image from 'next/image';
import { forwardRef, useImperativeHandle, useState } from 'react';
import { icClose } from '../../../public/assets/images';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { Button, GradientButton } from '../button';

const modalComponent = (
  props: ModalComponentProps,
  ref: React.Ref<ModalRefProps | undefined>,
) => {
  const {
    children,
    width = 'lg:w-[740px]',
    verticalPadding = 'py-4',
    title,
    horizontalPadding = 'px-10',
    primaryButtonLabel,
    onPressedPrimaryButton,
    secondaryButtonLabel,
    onPressedSecondaryButton,
    primaryButtonLoading,
    bottomChild,
    onClose,
    height = 'mx:h-5/6 sm:h-full',
    secondaryButtonWidth = '',
    primaryButtonWidth = '',
    primaryButtonHeight = '',
    secondaryButtonHeight = '',
    hasClose = true,
    primaryButtonBgColor = '',
    disabledPrimaryButton = false,
    secondaryButtonDisabled,
  } = props || {};
  const [open, setOpen] = useState(false);
  const { isMobile } = useIsMobile();

  useImperativeHandle(ref, () => ({
    onOpenModal() {
      handleModalVisibility(true);
    },
    onCloseModal() {
      handleModalVisibility(false);
    },
  }));

  const handleModalVisibility = (val: boolean) => {
    setOpen(val);
    if (!val) {
      onClose?.();
    }
  };

  return (
    <Modal
      open={open}
      onClose={() => handleModalVisibility(false)}
      className='flex items-center justify-center bg-textPrimary-100/70'
    >
      <div
        className={`bg-white xs:w-full ${width} xs:h-full xs:py-0 flex flex-col xs:rounded-none rounded-lg relative outline-none ${height}`}
      >
        <div className='bg-header xs:bg-white xs:shadow-md px-6 py-4 flex items-center justify-between rounded-tl-lg rounded-tr-lg'>
          {isMobile && <div></div>}
          <span className='font-exo2 text-2xl xs:text-base xs:font-semibold font-medium text-textPrimary-100'>
            {title}
          </span>
          {hasClose && (
            <Image
              onClick={() => handleModalVisibility(false)}
              className='cursor-pointer'
              src={icClose}
              alt='icClose'
            />
          )}
        </div>
        <div
          className={`${horizontalPadding} xs:px-4 ${verticalPadding} overflow-y-auto`}
        >
          {children}
        </div>
        {(!!primaryButtonLabel || !!secondaryButtonLabel) && (
          <div
            className={`bg-white absolute z-20 left-0 right-0 bottom-0 xs:px-4 px-8 py-5 shadow-topOnly flex ${bottomChild ? 'justify-between' : 'justify-end'} xs:justify-center rounded-bl-lg rounded-br-lg`}
          >
            {bottomChild}
            {!!secondaryButtonLabel && (
              <Button
                label={secondaryButtonLabel}
                variant='outlined'
                className={`border-textPrimary-100 rounded-lg p-4 ${secondaryButtonWidth} ${secondaryButtonHeight} mr-2.5`}
                onClick={() => {
                  if (onPressedSecondaryButton != null) {
                    onPressedSecondaryButton?.();
                  } else {
                    throw new Error('Function not implemented.');
                  }
                }}
                disabled={secondaryButtonDisabled}
              />
            )}
            {!!primaryButtonLabel && (
              <GradientButton
                label={primaryButtonLabel}
                loading={primaryButtonLoading}
                className={`${primaryButtonWidth} ${primaryButtonHeight}`}
                width={`${primaryButtonWidth}`}
                bgColor={primaryButtonBgColor}
                disabled={disabledPrimaryButton}
                onClick={() => {
                  if (onPressedPrimaryButton != null) {
                    onPressedPrimaryButton?.();
                  } else {
                    throw new Error('Function not implemented.');
                  }
                }}
              />
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};

export const ModalComponent = forwardRef(modalComponent);
