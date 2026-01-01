import React from 'react';

export interface ModalComponentProps {
  children: React.ReactNode;
  title: string;
  width?: string;
  verticalPadding?: string;
  horizontalPadding?: string;
  primaryButtonLabel?: string;
  secondaryButtonLabel?: string;
  onPressedSecondaryButton?: () => void;
  onPressedPrimaryButton?: () => void;
  primaryButtonLoading?: boolean;
  bottomChild?: React.ReactNode;
  onClose?: () => void;
  height?: string;
  secondaryButtonWidth?: string;
  primaryButtonWidth?: string;
  secondaryButtonHeight?: string;
  primaryButtonHeight?: string;
  hasClose?: boolean;
  primaryButtonBgColor?: string;
  disabledPrimaryButton?: boolean;
  secondaryButtonDisabled?: boolean;
}

export type ModalRefProps = {
  onOpenModal: () => void;
  onCloseModal: () => void;
};
