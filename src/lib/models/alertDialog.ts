export interface AlertDialogProps {
  title: string;
  desc: string;
  alertType: 'accept' | 'reject';
  primaryCtaTitle?: string;
  secondaryCtaTitle?: string;
  onPressedPrimaryButton?: () => void;
  onPressedSecondaryButton?: () => void;
  height?: string;
}
