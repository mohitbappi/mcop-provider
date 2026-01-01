import { ToastMessageProps } from '@/lib/models/toastMessage';
import { Snackbar } from '@mui/material';
import Image from 'next/image';
import { close } from '../../../public/assets/images';

export const ToastMessage = ({
  snackbarProps,
  message,
  startIconProps,
  showCloseButton,
  onCloseClick,
}: ToastMessageProps) => {
  return (
    <Snackbar {...snackbarProps}>
      <div className='flex w-[360px] h-[66px] bg-white items-center p-3 space-x-2 rounded-lg shadow-popperShadow'>
        {startIconProps && (
          <div
            className={`self-start`}
            onClick={startIconProps?.onClick}
          >
            <Image
              src={startIconProps?.icon ?? ''}
              height={20}
              width={20}
              alt=''
            />
          </div>
        )}
        <span className='font-exo2 text-sm font-medium text-textPrimary-100'>
          {message}
        </span>
        {showCloseButton && (
          <div
            className='flex self-start h-5 w-5 cursor-pointer'
            onClick={onCloseClick}
          >
            <Image
              src={close}
              alt=''
              width={20}
              height={20}
            />
          </div>
        )}
      </div>
    </Snackbar>
  );
};
