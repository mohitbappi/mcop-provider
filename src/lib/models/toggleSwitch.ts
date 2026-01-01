export interface ToggleSwitchProps {
  label: string;
  defaultChecked?: boolean;
  checked?: boolean;
  disabled?: boolean;
  onClick: (val: boolean) => void;
  isReverse?: boolean;
  isSpaceBetween?: boolean;
  labelColor?: string;
  height?: string;
  width?: string;
  circleClassName?: string;
  leftMargin?: string;
  rightMargin?: string;
}
