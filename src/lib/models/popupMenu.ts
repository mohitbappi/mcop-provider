import { ReactNode } from 'react';

export interface PopupMenuProps {
  options: PopupOptionData[];
  onSelectValue?: (val: PopupOptionData) => void;
  children?: ReactNode;
  hasCustomPosition?: boolean;
  position?: { top: number; left: number };
  width?: string;
  handleMenuVisibility?: (val: boolean) => void;
  showSelected?: boolean;
}

export interface PopupOptionData {
  icon?: string;
  value: string;
  label: string;
  navigateTo?: string;
  onClick?: Function;
  textColor?: string;
}
