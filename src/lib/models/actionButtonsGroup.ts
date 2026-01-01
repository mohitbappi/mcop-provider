import { PopupOptionData } from './popupMenu';

export interface ActionButtonsGroupModel {
  icon: any;
  alt: string;
  onClick: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  options?: PopupOptionData[];
  size?: string;
  className?: string;
  onClickOption?: (val: string) => void;
  tooltipTitle?: string;
  disabled?: boolean;
}

export interface ActionButtonsGroupProps {
  elements: Array<ActionButtonsGroupModel>;
  className?: string;
  size?: string;
}
