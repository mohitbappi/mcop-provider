import { SnackbarProps } from '@mui/material';
import { ReactNode } from 'react';

export interface ToastMessageProps {
  snackbarProps: SnackbarProps;
  message: string | ReactNode;
  startIconProps?: { onClick?: () => void; icon: any };
  showCloseButton?: boolean;
  onCloseClick?: () => void;
}
